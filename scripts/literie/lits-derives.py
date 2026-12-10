#!/usr/bin/env python3
"""
Champs dérivés des lits (sous-hubs de /lit-enfant et /lit-bebe, demande du propriétaire du 10/12/2026).
Calculés seulement depuis ce que le catalogue contient déjà (nom du modèle, options, hauteur, matériaux) ; jamais devinés :
  couchage_sol : 'oui' si le nom dit « au sol » ou si la fiche donne un couchage au sol (lits enfant simples et cabanes) ;
  tiroir       : 'inclus' si le nom le dit (« Tiroir », versions « T » de Mon Lit Cabane, « avec tiroir ») ou si un lit gigogne
                 ou un tiroir est inclus ; 'option' si la fiche le propose en option ; sinon None ;
  gigogne      : 'oui' si un lit gigogne est inclus ;
  evolutif     : 'oui' pour un lit bébé ou un berceau évolutif (type « evolutif » ou « évolutif » dans le nom).
Relançable : python3 scripts/literie/lits-derives.py (appelé aussi en fin de flux-monlitcabane.py).
"""
import json
import os
import re

CAT = os.path.join(os.path.dirname(__file__), '..', '..', 'niches', 'literie', 'catalogue.json')
# Versions « T » de Mon Lit Cabane : le T final ajoute un tiroir (BT, DBT, DPT, DT, LT ; WBT pour le superposé séparable).
VERSION_T = re.compile(r'^(BT|DBT|DPT|DT|LT) Premium$|\bWBT\b')


def derives(p):
    c = p['caracteristiques']
    nom = p.get('modele') or ''
    opt = (c.get('options_lit') or '').lower()
    haut = (c.get('hauteur') or '').lower()
    mat = (c.get('materiaux') or '').lower()
    t = c.get('type_lit')
    d = dict(couchage_sol=None, tiroir=None, gigogne=None, evolutif=None)
    if c.get('famille') != 'lit':
        return d
    if c.get('public') == 'enfant' and t in ('lit', 'cabane', 'sol') and (
            re.search(r'\bau sol\b', nom, re.I) or 'couchage au sol' in haut or 'espace sous le lit : 1-2' in haut):
        d['couchage_sol'] = 'oui'
    if 'gigogne inclus' in opt:
        d['gigogne'] = 'oui'
    if re.search(r'\btiroir\b', nom, re.I) or VERSION_T.search(nom) or d['gigogne'] or 'tiroir inclus' in mat:
        d['tiroir'] = 'inclus'
    elif 'tiroir' in opt:
        d['tiroir'] = 'option'
    if c.get('public') == 'bebe' and (t == 'evolutif' or re.search(r'évolutif|evolutif', nom + ' ' + p['id'], re.I)):
        d['evolutif'] = 'oui'
    return d


def appliquer(cat):
    for p in cat:
        p['caracteristiques'].update(derives(p))
    return cat


def main():
    cat = json.load(open(CAT))
    appliquer(cat)
    json.dump(cat, open(CAT, 'w'), ensure_ascii=False, indent=1)
    lits = [p for p in cat if p['caracteristiques'].get('famille') == 'lit']
    for k in ('couchage_sol', 'tiroir', 'gigogne', 'evolutif'):
        vals = [p['caracteristiques'][k] for p in lits if p['caracteristiques'].get(k)]
        print(k, len(vals), {v: vals.count(v) for v in set(vals)})


if __name__ == '__main__':
    main()
