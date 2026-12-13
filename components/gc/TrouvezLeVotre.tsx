'use client'
/**
 * Bloc « Trouvez le vôtre » de l'accueil (11/12/2026), à la place de « Choisir par critère » : onglets (défilants sur
 * iPhone), 4 à 6 cartes colorées par onglet (icône ou photo, libellé, nombre de modèles), puis « Tout voir ». Tous les
 * panneaux sont dans le HTML (liens lus par Google) ; seul l'onglet choisi s'affiche.
 */
import Image from 'next/image'
import { useState, type KeyboardEvent } from 'react'
import { Armchair, Backpack, Baby, BedDouble, BedSingle, Cloud, Coins, Feather, Gem, Layers, Leaf, Moon, Monitor, MonitorPlay, Mountain, PanelBottom, PiggyBank, Projector, Ruler, Scale, Smile, Sofa, Tent, Tv, User, Wallet, type LucideIcon } from 'lucide-react'
import type { OngletTrouvez } from '@/lib/gc/trouvez'
import { fx } from '@/lib/i18n/langue'

const ICONES: Record<string, LucideIcon> = { Armchair, Backpack, Baby, BedDouble, BedSingle, Cloud, Coins, Feather, Gem, Layers, Leaf, Moon, Monitor, MonitorPlay, Mountain, PanelBottom, PiggyBank, Projector, Ruler, Scale, Smile, Sofa, Tent, Tv, User, Wallet }
const PAR_DEFAUT = ['PiggyBank', 'Wallet', 'Coins', 'Gem', 'Gem', 'Gem']

export function TrouvezLeVotre({ titre, onglets }: { titre: string; onglets: OngletTrouvez[] }) {
  const [actif, setActif] = useState(0)
  const aller = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const j = e.key === 'ArrowRight' ? (i + 1) % onglets.length : e.key === 'ArrowLeft' ? (i + onglets.length - 1) % onglets.length : -1
    if (j < 0) return
    e.preventDefault()
    setActif(j)
    document.getElementById(`tlv-onglet-${onglets[j].id}`)?.focus()
  }
  return (
    <section className="bande trouvez" aria-labelledby="tlv-titre">
      <div className="wrap">
        <h2 id="tlv-titre">{titre}</h2>
        <div className="tlv-onglets" role="tablist" aria-label={fx('Choisir par', 'Kiezen op')}>
          {onglets.map((o, i) => (
            <button key={o.id} id={`tlv-onglet-${o.id}`} type="button" role="tab" aria-selected={i === actif} aria-controls={`tlv-${o.id}`} tabIndex={i === actif ? 0 : -1} onClick={() => setActif(i)} onKeyDown={(e) => aller(e, i)}>
              {o.titre}
            </button>
          ))}
        </div>
        {onglets.map((o, i) => (
          <div key={o.id} id={`tlv-${o.id}`} role="tabpanel" aria-labelledby={`tlv-onglet-${o.id}`} hidden={i !== actif} className={`tlv-panneau tlv-teinte-${i % 3}`}>
            <ul className="tlv-cartes" role="list">
              {o.cartes.map((c, k) => {
                const Icone = ICONES[c.icone ?? PAR_DEFAUT[k]] ?? Wallet
                return (
                  <li key={c.href}>
                    <a href={c.href} className="tlv-carte">
                      <span className={c.photo ? 'tlv-visuel tlv-photo' : 'tlv-visuel'} aria-hidden="true">
                        {c.photo ? <Image src={c.photo} alt="" width={64} height={48} loading="lazy" unoptimized /> : <Icone size={22} strokeWidth={2} />}
                      </span>
                      <span className="tlv-label">{c.label}</span>
                      <span className="tlv-n">
                        {c.n}{'\u00a0'}{fx(`modèle${c.n > 1 ? 's' : ''}`, `model${c.n > 1 ? 'len' : ''}`)}
                        {c.detail ? <span className="tlv-detail">{c.detail}</span> : null}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
            <a className="tlv-tout" href={o.tout.href}>
              {fx('Tout voir\u00a0: ', 'Alles bekijken: ')}{o.tout.label.charAt(0).toLowerCase() + o.tout.label.slice(1)}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
