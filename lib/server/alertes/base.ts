import 'server-only'
import { randomBytes } from 'node:crypto'
import type { Pool } from 'pg'
import { HUMAN_VIEW } from '@/lib/server/dashboard/sessions'
import { getPool } from '@/lib/server/db'
import { SCHEMA_ALERTES } from './schema'
import type { ChoixSeuil, Outil, PrixJour } from '@/lib/alertes/regles'

/**
 * Base des alertes e-mail (schéma `alertes`, db/alertes.sql), commune aux sites du moteur : chaque ligne porte son site.
 * Sans DATABASE_URL (construction locale), rien ne s'enregistre et les formulaires restent masqués.
 */

const holder = globalThis as unknown as { alertesPretes?: Promise<boolean> }

/** Crée le schéma au premier usage (texte de db/alertes.sql, idempotent). false si la base refuse. */
export function basePrete(pool: Pool | null = getPool()): Promise<boolean> {
  if (!pool) return Promise.resolve(false)
  holder.alertesPretes ??= (async () => {
    try {
      await pool.query(SCHEMA_ALERTES)
      return true
    } catch (err) {
      console.error('[alertes] schéma', err instanceof Error ? err.message : err)
      holder.alertesPretes = undefined
      return false
    }
  })()
  return holder.alertesPretes
}

export const nouveauJeton = () => randomBytes(24).toString('base64url')
export const JETON = /^[A-Za-z0-9_-]{32}$/

export type Demande = { site: string; outil: Outil; cible: string; choix: ChoixSeuil | null; seuil: number | null; prixDepart: number | null; email: string; page: string; lettre: boolean }

