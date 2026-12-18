/**
 * Quel Robot Tondeuse, premier site du moteur. Ses fiches restent les avis MDX (app/(site)/[article]) :
 * `fiches: null`, le gabarit commun ne sert aucune adresse nouvelle sur ce site.
 * Gabarit C EN LIGNE depuis l'accord du propriétaire (18/12/2026, tasks/gabarit-c-qrt.md) ; NEXT_PUBLIC_QRT_GC=0 reconstruit l'ancien gabarit.
 * Le site reçoit ses fiches au format commun (fiches-c.ts) et son gabarit C (gabarit-c.ts).
 */
import type { SiteNiche } from '../types'
import { email } from './email'
import { partenaires } from './partenaires'
import { site } from './site'
import { accessoires } from './accessoires'
import { fichesQrt } from './fiches-c'
import { gabaritCQrt } from './gabarit-c'

// Gabarit C en ligne depuis l'accord du propriétaire (18/12/2026) ; NEXT_PUBLIC_QRT_GC=0 reconstruit l'ancien gabarit.
export const QRT_GC = process.env.NEXT_PUBLIC_QRT_GC !== '0'

const base: SiteNiche = { id: 'robot-tondeuse', site, indexable: true, partenaires, fiches: null, email, accessoires }

// `fiches` reste null même en préversion : les routes communes (classement, duel, collection /<categorie>/…) ne créent
// aucune adresse ; seul le gabarit C lit les fiches, par fichesC.
export const robotTondeuse: SiteNiche = QRT_GC ? { ...base, gabaritC: gabaritCQrt, fichesC: fichesQrt } : base
