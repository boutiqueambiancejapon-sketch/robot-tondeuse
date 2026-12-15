#!/usr/bin/env python3
"""Comparatifs « X vs Y » de Quelle TV choisir (13/12/2026), en français et en néerlandais de Belgique.

Usage : python3 scripts/tv-be/duels.py            → écrit niches/tv-be/pages/<a>-vs-<b>.mdx et pages-nl/<a>-vs-<b>.mdx
Chaque chiffre vient du relevé des enseignes (niches/tv-be/offres.json) ou du catalogue (taille, technologie, fréquence,
prises HDMI 2.1) ; une valeur non publiée est dite non publiée. Aucun essai, aucune note : le verdict suit le prix du
jour et la lumière de la pièce, comme le guide QLED ou OLED. Paires choisies par Nina : même taille, marques ou
technologies concurrentes (les rivalités les plus cherchées : LG C contre Samsung S9, OLED contre Mini-LED…).
Titres 60-70 signes et descriptions 150-160 (modèle du propriétaire), formes qui tournent d'une page à l'autre.
"""
import json
import os
import re
import sys

RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
NICHE = os.path.join(RACINE, 'niches', 'tv-be')
PAIRES = [
    ('lg-c6-65', 'samsung-s95h-65'),
    ('lg-c6-65', 'sony-bravia-8-ii-65'),
    ('lg-b6-65', 'samsung-s83h-65'),
    ('sony-bravia-7-ii-65', 'lg-c6-65'),
    ('hisense-e79s-75', 'tcl-c69k-pro-75'),
    ('samsung-u9070h-98', 'lg-nu900-98'),
]
MARCHANDS = {'coolblue': 'Coolblue', 'vandenborre': 'Vanden Borre'}
ORDRE = ['coolblue', 'vandenborre']  # à prix égal, Coolblue d'abord (lib/ordre-marchands.ts)
MOIS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
MOIS_NL = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']
TECHNO = {'oled': 'OLED', 'qd-oled': 'QD-OLED', 'qled': 'QLED', 'mini-led': 'Mini-LED', 'led': 'LED'}


def eur(n, nl):
    n = int(round(n))
    return f'€ {n:,}'.replace(',', '.') if nl else f'{n:,} €'.replace(',', ' ').replace(' ', ' ')


def jour(iso, nl):
    a, m, j = iso[:10].split('-')
    return f'{int(j)} {(MOIS_NL if nl else MOIS_FR)[int(m) - 1]}'


def ajuste(cands, lo, hi, nl=False):
    """Premier candidat dans la fourchette, essayé tel quel, raccourci (coupes) ou complété (fins) ; sinon le plus proche."""
    coupes = [(' chez Coolblue et Vanden Borre', ''), (' bij Coolblue en Vanden Borre', ''), (' et notre conseil selon la pièce', ''), (', en ons advies volgens uw woonkamer erbij', ''), (' selon votre salon', ''), (' volgens uw woonkamer', '')]
    fins = [' Mis à jour chaque jour.', ' Prix mis à jour chaque jour.', ' Prix du jour.'] if not nl else [' Elke dag bijgewerkt.', ' Prijzen elke dag bijgewerkt.', ' Prijs van vandaag.']
    essais = []
    for c in cands:
        essais.append(c)
        essais += [c.replace(x, y) for x, y in coupes if x in c]
        essais += [c + f for f in fins]
    for c in essais:
        if lo <= len(c) <= hi:
            return c
    return min(essais, key=lambda c: min(abs(len(c) - lo), abs(len(c) - hi)))


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def charge():
    cat = {p['id']: p for p in json.load(open(os.path.join(NICHE, 'catalogue.json')))}
    off = json.load(open(os.path.join(NICHE, 'offres.json')))['produits']
    return cat, off


