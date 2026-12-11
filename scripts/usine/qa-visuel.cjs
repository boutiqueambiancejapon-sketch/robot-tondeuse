// Contrôle visuel des sites produits (propriétaire, 07/12/2026), copié de neko-voyage/scripts/friends-ui-check.cjs et
// scripts/usine/qa.cjs, adapté au moteur produits. Usage : node scripts/usine/qa-visuel.cjs <base> [--pages N]
// Pages : l'accueil + une page par type d'adresse du plan du site (premier segment), N au plus (12 par défaut) ;
// --puces-toutes : en plus, les règles puce-navigateur (puce, ::marker, triangle de <summary>), mot-colle et bouton-deborde sur toutes les pages à 390 px.
// À 390 px (iPhone) et 1 440 px, sous Chromium, puis l'accueil et 2 pages sous WebKit (iPhone 13, moteur de Safari) :
//   contraste  : texte / fond ≥ 4,5:1 (fond calculé en remontant les parents) ;
//   bouton-2-lignes : un bouton ou lien-bouton dont le texte passe sur deux lignes ;
//   debordement : page plus large que l'écran ;
//   bouton-deborde : bouton plus large qu'un de ses conteneurs (carte, colonne) : il sort de la carte (10/12/2026) ;
//   carte-deborde : élément d'une carte produit (texte, case, lien) qui sort de la carte, même masqué (11/12/2026) ;
//   puce-navigateur : liste du contenu avec la puce par défaut, ou retrait vide sans puce graphique ;
//   image-cassee : image non chargée ;
//   mot-colle : bouton ou lien dont deux mots se collent à l'écran (« Voir les5 modèles », 09/12/2026) : espace en bout de
//               texte avant un <span> dans un bouton en flex ou en grille (l'espace tombe), ou texte affiché « les5 », « de12 » ;
//   ligne-longue : à 1 440 px, paragraphe de plus de 140 signes large de plus de 960 px (mobile étiré).
// Règles dures (bloquent) et alertes : MODE plus bas. Code de sortie 1 si une règle dure échoue.
const { chromium, webkit, devices } = require('/home/administrator/tools/pw/node_modules/playwright')
const args = process.argv.slice(2)
const BASE = (args.find((a) => !a.startsWith('--')) || 'http://127.0.0.1:3103').replace(/\/$/, '')
const N = Number(args[args.indexOf('--pages') + 1]) || 12
const MODE = { debordement: 'dur', 'bouton-deborde': 'dur', 'carte-deborde': 'dur', 'image-cassee': 'dur', 'puce-navigateur': 'dur', 'mot-colle': 'dur', 'bouton-2-lignes': 'alerte', contraste: 'alerte', 'ligne-longue': 'alerte', http: 'dur' }
const res = []
const bad = (regle, m) => res.push([regle, m])

async function urls() {
  const x = await (await fetch(`${BASE}/sitemap.xml`)).text()
  const list = [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].replace(/&amp;/g, '&')).pathname)
  const parType = new Map([['/', '/']])
  for (const u of list) {
    const seg = u.split('/').filter(Boolean)
    const k = seg.length > 1 ? seg[0] : /-vs-/.test(u) ? 'duel' : /moins-de?-\d+/.test(u) ? 'budget' : /^\/(avis|meilleur|quel|comment)-/.test(u) ? u.split('-')[0] : 'racine-' + (parType.size % 4)
    if (!parType.has(k)) parType.set(k, u)
  }
  return [...parType.values()].slice(0, N)
}

