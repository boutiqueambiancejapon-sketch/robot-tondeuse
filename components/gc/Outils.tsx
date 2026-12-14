'use client'
/**
 * Amélioration progressive des listes du gabarit C (préversion V2, v2.js) : filtres à compteurs, tri, filtres pris
 * dans l'adresse (#type=ust), comparateur de 2 à 3 modèles. Tout le texte est servi par le serveur ; sans JavaScript,
 * toutes les cartes restent visibles. Le composant ne rend rien : il branche les gestionnaires sur le HTML servi.
 */
import { useEffect } from 'react'
import { fx } from '@/lib/i18n/langue'

type Ligne = { nom: string; img: string | null; prix: string | null; prixv: number | null; note: number | null; lum: string; lumens: number | null; type: string; recul: string | null; latence: number | null; son: number | null; url: string | null; ens: string | null }

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)]
const fr = (v: number, d = 1) => v.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d })
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string)

function filtres(grille: HTMLElement) {
  const cartes = $$('.carte', grille)
  const boites = $$<HTMLInputElement>('.filtres input[type=checkbox]')
  const q = $<HTMLInputElement>('#q-marque')
  const passe = (c: HTMLElement, sauf?: string) => {
    const g: Record<string, string[]> = {}
    boites.filter((b) => b.checked && b.name !== sauf).forEach((b) => (g[b.name] ||= []).push(b.value))
    const txt = q?.value.trim().toLowerCase()
    if (txt && !(c.dataset.nomMarque ?? '').includes(txt)) return false
    return Object.entries(g).every(([k, vals]) => vals.some((v) => (c.dataset[k] ?? '').split(' ').includes(v)))
  }
  const applique = () => {
    let n = 0
    cartes.forEach((c) => {
      const ok = passe(c)
      c.hidden = !ok
      n += Number(ok)
    })
    boites.forEach((b) => {
      const k = cartes.filter((c) => passe(c, b.name) && (c.dataset[b.name] ?? '').split(' ').includes(b.value)).length
      const l = b.closest('label')!
      $('.n', l)!.textContent = String(k)
      l.classList.toggle('vide', !k)
    })
    $$('.compte').forEach((e) => (e.textContent = fx(`${n}\u00a0modèle${n > 1 ? 's' : ''}`, `${n}\u00a0model${n > 1 ? 'len' : ''}`)))
    const act = $('#actifs')
    if (!act) return
    act.replaceChildren()
    boites.filter((b) => b.checked).forEach((b) => {
      const x = document.createElement('button')
      x.type = 'button'
      x.textContent = `Retirer : ${$('.l', b.closest('label')!)!.textContent}`
      x.onclick = () => {
        b.checked = false
        applique()
      }
      act.append(x)
    })
  }
  boites.forEach((b) => b.addEventListener('change', applique))
  q?.addEventListener('input', applique)
  $$('.raz').forEach((x) =>
    x.addEventListener('click', () => {
      boites.forEach((b) => (b.checked = false))
      if (q) q.value = ''
      applique()
    }),
  )
  const f = $('.filtres')
  $$('.ouvrir-filtres, .fermer-filtres').forEach((x) => x.addEventListener('click', () => f?.classList.toggle('ouvert')))
  $<HTMLSelectElement>('#tri')?.addEventListener('change', (e) => {
    const [cle, sens] = (e.target as HTMLSelectElement).value.split(':')
    cartes
      .slice()
      .sort((a, b) => {
        const va = parseFloat(a.dataset[cle] ?? ''), vb = parseFloat(b.dataset[cle] ?? '')
        if (isNaN(va)) return 1
        if (isNaN(vb)) return -1
        return sens === 'asc' ? va - vb : vb - va
      })
      .forEach((c) => grille.append(c))
  })
  // Filtres pris dans l'adresse (#type=ust,image=4k) : au chargement et quand un lien du menu change l'ancre.
  const depuisAdresse = (raz: boolean) => {
    const h = decodeURIComponent(location.hash.slice(1))
    if (!h) return
    if (raz) boites.forEach((b) => (b.checked = false))
    h.split(',').forEach((v) => {
      const [g, val] = v.includes('=') ? v.split('=') : ['type', v]
      const b = boites.find((x) => x.name === g && x.value === val)
      if (b) b.checked = true
    })
  }
  depuisAdresse(false)
  window.addEventListener('hashchange', () => {
    depuisAdresse(true)
    applique()
  })
  applique()
}