def modele(cat, off, i):
    p = cat[i]
    k = p['caracteristiques']
    o = [(ORDRE.index(m), v['prix'], MARCHANDS[m], v.get('date') or '') for m, v in off[i].items() if v.get('prix')]
    o.sort(key=lambda x: (x[1], x[0]))
    return {
        'id': i,
        'nom': f"{p['marque']} {k['serie']}",
        'marque': p['marque'],
        'taille': k['taille_po'],
        'techno': k['techno'],
        'hz': k.get('frequence_hz'),
        'hdmi': k.get('hdmi21'),
        'offres': [(prix, m, d) for _, prix, m, d in o],
        'prix': o[0][1],
        'chez': o[0][2],
        'date': max(d for *_, d in o),
    }


def hdmi(x, nl):
    h = x['hdmi']
    if isinstance(h, (int, float)):
        return f"{int(h)} prise{'s' if h > 1 else ''} HDMI 2.1" if not nl else f"{int(h)} HDMI 2.1-aansluiting{'en' if h > 1 else ''}"
    if h == 'oui':
        return 'HDMI 2.1, nombre de prises non publié' if not nl else 'HDMI 2.1, aantal aansluitingen niet vermeld'
    return 'non publié par les enseignes' if not nl else 'niet vermeld door de winkels'


def hdmiP(x, nl):
    """Dans une phrase : « HDMI 2.1 non publié » plutôt que « non publié par les enseignes »."""
    if x['hdmi'] is None:
        return 'HDMI 2.1 non publié' if not nl else 'HDMI 2.1 niet vermeld'
    return hdmi(x, nl)


def hz(x, nl):
    return f"{x['hz']} Hz" if x['hz'] else ('non publiée' if not nl else 'niet vermeld')


def prix_detail(x, nl):
    parts = [f"{eur(p, nl)} {'bij' if nl else 'chez'} {m}" for p, m, _ in x['offres']]
    return ', '.join(parts)


def verdict(a, b, nl):
    """Phrase courte de la carte réponse et conseil de la pièce, tirés de la technologie et du prix du jour."""
    moins, plus = (a, b) if a['prix'] <= b['prix'] else (b, a)
    ta, tb = a['techno'].replace('qd-', ''), b['techno'].replace('qd-', '')
    if ta != tb and {'oled', 'mini-led'} == {ta, tb}:
        o = a if ta == 'oled' else b
        m = b if o is a else a
        return (f"{o['nom']} le soir, {m['nom']} au soleil" if not nl else f"{o['nom']} ’s avonds, {m['nom']} in de zon"), o, m
    if ta != tb and {'qled', 'mini-led'} == {ta, tb}:
        m = a if ta == 'mini-led' else b
        q = b if m is a else a
        return (f"{m['nom']} pour l’image, {q['nom']} pour le prix" if not nl else f"{m['nom']} voor het beeld, {q['nom']} voor de prijs"), m, q
    if a['prix'] == b['prix']:
        return ('Même prix : la fiche technique tranche' if not nl else 'Zelfde prijs: de specificaties beslissen'), a, b
    return (f"{moins['nom']}, {eur(plus['prix'] - moins['prix'], nl)} de moins" if not nl else f"{moins['nom']}, {eur(plus['prix'] - moins['prix'], nl)} goedkoper"), moins, plus


def yaml(s):
    return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'


