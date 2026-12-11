// Circuit complet des alertes, sur un site lancé en mode essai (scripts/alertes/essai.sh run) : aucun envoi réel.
// Pour un modèle de chaque marchand trouvé sur les fiches (Amazon, Fnac, Cdiscount, Mon Lit Cabane…) :
// 1 inscription (POST /api/alerte, seuil proposé −10 %) → 2 ligne en base non confirmée + e-mail de confirmation →
// 3 clic de confirmation → 4 tâche de nuit : rien ne part tant que le prix relevé reste au-dessus du seuil →
// 5 seuil remonté au prix du jour (= le prix relevé passe sous le seuil) → e-mail d'alerte, une seule fois →
// 6 deuxième alerte arrêtée par le lien de désinscription (adresse effacée).
// Usage : node scripts/alertes/essai.mjs <site> <base> <dossier-emails>
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const [site, base, dossier] = process.argv.slice(2)
const jeton = process.env.ALERTES_JETON
const sql = (q) => execFileSync('psql', ['-h', process.env.PGSOCK, '-p', process.env.PGPORT_ESSAI, '-d', 'essai', '-AtF', '|', '-c', q], { encoding: 'utf8' }).trim()
const lit = (s) => s.replace(/'/g, "''")
let ko = 0
const ok = (cond, msg) => { console.log(`${cond ? '  ok ' : '  KO '} ${msg}`); if (!cond) ko++ }
const emails = () => readdirSync(dossier).filter((f) => f.endsWith('.json')).sort()
const local = (url) => base + new URL(url.replace(/&amp;/g, '&')).pathname + new URL(url.replace(/&amp;/g, '&')).search
const nuit = async () => (await fetch(`${base}/api/alertes/nuit`, { method: 'POST', headers: { authorization: `Bearer ${jeton}` } })).json()

// Fiches avec le bloc d'alerte : lues dans le plan du site, un modèle par marchand.
const plan = await (await fetch(`${base}/sitemap.xml`)).text()
const urls = [...plan.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
const parMarchand = new Map()
let fichesAvecBloc = 0
for (const u of urls) {
  const r = await fetch(base + u)
  if (r.status !== 200) continue
  const h = await r.text()
  const m = h.match(/id="alerte-prix"[^>]*data-produit="([^"]+)"[^>]*data-marchand="([^"]+)"/)
  if (!m) continue
  fichesAvecBloc++
  const prix = h.match(/Prix du jour[^0-9]*([0-9][0-9\s  ]*(?:,[0-9]+)?)/)
  if (!parMarchand.has(m[2])) parMarchand.set(m[2], { id: m[1], page: u, prix: prix ? Number(prix[1].replace(/[\s  ]/g, '').replace(',', '.')) : null })
}
console.log(`${site} : ${fichesAvecBloc} pages avec le bloc d'alerte prix ; marchands : ${[...parMarchand.keys()].join(', ') || 'aucun'}`)
ok(fichesAvecBloc > 0, 'au moins une fiche montre le bloc')

for (const [marchand, f] of parMarchand) {
  console.log(`\n${marchand} — ${f.id} (${f.page}), prix du jour ${f.prix} €`)
  const email = `essai+${f.id.slice(0, 30)}@exemple.invalid`
  const seuil = Math.floor(f.prix * 0.9)
  const avant = emails().length
  const r = await fetch(`${base}/api/alerte`, { method: 'POST', headers: { 'content-type': 'application/json', referer: base + f.page }, body: JSON.stringify({ outil: 'alerte-prix', cible: f.id, choix: 'choisi', seuil, email, consentement: true, website: '' }) })
  ok(r.status === 200, `1 inscription acceptée (HTTP ${r.status}, seuil ${seuil} €)`)
  const ligne = sql(`SELECT seuil::int, prix_depart, confirme_le IS NULL, jeton FROM alertes.abonnements WHERE site='${lit(site)}' AND cible='${lit(f.id)}' AND email='${lit(email)}' ORDER BY id DESC LIMIT 1`).split('|')
  ok(Number(ligne[0]) === seuil && ligne[2] === 't', `2 enregistrée, non confirmée (seuil ${ligne[0]} €, prix de départ ${ligne[1]} €)`)
  const conf = emails().slice(avant).map((x) => JSON.parse(readFileSync(join(dossier, x), 'utf8'))).find((x) => x.tag.endsWith(':confirmation') && x.a === email)
  const htmlConf = conf ? readFileSync(join(dossier, emails().slice(avant).find((x) => x.includes('confirmation')).replace('.json', '.html')), 'utf8') : ''
  const lienConf = htmlConf.match(/href="([^"]*\/api\/alerte\/confirmer\?j=[^"]+)"/)?.[1]
  const lienStop = htmlConf.match(/href="([^"]*\/api\/alerte\/stop\?j=[^"]+)"/)?.[1]
  ok(Boolean(conf && lienConf && lienStop), `   e-mail de confirmation écrit (sujet « ${conf?.sujet} »), lien de confirmation et lien d'arrêt présents`)
  const c = await fetch(local(lienConf), { redirect: 'manual' })
  ok(c.status === 303 && /etat=confirmee/.test(c.headers.get('location') ?? ''), `3 clic de confirmation → ${c.headers.get('location')}`)
  ok(sql(`SELECT confirme_le IS NOT NULL FROM alertes.abonnements WHERE jeton='${lit(ligne[3])}'`) === 't', '   confirmée en base')
  const n1 = await nuit()
  ok(n1.envoi === true && sql(`SELECT envoye_le IS NULL FROM alertes.abonnements WHERE jeton='${lit(ligne[3])}'`) === 't', `4 nuit, prix au-dessus du seuil : aucune alerte pour ce modèle (prix notés ${n1.prix})`)
  // Le prix relevé passe sous le seuil : on remonte le seuil au prix du jour (même effet, sans toucher au catalogue).
  // Essai seulement : prix de la demande remonté de 10 % et daté d'une semaine plus tôt, pour voir l'ancien prix barré.
  sql(`UPDATE alertes.abonnements SET seuil=prix_depart, prix_depart=round(prix_depart*1.1, 2), cree_le=cree_le - interval '7 days' WHERE jeton='${lit(ligne[3])}'`)
  const av2 = emails().length
  const n2 = await nuit()
  const alerte = emails().slice(av2).map((x) => ({ x, j: JSON.parse(readFileSync(join(dossier, x), 'utf8')) })).find(({ j }) => j.tag.endsWith(':alerte-prix') && j.a === email)
  ok(n2.alertes >= 1 && Boolean(alerte), `5 nuit, prix sous le seuil : e-mail d'alerte écrit (« ${alerte?.j.sujet} »), List-Unsubscribe ${alerte?.j.listUnsubscribe ? 'présent' : 'absent'}`)
  ok(sql(`SELECT envoye_le IS NOT NULL FROM alertes.abonnements WHERE jeton='${lit(ligne[3])}'`) === 't', '   alerte marquée envoyée')
  const av3 = emails().length
  await nuit()
  ok(!emails().slice(av3).some((x) => x.includes('alerte-prix') && readFileSync(join(dossier, x), 'utf8').includes(email)), '   nuit suivante : pas de second e-mail')
  // 6 désinscription d'une deuxième alerte par le lien de l'e-mail de confirmation.
  const email2 = email.replace('essai+', 'essai2+')
  await fetch(`${base}/api/alerte`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ outil: 'alerte-prix', cible: f.id, choix: 'choisi', seuil, email: email2, consentement: true, website: '' }) })
  const j2 = sql(`SELECT jeton FROM alertes.abonnements WHERE email='${lit(email2)}' ORDER BY id DESC LIMIT 1`)
  const s = await fetch(`${base}/api/alerte/stop?j=${j2}`, { redirect: 'manual' })
  ok(s.status === 303 && /etat=arretee/.test(s.headers.get('location') ?? '') && sql(`SELECT email IS NULL AND desinscrit_le IS NOT NULL FROM alertes.abonnements WHERE jeton='${lit(j2)}'`) === 't', `6 désinscription en un clic → ${s.headers.get('location')}, adresse effacée`)
}
const brevo = readFileSync(join(dossier, '..', '..', `next-${site}.log`), 'utf8').match(/brevo/gi)
ok(!brevo, 'aucun appel à Brevo dans le journal du serveur')
console.log(`\n${ko ? `${ko} contrôle(s) en échec` : 'circuit complet : tout est bon'} ; e-mails écrits dans ${dossier}`)
process.exit(ko ? 1 : 0)