function comparateur(plateau: HTMLElement) {
  const coches = $$<HTMLInputElement>('.cmp input')
  const btn = $<HTMLButtonElement>('#comparer')!
  const dlg = $<HTMLDialogElement>('#dlg-cmp')!
  const D: Record<string, Ligne> = JSON.parse($('#donnees-cmp')?.textContent ?? '{}')
  const maj = () => {
    const sel = coches.filter((c) => c.checked)
    coches.forEach((c) => (c.disabled = !c.checked && sel.length >= 3))
    plateau.classList.toggle('visible', sel.length > 0)
    $('.noms', plateau)!.textContent = sel.map((c) => c.dataset.nom).join(' · ')
    btn.textContent = sel.length < 2 ? 'Cochez un 2e modèle' : `Comparer (${sel.length})`
    btn.disabled = sel.length < 2
  }
  coches.forEach((c) => c.addEventListener('change', maj))
  $('#vider')?.addEventListener('click', () => {
    coches.forEach((c) => (c.checked = false))
    maj()
  })
  btn.addEventListener('click', () => {
    const ps = coches.filter((c) => c.checked).map((c) => D[c.value]).filter(Boolean)
    const lignes: [string, (p: Ligne) => string, (keyof Ligne)?, ('min' | 'max')?][] = [
      ['Photo', (p) => (p.img ? `<img src="${esc(p.img)}" alt="${esc(p.nom)}">` : '')],
      ['Meilleur prix', (p) => esc(p.prix ?? 'pas de prix relevé'), 'prixv', 'min'],
      ['Note du site', (p) => (p.note ? `${fr(p.note)}/10` : 'pas de note'), 'note', 'max'],
      ['Luminosité', (p) => esc(p.lum), 'lumens', 'max'],
      ['Type', (p) => esc(p.type)],
      ['Image 100 pouces', (p) => esc(p.recul ?? 'non publié')],
      ['Latence en jeu', (p) => (p.latence ? `${fr(p.latence)} ms` : 'non publiée'), 'latence', 'min'],
      ['Son', (p) => (p.son ? `${p.son} W` : 'non publié'), 'son', 'max'],
      ['Acheter', (p) => (p.url ? `<a class="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href="${esc(p.url)}">${esc(p.ens ?? '')}</a>` : '')],
    ]
    let t = `<thead><tr><th></th>${ps.map((p) => `<th>${esc(p.nom)}</th>`).join('')}</tr></thead><tbody>`
    lignes.forEach(([lib, f, k, sens]) => {
      let best: number | null = null
      if (k) {
        const vals = ps.map((p) => p[k]).filter((v): v is number => typeof v === 'number')
        if (vals.length > 1) best = sens === 'min' ? Math.min(...vals) : Math.max(...vals)
      }
      t += `<tr><th scope="row">${lib}</th>${ps.map((p) => `<td class="${best !== null && k && p[k] === best ? 'mieux' : ''}">${f(p)}</td>`).join('')}</tr>`
    })
    $('#tab-cmp')!.innerHTML = `${t}</tbody>`
    dlg.showModal()
  })
  $('#fermer-cmp')?.addEventListener('click', () => dlg.close())
  maj()
}

export function OutilsListe() {
  useEffect(() => {
    const g = $('#grille')
    if (g) filtres(g)
    const p = $('.plateau')
    if (p) comparateur(p)
  }, [])
  return null
}