def page(cat, off, ia, ib, rang, nl):
    a, b = modele(cat, off, ia), modele(cat, off, ib)
    n = a['taille']
    po = 'inch' if nl else 'pouces'
    d = max(a['date'], b['date'])
    j = jour(d, nl)
    court, gagnant, autre = verdict(a, b, nl)
    moins, plus = (a, b) if a['prix'] <= b['prix'] else (b, a)
    ecart = plus['prix'] - moins['prix']
    ta, tb = TECHNO[a['techno']], TECHNO[b['techno']]
    meme_techno = a['techno'].replace('qd-', '') == b['techno'].replace('qd-', '')
    A, B = a['nom'], b['nom']
    if not nl:
        titres = [
            f'{A} vs {B} : laquelle choisir en {n} pouces ?',
            f'{A} ou {B} : laquelle choisir en {n} pouces ? Prix du jour',
            f'{A} vs {B} ({n} pouces) : laquelle pour votre salon ?',
            f'{A} vs {B} : différences et prix du jour en {n} pouces',
            f'{A} ou {B} en {n} pouces : le comparatif prix et image',
        ]
        titres = titres[rang % len(titres):] + titres[:rang % len(titres)]
        desc = [
            f"{A} ou {B} en {n} pouces ? {ta} contre {tb}, {hz(a, nl)} contre {hz(b, nl)}, et {eur(ecart, nl)} d’écart au prix du jour chez Coolblue et Vanden Borre.",
            f"{A} vs {B} : {ta} contre {tb} en {n} pouces, {eur(moins['prix'], nl)} contre {eur(plus['prix'], nl)} au relevé du {j}. Laquelle choisir selon votre salon ?",
            f"{A} ou {B} ? En {n} pouces, l’une coûte {eur(ecart, nl)} de moins au relevé du {j}. Différences d’image, de jeu et de prix, et notre conseil selon la pièce.",
            f"{A} contre {B} en {n} pouces : {eur(moins['prix'], nl)} ou {eur(plus['prix'], nl)}, {ta} ou {tb}. Les différences qui comptent et le choix selon votre salon.",
        ]
        desc = desc[rang % len(desc):] + desc[:rang % len(desc)]
        h1 = f'{A} ou {B} en {n} pouces : laquelle prendre ?'
        chapo = (
            f"Même taille, deux marques rivales : la {A} et la {B} se disputent les salons en {n} pouces. "
            f"Au relevé du {j}, la {moins['nom']} coûte {eur(moins['prix'], nl)} chez {moins['chez']}, la {plus['nom']} {eur(plus['prix'], nl)} chez {plus['chez']}."
            if ecart
            else f"La {A} et la {B} coûtent le même prix en {n} pouces au relevé du {j} : {eur(a['prix'], nl)}. La technologie, la fréquence et les prises font la différence."
        )
    else:
        titres = [
            f'{A} vs {B}: welke kiezen in {n} inch? Prijzen van vandaag',
            f'{A} of {B} in {n} inch: welke tv past bij uw woonkamer?',
            f'{A} vs {B} ({n} inch): verschillen en prijs van vandaag',
            f'{A} of {B}: welke {n} inch-tv kiezen? De vergelijking',
        ]
        titres = titres[rang % len(titres):] + titres[:rang % len(titres)]
        desc = [
            f"{A} of {B} in {n} inch? {ta} tegen {tb}, {hz(a, nl)} tegen {hz(b, nl)}, en {eur(ecart, nl)} verschil aan de prijs van vandaag bij Coolblue en Vanden Borre.",
            f"{A} vs {B}: {ta} tegen {tb} in {n} inch, {eur(moins['prix'], nl)} tegen {eur(plus['prix'], nl)} op {j}. Welke kiest u volgens het licht in uw woonkamer?",
            f"{A} of {B}? In {n} inch is de ene {eur(ecart, nl)} goedkoper op {j}. De verschillen in beeld, gaming en prijs, en ons advies volgens uw woonkamer erbij.",
            f"{A} tegen {B} in {n} inch: {eur(moins['prix'], nl)} of {eur(plus['prix'], nl)}, {ta} of {tb}. De verschillen die tellen en de keuze volgens uw woonkamer.",
        ]
        desc = desc[rang % len(desc):] + desc[:rang % len(desc)]
        h1 = f'{A} of {B} in {n} inch: welke neemt u?'
        chapo = (
            f"Zelfde formaat, twee rivaliserende merken: de {A} en de {B} strijden om de woonkamers in {n} inch. "
            f"Op {j} kost de {moins['nom']} {eur(moins['prix'], nl)} bij {moins['chez']}, de {plus['nom']} {eur(plus['prix'], nl)} bij {plus['chez']}."
            if ecart
            else f"De {A} en de {B} kosten op {j} even veel in {n} inch: {eur(a['prix'], nl)}. Technologie, beeldfrequentie en aansluitingen maken het verschil."
        )
    titre = ajuste(titres, 60, 70, nl)
    description = ajuste(desc, 150, 160, nl)

    lien = lambda x: f"[{x['nom']} {x['taille']} {po}](/tv/{x['id']})"
    L = []
    if not nl:
        L += ['## Les différences en un coup d’œil', '', f'| | {A} | {B} |', '|---|---|---|']
        L += [f'| Technologie | {ta} | {tb} |', f'| Taille | {n} pouces | {n} pouces |', f'| Fréquence maximale | {hz(a, nl)} | {hz(b, nl)} |', f'| HDMI 2.1 | {hdmi(a, nl)} | {hdmi(b, nl)} |']
        L += [f"| Meilleur prix au {j} | {eur(a['prix'], nl)} chez {a['chez']} | {eur(b['prix'], nl)} chez {b['chez']} |", '']
        L += [f'## Laquelle a la meilleure image ?', '']
        if meme_techno:
            L += [f"Les deux sont des TV {ta.replace('QD-', '')} : sur le papier, l’image joue dans la même catégorie. "
                  + ('Une OLED éteint chaque point de l’image un par un : noirs parfaits le soir, éclat un peu moindre face à une baie vitrée.' if 'OLED' in ta
                     else 'Leur écran est éclairé par l’arrière : beaucoup de lumière, des noirs moins profonds qu’une OLED dans le noir.' if ta in ('LED', 'QLED')
                     else 'Leur éclairage par zones donne beaucoup de lumière et des noirs plus profonds qu’un LCD classique.'), '',
                  'Sans essai en laboratoire de notre part, nous ne départageons pas leur image : les écarts tiennent au traitement de chaque marque, et se jugent en magasin, côte à côte.', '']
        elif {a['techno'].replace('qd-', ''), b['techno'].replace('qd-', '')} == {'oled', 'mini-led'}:
            o, m = (a, b) if 'oled' in a['techno'] else (b, a)
            L += [f"La {o['nom']} est une OLED : chaque point de l’image s’éteint seul, d’où des noirs parfaits pour les films le soir.", '',
                  f"La {m['nom']} est une Mini-LED : son écran LCD est éclairé par des milliers de petites diodes, réglées par zones. Elle brille plus fort, un atout dans une pièce très claire.", '']
        else:
            m, q = (a, b) if a['techno'] == 'mini-led' else (b, a)
            L += [f"La {m['nom']} est une Mini-LED : son éclairage par zones donne des noirs plus profonds que la {q['nom']}, un QLED éclairé de façon plus uniforme.", '',
                  f"La {q['nom']} se défend par le prix, et reste lumineuse dans une pièce claire.", '']
        L += ['## Pour jouer sur PS5 ou Xbox ?', '']
        L += [f"Regardez la fréquence et les prises. La {A} affiche {hz(a, nl)} et {hdmiP(a, nl)} ; la {B}, {hz(b, nl)} et {hdmiP(b, nl)}. "
              'Pour la PS5 et la Xbox Series X, 120 Hz et une prise HDMI 2.1 suffisent ; au-delà, seul un PC en profite.', '']
        L += ['## Où l’acheter au meilleur prix ?', '']
        L += [f"- **{A}** : {prix_detail(a, nl)}.", f"- **{B}** : {prix_detail(b, nl)}.", '']
        L += [f"Prix relevés le {j}. Ils changent souvent : la fiche de chaque modèle donne le prix du jour et l’alerte prix.", '']
        L += ['## Notre conseil selon votre salon', '']
        if meme_techno:
            L += [f"- **Le prix d’abord** : la {moins['nom']}, {eur(ecart, nl)} de moins." if ecart else f"- **À prix égal** : celle dont les prises et la fréquence collent à votre console.",
                  f"- **Pour jouer** : celle qui a le plus de prises HDMI 2.1 et la plus haute fréquence publiée.",
                  f"- **Le doute sur l’image** : comparez-les côte à côte en magasin, sur un film sombre."]
        else:
            o = a if 'oled' in a['techno'] else b if 'oled' in b['techno'] else None
            helder = (b if o is a else a) if o else (a if a['techno'] == 'mini-led' else b)
            L += [f"- **Films le soir, lumière tamisée** : la {(o or helder)['nom']}.", f"- **Pièce très claire** : la {helder['nom']}.", f"- **Budget serré** : la {moins['nom']}, {eur(moins['prix'], nl)}."]
        L += ['', f"Toutes les TV de cette taille : [TV {n} pouces](/tv-{n}-pouces)." if n in (43, 55, 65, 75, 85) else f"Les deux fiches : {lien(a)} et {lien(b)}.", '']
        faq = [
            (f'{A} ou {B} : laquelle est la moins chère ?',
             f"Au relevé du {j}, la {moins['nom']} en {n} pouces coûte {eur(moins['prix'], nl)} chez {moins['chez']}, contre {eur(plus['prix'], nl)} pour la {plus['nom']}." if ecart
             else f"Aucune : au relevé du {j}, les deux coûtent {eur(a['prix'], nl)} en {n} pouces."),
            (f'Où acheter la {A} et la {B} au meilleur prix ?',
             f"Au relevé du {j} : {A}, {prix_detail(a, nl)} ; {B}, {prix_detail(b, nl)}. Les prix changent souvent : la fiche de chaque modèle donne celui du jour."),
            (f'{A} ou {B} pour la PS5 ?',
             f"La {A} publie {hz(a, nl)} et {hdmiP(a, nl)}, la {B} {hz(b, nl)} et {hdmiP(b, nl)}. 120 Hz et une prise HDMI 2.1 suffisent à la PS5."),
        ]
        summary = [
            f"{A} : {ta}, {hz(a, nl)}, {eur(a['prix'], nl)} chez {a['chez']} au relevé du {j}.",
            f"{B} : {tb}, {hz(b, nl)}, {eur(b['prix'], nl)} chez {b['chez']}.",
            f"Verdict : {court}.",
        ]
        carte = {'question': f'{A} ou {B} ?', 'reponse': court, 'detail': f"En {n} pouces : {eur(a['prix'], nl)} contre {eur(b['prix'], nl)} (relevé du {d[8:10]}/{d[5:7]}).", 'source': 'Prix Coolblue et Vanden Borre'}
        faqSujet = f'la {A} et la {B}'
        hub = f"/tv-{n}-pouces|toutes les TV {n} pouces au meilleur prix du jour" if n in (43, 55, 65, 75, 85) else None
    else:
        L += ['## De verschillen in één oogopslag', '', f'| | {A} | {B} |', '|---|---|---|']
        L += [f'| Technologie | {ta} | {tb} |', f'| Formaat | {n} inch | {n} inch |', f'| Maximale beeldfrequentie | {hz(a, nl)} | {hz(b, nl)} |', f'| HDMI 2.1 | {hdmi(a, nl)} | {hdmi(b, nl)} |']
        L += [f"| Beste prijs op {j} | {eur(a['prix'], nl)} bij {a['chez']} | {eur(b['prix'], nl)} bij {b['chez']} |", '']
        L += ['## Welke heeft het beste beeld?', '']
        if meme_techno:
            L += [f"Beide zijn {ta.replace('QD-', '')}-tv’s: op papier spelen ze in dezelfde categorie. "
                  + ('Een OLED dooft elk beeldpunt apart: perfect zwart ’s avonds, iets minder glans tegenover een groot raam.' if 'OLED' in ta
                     else 'Hun scherm wordt van achteren verlicht: veel licht, minder diep zwart dan een OLED in het donker.' if ta in ('LED', 'QLED')
                     else 'Hun verlichting per zone geeft veel licht en dieper zwart dan een gewone lcd-tv.'), '',
                  'We testen niet zelf in een labo en beslissen dus niet over hun beeld: de verschillen zitten in de beeldverwerking van elk merk, en vergelijkt u het best naast elkaar in de winkel.', '']
        elif {a['techno'].replace('qd-', ''), b['techno'].replace('qd-', '')} == {'oled', 'mini-led'}:
            o, m = (a, b) if 'oled' in a['techno'] else (b, a)
            L += [f"De {o['nom']} is een OLED: elk beeldpunt dooft apart, dus perfect zwart voor films ’s avonds.", '',
                  f"De {m['nom']} is een Mini-LED: het lcd-scherm wordt verlicht door duizenden kleine ledjes, per zone geregeld. Hij straalt feller, een troef in een heel lichte kamer.", '']
        else:
            m, q = (a, b) if a['techno'] == 'mini-led' else (b, a)
            L += [f"De {m['nom']} is een Mini-LED: de verlichting per zone geeft dieper zwart dan de {q['nom']}, een QLED met gelijkmatigere verlichting.", '',
                  f"De {q['nom']} wint op prijs en blijft helder in een lichte kamer.", '']
        L += ['## Om te gamen op PS5 of Xbox?', '']
        L += [f"Kijk naar de beeldfrequentie en de aansluitingen. De {A} haalt {hz(a, nl)} met {hdmiP(a, nl)}; de {B} {hz(b, nl)} met {hdmiP(b, nl)}. "
              'Voor de PS5 en de Xbox Series X volstaan 120 Hz en één HDMI 2.1-aansluiting; meer heeft enkel zin met een pc.', '']
        L += ['## Waar koopt u het goedkoopst?', '']
        L += [f"- **{A}**: {prix_detail(a, nl)}.", f"- **{B}**: {prix_detail(b, nl)}.", '']
        L += [f"Prijzen gecontroleerd op {j}. Ze veranderen vaak: op de fiche van elk model staan de prijs van vandaag en het prijsalarm.", '']
        L += ['## Ons advies volgens uw woonkamer', '']
        if meme_techno:
            L += [f"- **Eerst de prijs**: de {moins['nom']}, {eur(ecart, nl)} goedkoper." if ecart else '- **Zelfde prijs**: kies volgens de aansluitingen en de beeldfrequentie van uw console.',
                  '- **Om te gamen**: het toestel met de meeste HDMI 2.1-aansluitingen en de hoogste beeldfrequentie.',
                  '- **Twijfel over het beeld**: vergelijk ze naast elkaar in de winkel, met een donkere film.']
        else:
            o = a if 'oled' in a['techno'] else b if 'oled' in b['techno'] else None
            helder = (b if o is a else a) if o else (a if a['techno'] == 'mini-led' else b)
            L += [f"- **Films ’s avonds, gedimd licht**: de {(o or helder)['nom']}.", f"- **Heel lichte kamer**: de {helder['nom']}.", f"- **Krap budget**: de {moins['nom']}, {eur(moins['prix'], nl)}."]
        L += ['', f"Alle tv’s van dit formaat: [tv {n} inch](/tv-{n}-inch)." if n in (43, 55, 65, 75, 85) else f"Beide fiches: {lien(a)} en {lien(b)}.", '']
        faq = [
            (f'{A} of {B}: welke is goedkoper?',
             f"Op {j} kost de {moins['nom']} in {n} inch {eur(moins['prix'], nl)} bij {moins['chez']}, tegen {eur(plus['prix'], nl)} voor de {plus['nom']}." if ecart
             else f"Geen van beide: op {j} kosten ze allebei {eur(a['prix'], nl)} in {n} inch."),
            (f'Waar koopt u de {A} en de {B} het goedkoopst?',
             f"Op {j}: {A}, {prix_detail(a, nl)}; {B}, {prix_detail(b, nl)}. Prijzen veranderen vaak: de fiche van elk model toont de prijs van vandaag."),
            (f'{A} of {B} voor de PS5?',
             f"De {A} vermeldt {hz(a, nl)} en {hdmiP(a, nl)}, de {B} {hz(b, nl)} en {hdmiP(b, nl)}. 120 Hz en één HDMI 2.1-aansluiting volstaan voor de PS5."),
        ]
        summary = [
            f"{A}: {ta}, {hz(a, nl)}, {eur(a['prix'], nl)} bij {a['chez']} op {j}.",
            f"{B}: {tb}, {hz(b, nl)}, {eur(b['prix'], nl)} bij {b['chez']}.",
            f"Advies: {court}.",
        ]
        carte = {'question': f'{A} of {B}?', 'reponse': court, 'detail': f"In {n} inch: {eur(a['prix'], nl)} tegen {eur(b['prix'], nl)} (prijs van {d[8:10]}/{d[5:7]}).", 'source': 'Prijzen Coolblue en Vanden Borre'}
        faqSujet = f'de {A} en de {B}'
        hub = f"/tv-{n}-inch|alle tv’s van {n} inch aan de beste prijs van vandaag" if n in (43, 55, 65, 75, 85) else None

    fm = ['---', f'title: {yaml(titre)}', f'seoTitle: {yaml(titre)}', f'faqSujet: {yaml(faqSujet)}', f'h1: {yaml(h1)}', f'description: {yaml(description)}', f'chapo: {yaml(chapo)}',
          f'publishedAt: "{d[:10]}"', f'updatedAt: "{d[:10]}"', 'readingTimeMin: 3', 'categorie: "guides"', f'theme: "{"vergelijken" if nl else "comparer"}"', 'graphe: "non"', 'carteReponse:']
    fm += [f'  {k}: {yaml(v)}' for k, v in carte.items()] + ['  pose: "loupe"']
    if hub:
        fm.append(f'hub: {yaml(hub)}')
    fm.append(f'produits: ["{a["id"]}", "{b["id"]}"]')
    fm.append('aiSummary:')
    fm += [f'  - {yaml(s)}' for s in summary]
    fm.append('faq:')
    for q, r in faq:
        fm += [f'  - q: {yaml(q)}', f'    a: {yaml(r)}']
    fm.append('---')
    nom = f"{slug(a['nom'])}-vs-{slug(b['nom'])}"
    return nom, '\n'.join(fm) + '\n\n' + '\n'.join(L).rstrip() + '\n', titre, description


def main():
    cat, off = charge()
    erreurs = 0
    faits = []
    for rang, (ia, ib) in enumerate(PAIRES):
        for nl, dossier in ((False, 'pages'), (True, 'pages-nl')):
            nom, mdx, t, dsc = page(cat, off, ia, ib, rang, nl)
            open(os.path.join(NICHE, dossier, f'{nom}.mdx'), 'w').write(mdx)
            ok = 60 <= len(t) <= 70 and 150 <= len(dsc) <= 160
            erreurs += not ok
            print(f"{'ok ' if ok else 'KO '} {dossier:8} {nom:34} titre {len(t)} · description {len(dsc)}")
        a, b = modele(cat, off, ia), modele(cat, off, ib)
        faits.append({'slug': nom, 'taille': a['taille'], 'a': {'serie': slug(a['nom']), 'nom': a['nom']}, 'b': {'serie': slug(b['nom']), 'nom': b['nom']}})
    json.dump(faits, open(os.path.join(NICHE, 'duels.json'), 'w'), ensure_ascii=False, indent=1)
    print('duels.json :', len(faits), 'comparatifs')
    sys.exit(1 if erreurs else 0)


if __name__ == '__main__':
    main()