function audit(large) {
  const out = []
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r, g, b, a } }
  const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b) }
  const mix = (t, u) => ({ r: t.r * t.a + u.r * (1 - t.a), g: t.g * t.a + u.g * (1 - t.a), b: t.b * t.a + u.b * (1 - t.a), a: 1 })
  const label = (el) => `${el.tagName.toLowerCase()}${typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''} « ${(el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)} »`
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05 }
  function fond(el) {
    const couches = []
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n)
      if (s.backgroundImage && s.backgroundImage !== 'none') return null // image ou dégradé : non mesurable ici
      const c = parse(s.backgroundColor)
      if (c && c.a > 0) { couches.push(c); if (c.a >= 0.99) break }
    }
    let bg = { r: 255, g: 255, b: 255, a: 1 }
    for (let i = couches.length - 1; i >= 0; i--) bg = couches[i].a >= 0.99 ? couches[i] : mix(couches[i], bg)
    return bg
  }
  const vus = new Set()
  for (const el of document.querySelectorAll('header *, main *, footer *')) {
    if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'OPTION', 'svg', 'path'].includes(el.tagName)) continue
    if (el.closest('[hidden], [aria-hidden="true"], .sr-only, details:not([open]) > :not(summary)')) continue
    const propre = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
    if (!propre || !visible(el)) continue
    const s = getComputedStyle(el)
    const fg = parse(s.color); if (!fg) continue
    const bg = fond(el); if (!bg) continue
    const c = fg.a < 1 ? mix(fg, bg) : fg
    const L1 = lum(c), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05)
    const grand = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.6 && Number(s.fontWeight) >= 700)
    if (ratio < (grand ? 3 : 4.5)) { const k = label(el); if (!vus.has(k)) { vus.add(k); out.push(['contraste', `${ratio.toFixed(2)}:1 ${k}`]) } }
  }
  for (const b of document.querySelectorAll('main button, main a[class*="btn"], main a[class*="cta"], main a[class*="bouton"], main .go, header button')) {
    if (!visible(b) || b.textContent.trim().length > 60) continue
    const lh = parseFloat(getComputedStyle(b).lineHeight) || parseFloat(getComputedStyle(b).fontSize) * 1.3
    const r = b.getBoundingClientRect()
    if (r.height > Math.max(60, lh * 2.6)) out.push(['bouton-2-lignes', `${label(b)} (${Math.round(r.height)} px de haut)`])
  }
  for (const b of document.querySelectorAll('main a[class*="btn"], main button')) {
    if (!visible(b)) continue
    const w = b.getBoundingClientRect().width
    for (let e = b.parentElement; e && e.tagName !== 'MAIN'; e = e.parentElement) {
      const s = getComputedStyle(e)
      if (s.display === 'contents' || /auto|scroll/.test(s.overflowX)) break
      if (e.getBoundingClientRect().width + 1 < w) { out.push(['bouton-deborde', `${label(b)} (${Math.round(w)} px) dans ${label(e)} (${Math.round(e.getBoundingClientRect().width)} px)`]); break }
    }
  }
  // carte-deborde (11/12/2026) : aucun élément du corps d'une carte produit ne sort de la carte (la case « Comparer » était
  // coupée hors de la carte à 1 440 px : la carte masque ce qui dépasse, donc la page ne déborde pas et rien ne le voyait).
  for (const c of document.querySelectorAll('main .carte, main .g-carte')) {
    if (!visible(c)) continue
    const cr = c.getBoundingClientRect()
    for (const e of c.querySelectorAll('.corps *, .g-carte-corps *')) {
      if (!visible(e) || e.closest('.photo')) continue
      const r = e.getBoundingClientRect()
      if (r.right > cr.right + 1 || r.left < cr.left - 1) { out.push(['carte-deborde', `${label(e)} sort de la carte ${label(c).slice(0, 60)}`]); break }
    }
  }
  if (document.documentElement.scrollWidth > innerWidth + 1) out.push(['debordement', `page plus large que l'écran (${document.documentElement.scrollWidth} > ${innerWidth})`])
  for (const l of document.querySelectorAll('main ul, main ol')) {
    if (!visible(l) || l.closest('nav, [role="navigation"], [role="tablist"], table')) continue
    const li = [...l.children].find((x) => x.tagName === 'LI' && visible(x)); if (!li) continue
    const sl = getComputedStyle(li).listStyleType, sul = getComputedStyle(l)
    const avant = getComputedStyle(li, '::before'), marque = avant.content && avant.content !== 'none' && avant.content !== 'normal'
    const fond = getComputedStyle(li).backgroundImage !== 'none' || getComputedStyle(li).display !== 'list-item'
    // Rendu calculé (09/12/2026) : ::marker affiché (puce du navigateur, même si la liste a une classe), ou « puce maison »
    // qui n'est qu'un petit rond plein de la couleur du texte, sans coche ni chiffre : le lecteur y voit la puce noire.
    const mk = getComputedStyle(li, '::marker').content, apres = getComputedStyle(li, '::after')
    const markerVu = getComputedStyle(li).display === 'list-item' && (sl !== 'none' || !['normal', 'none', '""', "''"].includes(mk))
    const rondNu = marque && /^(""|'')$/.test(avant.content) && parseFloat(avant.width) <= 10 && parseFloat(avant.borderTopLeftRadius) >= parseFloat(avant.width) / 2 - 0.5 && avant.backgroundImage === 'none' && avant.maskImage in { none: 1, undefined: 1 } && (!apres.content || ['none', 'normal'].includes(apres.content)) && (() => { const a = parse(avant.backgroundColor), t = parse(getComputedStyle(li).color); return a && t && Math.abs(lum(a) - lum(t)) < 0.05 })()
    if (markerVu && !marque) out.push(['puce-navigateur', `puce par défaut (${sl}, marker ${mk}) : ${label(l)}`])
    else if (rondNu) out.push(['puce-navigateur', `rond plein couleur du texte, lu comme la puce du navigateur : ${label(l)}`])
    else if (sl === 'none' && !marque && !fond && parseFloat(sul.paddingLeft) >= 16 && !li.querySelector('svg, img')) out.push(['puce-navigateur', `retrait vide sans puce : ${label(l)}`])
  }
  // Repli <details> : jamais le triangle du navigateur (sommaire, FAQ, « voir le tableau »…), chevron dessiné à la place.
  for (const sm of document.querySelectorAll('main summary')) {
    if (!visible(sm)) continue
    const cs = getComputedStyle(sm), mk = getComputedStyle(sm, '::marker').content
    if (cs.display === 'list-item' && cs.listStyleType !== 'none' && !['""', "''", 'none'].includes(mk)) out.push(['puce-navigateur', `triangle du navigateur (${cs.listStyleType}) : ${label(sm)}`])
  }
  // Mot collé à un chiffre dans un bouton ou un lien (« Voir les5 modèles », Boutique.tsx, 09/12/2026). Deux contrôles :
  // 1) structure : dans un conteneur flex ou grille, l'espace qui finit (ou commence) un texte à côté d'un élément tombe ;
  //    vrai même pour un bouton caché (tiroir des filtres fermé) ; 2) texte affiché : petit mot collé à un chiffre.
  const MOT = /\p{L}|\d/u
  const COLLE = /(?:^|[^\p{L}\d])(?:les|des|de|du|le|la|au|aux|en|sur|dès|pour|et|ou|avec|sans|plus|moins|par|entre|voir|tous|toutes|jusqu’à|jusqu'à)\d+|\d(?:modèles?|matelas|nuits|ans|tailles|euros|avis|lits?|sommiers?|guides?|marques?|questions)\b/iu
  for (const el of document.querySelectorAll('a, button, summary, [role="button"]')) {
    const d = getComputedStyle(el).display
    if (/flex|grid/.test(d) && !(parseFloat(getComputedStyle(el).columnGap) >= 2)) {
      const ns = [...el.childNodes].filter((n) => n.nodeType === 3 || (n.nodeType === 1 && getComputedStyle(n).display !== 'none'))
      ns.forEach((n, i) => {
        if (n.nodeType !== 3) return
        const t = n.data, av = ns[i + 1], ap = ns[i - 1]
        if (av && av.nodeType === 1 && /[ \t\n\r]$/.test(t) && MOT.test(t.trim().slice(-1)) && MOT.test((av.textContent || '').trim().charAt(0))) out.push(['mot-colle', `espace perdu avant « ${(av.textContent || '').trim().slice(0, 20)} » (${d}) : ${label(el)}`])
        if (ap && ap.nodeType === 1 && /^[ \t\n\r]/.test(t) && MOT.test(t.trim().charAt(0)) && MOT.test((ap.textContent || '').trim().slice(-1))) out.push(['mot-colle', `espace perdu après « ${(ap.textContent || '').trim().slice(-20)} » (${d}) : ${label(el)}`])
      })
    }
    const m = visible(el) && COLLE.exec(el.innerText || '')
    if (m) out.push(['mot-colle', `« ${m[0].trim()} » affiché : ${label(el)}`])
  }
  for (const img of document.querySelectorAll('img')) if (img.complete && img.naturalWidth === 0 && img.getAttribute('loading') !== 'lazy') out.push(['image-cassee', (img.currentSrc || img.src).slice(0, 90)])
  if (large) for (const t of document.querySelectorAll('main p, main li')) if (visible(t) && t.textContent.trim().length > 140 && t.getBoundingClientRect().width > 960 && !t.querySelector('p,li,ul,ol,div')) { out.push(['ligne-longue', `${label(t)} (${Math.round(t.getBoundingClientRect().width)} px)`]); break }
  return out
}

