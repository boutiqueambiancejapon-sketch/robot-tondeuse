'use client'
/**
 * Salon de l'accueil (préversion V2) : le curseur règle la distance canapé-mur et l'image projetée grandit sur le mur.
 * Calcul public : modèle de salon au rapport 1,2:1, image 16/9. Sans JavaScript : le résultat à 3 m, servi par le serveur.
 */
import Image from 'next/image'
import { useState } from 'react'
import { insecables } from '@/lib/gc/insecables'

const fr = (v: number, d = 1) => v.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d })
const diag = (w: number) => w / 0.8716 / 0.0254

export function Salon({ titre, texte, liste, courte }: { titre: string; texte: string; liste: string; courte: string }) {
  const [d, setD] = useState(3)
  const w = d / 1.2
  const wpx = Math.min(280, w * 80)
  const hpx = (wpx * 9) / 16
  const x = 200 - wpx / 2
  const y = 104 - hpx / 2
  return (
    <section className="salon">
      <div className="wrap">
        <div>
          <h1>{insecables(titre)}</h1>
          <p className="chapo">{texte}</p>
          <div className="reglage">
            <label htmlFor="recul">
              Recul jusqu’au mur <output htmlFor="recul">{fr(d)} m</output>
            </label>
            <input id="recul" type="range" min="0.5" max="5" step="0.1" value={d} onChange={(e) => setD(Number(e.target.value))} />
            <p className="verdict" aria-live="polite">
              À {fr(d)} m du mur, un modèle de salon (rapport 1,2:1) donne une image d’environ <strong>{Math.round(diag(w))} pouces</strong>, {fr(w, 2)} m de large.{' '}
              {d < 2 ? 'Si le canapé est collé au mur, regardez plutôt les ultra courte focale, posés à 20-40 cm du mur.' : ''}
            </p>
            <a className="btn btn-achat" href={d < 2 ? courte : liste}>
              Voir les modèles
            </a>
          </div>
        </div>
        <div className="scene">
          {/* Photo du salon (Gemini, 05/12/2026, demande du propriétaire) ; l'image projetée reste dessinée par-dessus et suit le curseur. */}
          <Image src="/images/videoprojecteur/salon.webp" alt="" width={1264} height={848} priority sizes="(min-width: 900px) 50vw, 100vw" />
          <svg viewBox="0 0 400 268" role="img" aria-label="Un salon le soir : l’image projetée sur le mur grandit avec le recul">
            <defs>
              <linearGradient id="film-ciel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" style={{ stopColor: 'var(--c-nuit-2)' }} />
                <stop offset=".55" style={{ stopColor: 'var(--c-tomate)' }} />
                <stop offset="1" style={{ stopColor: 'var(--c-mais)' }} />
              </linearGradient>
              <filter id="film-halo" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" />
              </filter>
            </defs>
            <polygon points={`197,180 ${x},${y + hpx} ${x},${y} ${x + wpx},${y} ${x + wpx},${y + hpx} 206,180`} style={{ fill: 'var(--c-mais)', opacity: 0.1 }} />
            <rect x={x} y={y} width={wpx} height={hpx} style={{ fill: 'var(--c-mais)', opacity: 0.35 }} filter="url(#film-halo)" />
            <svg x={x} y={y} width={wpx} height={hpx} viewBox="0 0 160 90" preserveAspectRatio="none" style={{ overflow: 'hidden' }}>
              <rect width="160" height="90" fill="url(#film-ciel)" />
              <circle cx="112" cy="52" r="13" style={{ fill: 'var(--c-mais)', opacity: 0.9 }} />
              <path d="M0 64q30-16 60-6t58-8 42 4v26H0z" style={{ fill: 'var(--c-nuit-2)' }} />
              <path d="M0 76q40-10 80 0t80-4v18H0z" style={{ fill: 'var(--c-nuit)' }} />
            </svg>
          </svg>
        </div>
      </div>
    </section>
  )
}
