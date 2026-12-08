/**
 * Carte « Alertes e-mail » du tableau de bord (mission du 06/12/2026) : par outil, demandes, confirmations, arrêts,
 * e-mails partis et clics vers les marchands, puis inscriptions par page et leur taux, sur 30 jours, pour le site actif. Aucune adresse affichée.
 */
import { Card, Empty } from '@/components/dashboard/Card'
import { n } from '@/lib/dashboard/format'
import { estOutil, LIBELLES_OUTILS } from '@/lib/alertes/regles'
import { chiffres } from '@/lib/server/alertes/base'
import { alertesOuvertes } from '@/lib/server/alertes/envoi'
import { siteActif } from '@/niches'

export async function AlertesCard() {
  const c = await chiffres(siteActif.id, 30).catch(() => null)
  const envoisDe = (outil: string) => (outil === 'alerte-prix' ? (c?.envois.alerte ?? 0) : outil === 'offres-flash' ? (c?.envois['flash-email'] ?? 0) : (c?.envois[outil] ?? 0))
  return (
    <Card title="Alertes e-mail, 30 jours" note={alertesOuvertes() ? 'formulaires en ligne' : 'formulaires masqués : envoi pas encore ouvert'}>
      {!c || c.inscriptions.length === 0 ? (
        <Empty>Aucune demande d’alerte sur 30 jours. Confirmations envoyées : {n(c?.envois.confirmation ?? 0)}.</Empty>
      ) : (
        <div className="tbl-w">
          <table className="tbl">
            <thead>
              <tr>
                <th>Outil</th>
                <th className="n">Demandes</th>
                <th className="n">Confirmées</th>
                <th className="n">Arrêtées</th>
                <th className="n">E-mails</th>
                <th className="n">Clics</th>
              </tr>
            </thead>
            <tbody>
              {c.inscriptions.map((r) => (
                <tr key={r.outil}>
                  <td>{estOutil(r.outil) ? LIBELLES_OUTILS[r.outil] : r.outil}</td>
                  <td className="n">{n(r.demandes)}</td>
                  <td className="n">{n(r.confirmees)}</td>
                  <td className="n">{n(r.arretees)}</td>
                  <td className="n">{n(envoisDe(r.outil))}</td>
                  <td className="n">{n(c.clics[r.outil] ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {c && c.parPage.length > 0 && (
        <div className="tbl-w">
          <table className="tbl">
            <caption>Inscriptions par page (taux = confirmées ÷ vues de la page)</caption>
            <thead>
              <tr>
                <th>Page</th>
                <th className="n">Vues</th>
                <th className="n">Demandes</th>
                <th className="n">Confirmées</th>
                <th className="n">Taux</th>
              </tr>
            </thead>
            <tbody>
              {c.parPage.map((r) => (
                <tr key={r.page}>
                  <td>{r.page}</td>
                  <td className="n">{n(r.vues)}</td>
                  <td className="n">{n(r.demandes)}</td>
                  <td className="n">{n(r.confirmees)}</td>
                  <td className="n">{r.vues ? `${((100 * r.confirmees) / r.vues).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %` : '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}