/** Enregistre une demande en attente de confirmation ; renvoie son jeton. Une même demande encore en attente est réutilisée. */
export async function enregistrer(d: Demande): Promise<string | null> {
  const pool = getPool()
  if (!pool || !(await basePrete(pool))) return null
  const deja = await pool.query<{ jeton: string }>(
    `SELECT jeton FROM alertes.abonnements WHERE site=$1 AND outil=$2 AND cible=$3 AND lower(email)=lower($4) AND desinscrit_le IS NULL AND envoye_le IS NULL ORDER BY id DESC LIMIT 1`,
    [d.site, d.outil, d.cible, d.email],
  )
  if (deja.rows[0]) {
    await pool.query(`UPDATE alertes.abonnements SET choix=$2, seuil=$3, prix_depart=$4, lettre=lettre OR $5 WHERE jeton=$1`, [deja.rows[0].jeton, d.choix, d.seuil, d.prixDepart, d.lettre])
    return deja.rows[0].jeton
  }
  const jeton = nouveauJeton()
  await pool.query(
    `INSERT INTO alertes.abonnements (site, outil, cible, choix, seuil, prix_depart, email, jeton, page, lettre) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
    [d.site, d.outil, d.cible, d.choix, d.seuil, d.prixDepart, d.email, jeton, d.page.slice(0, 300), d.lettre],
  )
  return jeton
}

export type Abonnement = { id: number; site: string; outil: Outil; cible: string; choix: ChoixSeuil | null; seuil: number | null; email: string | null; jeton: string; page: string | null; lettre: boolean; confirme_le: Date | null; desinscrit_le: Date | null; prix_depart: number | null; cree_le: string | null }

const COLONNES = 'id, site, outil, cible, choix, seuil::float8 AS seuil, email, jeton, page, lettre, confirme_le, desinscrit_le, prix_depart::float8 AS prix_depart, cree_le::date::text AS cree_le'

export async function parJeton(jeton: string): Promise<Abonnement | null> {
  const pool = getPool()
  if (!pool || !JETON.test(jeton) || !(await basePrete(pool))) return null
  const r = await pool.query<Abonnement>(`SELECT ${COLONNES} FROM alertes.abonnements WHERE jeton=$1`, [jeton])
  return r.rows[0] ?? null
}

/** Confirme (double confirmation) ; renvoie l'abonnement s'il vient d'être confirmé, null sinon. */
export async function confirmer(jeton: string): Promise<Abonnement | null> {
  const pool = getPool()
  if (!pool || !JETON.test(jeton) || !(await basePrete(pool))) return null
  const r = await pool.query<Abonnement>(`UPDATE alertes.abonnements SET confirme_le=now() WHERE jeton=$1 AND confirme_le IS NULL AND desinscrit_le IS NULL RETURNING ${COLONNES}`, [jeton])
  return r.rows[0] ?? null
}

/** Désinscription en un clic : l'adresse est effacée tout de suite. true si une alerte active a été arrêtée. */
export async function desinscrire(jeton: string): Promise<boolean> {
  const pool = getPool()
  if (!pool || !JETON.test(jeton) || !(await basePrete(pool))) return false
  const r = await pool.query(`UPDATE alertes.abonnements SET desinscrit_le=now(), email=NULL WHERE jeton=$1 AND desinscrit_le IS NULL`, [jeton])
  return (r.rowCount ?? 0) > 0
}

/** Alertes actives d'un outil sur un site (confirmées, non arrêtées ; pour l'alerte prix, pas encore envoyées). */
export async function actives(site: string, outil: Outil): Promise<Abonnement[]> {
  const pool = getPool()
  if (!pool || !(await basePrete(pool))) return []
  const r = await pool.query<Abonnement>(
    `SELECT ${COLONNES} FROM alertes.abonnements WHERE site=$1 AND outil=$2 AND confirme_le IS NOT NULL AND desinscrit_le IS NULL AND email IS NOT NULL ${outil === 'alerte-prix' ? 'AND envoye_le IS NULL' : ''}`,
    [site, outil],
  )
  return r.rows
}

/** Marque un e-mail parti. Pour l'alerte prix et le comparatif, envoye_le rend l'envoi définitif (« une fois »). */
export async function noterEnvoi(site: string, type: 'confirmation' | 'alerte' | 'flash' | 'flash-email' | 'comparatif' | 'fiche-guide', a: Pick<Abonnement, 'id' | 'outil' | 'cible'>): Promise<void> {
  const pool = getPool()
  if (!pool) return
  await pool.query(`INSERT INTO alertes.envois (site, type, outil, cible, abonnement) VALUES ($1,$2,$3,$4,$5)`, [site, type, a.outil, a.cible, a.id || null])
  // Alerte prix et comparatif ne partent qu'une fois : l'adresse est effacée dès l'envoi (plus rien à lui écrire).
  if (type === 'alerte' || type === 'comparatif' || type === 'fiche-guide') await pool.query(`UPDATE alertes.abonnements SET envoye_le=now(), email=NULL WHERE id=$1`, [a.id])
}

/** Dernier signalement flash d'un produit sur un site (jours), pour ne pas le répéter avant 7 jours. */
export async function dernierFlash(site: string, produit: string): Promise<Date | null> {
  const pool = getPool()
  if (!pool) return null
  const r = await pool.query<{ ts: Date }>(`SELECT max(ts) AS ts FROM alertes.envois WHERE site=$1 AND type='flash' AND cible LIKE $2`, [site, `%#${produit}`])
  return r.rows[0]?.ts ?? null
}

/** Note le meilleur prix du jour d'un produit (un par jour ; le dernier relevé du jour l'emporte). */
export async function noterPrix(site: string, produit: string, jour: string, prix: number, marchand: string): Promise<void> {
  const pool = getPool()
  if (!pool) return
  await pool.query(
    `INSERT INTO alertes.prix (site, produit, jour, prix, marchand) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (site, produit, jour) DO UPDATE SET prix=EXCLUDED.prix, marchand=EXCLUDED.marchand`,
    [site, produit, jour, prix, marchand],
  )
}

export async function historique(site: string, produit: string): Promise<PrixJour[]> {
  const pool = getPool()
  if (!pool) return []
  const r = await pool.query<{ jour: string; prix: number }>(
    `SELECT to_char(jour, 'YYYY-MM-DD') AS jour, prix::float8 AS prix FROM alertes.prix WHERE site=$1 AND produit=$2 AND jour >= current_date - 40 ORDER BY jour`,
    [site, produit],
  )
  return r.rows
}

/** Ménage : demandes jamais confirmées effacées après 7 jours (adresse comprise). */
export async function menage(): Promise<number> {
  const pool = getPool()
  if (!pool) return 0
  const r = await pool.query(`DELETE FROM alertes.abonnements WHERE confirme_le IS NULL AND cree_le < now() - interval '7 days'`)
  return r.rowCount ?? 0
}

/** Chiffres du tableau de bord : demandes et confirmations par outil, e-mails partis par type, sur `jours` jours. */
export async function chiffres(site: string, jours: number) {
  const pool = getPool()
  if (!pool || !(await basePrete(pool))) return null
  const [ins, env, clics] = await Promise.all([
    pool.query<{ outil: string; demandes: number; confirmees: number; arretees: number }>(
      `SELECT outil, count(*)::int AS demandes, count(confirme_le)::int AS confirmees, count(desinscrit_le)::int AS arretees FROM alertes.abonnements WHERE site=$1 AND cree_le >= now() - make_interval(days => $2) GROUP BY outil ORDER BY demandes DESC`,
      [site, jours],
    ),
    pool.query<{ type: string; n: number }>(`SELECT type, count(*)::int AS n FROM alertes.envois WHERE site=$1 AND ts >= now() - make_interval(days => $2) GROUP BY type`, [site, jours]),
    // Clics vers /go/ depuis un e-mail (route /go/, utm_medium=email). La table des gestes est propre à la base du site.
    pool
      .query<{ source: string; n: number }>(`SELECT props->>'source' AS source, count(*)::int AS n FROM analytics.events WHERE name='email_click' AND ts >= now() - make_interval(days => $1) GROUP BY 1`, [jours])
      .catch(() => ({ rows: [] as { source: string; n: number }[] })),
  ])
  // Inscriptions par page (CRO, 08/12/2026) : demandes et confirmations rapportées aux vues humaines de la page.
  const parPage = await pool
    .query<{ page: string; demandes: number; confirmees: number; vues: number }>(
      `WITH a AS (SELECT page, count(*)::int AS demandes, count(confirme_le)::int AS confirmees FROM alertes.abonnements WHERE site=$1 AND cree_le >= now() - make_interval(days => $2) GROUP BY 1),
            v AS (SELECT path AS page, count(*)::int AS vues FROM analytics.hits WHERE ${HUMAN_VIEW} AND ts >= now() - make_interval(days => $2) AND path IN (SELECT page FROM a) GROUP BY 1)
       SELECT a.page, a.demandes, a.confirmees, coalesce(v.vues, 0)::int AS vues FROM a LEFT JOIN v USING (page) ORDER BY a.demandes DESC, a.page LIMIT 20`,
      [site, jours],
    )
    .then((r) => r.rows)
    .catch(() => [] as { page: string; demandes: number; confirmees: number; vues: number }[])
  return { parPage, inscriptions: ins.rows, envois: Object.fromEntries(env.rows.map((e) => [e.type, e.n])) as Record<string, number>, clics: Object.fromEntries(clics.rows.map((c) => [c.source, c.n])) as Record<string, number> }
}