async function passe(p, u, w) {
  const r = await p.goto(BASE + u, { waitUntil: 'networkidle', timeout: 30000 }).catch((e) => ({ status: () => String(e).slice(0, 50) }))
  if (r.status() !== 200) return bad('http', `${w} ${u} : HTTP ${r.status()}`)
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((s) => setTimeout(s, 30)) } window.scrollTo(0, 0) })
  await p.waitForLoadState('networkidle').catch(() => {})
  for (const [k, m] of await p.evaluate(audit, w >= 1024)) bad(k, `${w} ${u} : ${m}`)
}

;(async () => {
  const list = await urls()
  const b = await chromium.launch()
  for (const [w, h, mobile] of [[390, 844, true], [1440, 900, false]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile })
    const p = await ctx.newPage()
    for (const u of list) await passe(p, u, w)
    await ctx.close()
  }
  // --puces-toutes : puces et triangles contrôlés sur TOUTES les pages du plan du site à 390 px (le 09/12/2026, la puce
  // noire de /choisir-matelas avait échappé au contrôle par type d'adresse).
  if (args.includes('--puces-toutes')) {
    const x = await (await fetch(`${BASE}/sitemap.xml`)).text()
    const toutes = [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].replace(/&amp;/g, '&')).pathname).filter((u) => !list.includes(u))
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
    const p = await ctx.newPage()
    for (const u of toutes) {
      const r = await p.goto(BASE + u, { waitUntil: 'load', timeout: 30000 }).catch(() => null)
      if (!r || r.status() !== 200) { bad('http', `390 ${u} : HTTP ${r ? r.status() : 'erreur'}`); continue }
      for (const [k, m] of await p.evaluate(audit, false)) if (k === 'puce-navigateur' || k === 'mot-colle' || k === 'bouton-deborde' || k === 'carte-deborde') bad(k, `390 ${u} : ${m}`)
    }
    await ctx.close()
    console.log(`puces : ${toutes.length} page(s) de plus contrôlée(s) à 390 px.`)
  }
  await b.close()
  const wk = await webkit.launch()
  const ctx = await wk.newContext({ ...devices['iPhone 13'] })
  const p = await ctx.newPage()
  for (const u of list.slice(0, 3)) await passe(p, u, 'WebKit iPhone 13')
  // Menu iPhone : le bouton du menu ouvre bien un panneau visible (bug backdrop-filter du 06/12/2026 sur WebKit).
  await p.goto(BASE + '/', { waitUntil: 'networkidle' })
  const bouton = p.locator('header button[aria-expanded], header button[aria-controls], header button:has-text("Menu"), header button:has-text("MENU")').first()
  if (await bouton.count()) {
    // Le panneau visé par aria-controls (ou, à défaut, un dialogue / une nav) doit être visible et haut d'au moins 40 % de l'écran.
    const cible = await bouton.getAttribute('aria-controls')
    await bouton.click()
    await p.waitForTimeout(400)
    const h = await p.evaluate((id) => {
      const el = (id && document.getElementById(id)) || document.querySelector('[role="dialog"]:not([hidden]), header nav')
      if (!el) return 0
      const r = el.getBoundingClientRect(), s = getComputedStyle(el)
      return s.visibility === 'hidden' || s.display === 'none' ? 0 : Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)
    }, cible)
    if (h < 0.4 * 844) bad('menu-webkit', `WebKit iPhone 13 : le menu ouvert n'occupe que ${Math.round(h)} px de l'écran`)
    if ((await p.evaluate(() => document.documentElement.scrollWidth)) > 391) bad('debordement', 'WebKit iPhone 13 : menu ouvert plus large que l\'écran')
  } else bad('menu-webkit', 'WebKit iPhone 13 : aucun bouton de menu trouvé dans l\'en-tête')
  await wk.close()
  MODE['menu-webkit'] = 'dur'
  let durs = 0
  for (const r of Object.keys(MODE)) {
    const l = [...new Set(res.filter((x) => x[0] === r).map((x) => x[1]))]
    if (MODE[r] === 'dur') durs += l.length
    console.log(`${l.length ? (MODE[r] === 'dur' ? '✗' : '!') : '✓'} ${r} (${MODE[r]}) : ${l.length}`)
    for (const x of l.slice(0, 15)) console.log(`    ${x}`)
    if (l.length > 15) console.log(`    … et ${l.length - 15} autre(s)`)
  }
  console.log(`qa-visuel : ${list.length} pages × 390 et 1 440 px + WebKit iPhone 13, ${durs} erreur(s) bloquante(s).`)
  process.exit(durs ? 1 : 0)
})()
