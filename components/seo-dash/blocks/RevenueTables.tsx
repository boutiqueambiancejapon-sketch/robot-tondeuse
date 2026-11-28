import { per100, type RevenueData } from '@/lib/seo-dash/server/revenue'
import { SITE, valueKnown } from '@/lib/seo-dash/config'
import { eur, n0, n1 } from '@/lib/seo-dash/format'
import { PageLink } from '../ui/Cells'
import { Card, Empty } from '../ui/Card'
import { BarList } from '../ui/BarList'

// SEO dashboard, Revenus: clicks per group (QRT: the merchant, Amazon direct, Cdiscount and Fnac through Awin), then per page
// (visits → clicks → customers → euros; "€ ?" while the value of a click is unknown).

export function ByPartner({ brands, csv }: { brands: RevenueData['brands']; csv: string }) {
  return (
    <Card title={SITE.partner.groupPlural} desc={`Clics ${SITE.partner.names.join(', ')}${valueKnown() ? '' : ' · valeur d’un clic inconnue : € ?'}`} csv={csv}>
      <BarList items={brands.map((b) => ({ key: b.brand, label: b.brand, value: b.clicks, text: `${n0(b.clicks)} · ${b.revenue === null ? '?' : eur(b.revenue)}` }))} />
    </Card>
  )
}

export function ByPage({ pages, pageSales, query, csv }: { pages: RevenueData['pages']; pageSales: boolean; query: string; csv: string }) {
  return (
    <Card
      title="Revenu pour 100 visites, page par page"
      desc={`Triée par visites (pages vues par des personnes). « /100 » : pour 100 visites. Clics : liens /go/ vers les marchands. Revenu : ventes réelles rattachées à la page${pageSales ? '' : ' ; aucune vente ne remonte encore avec sa page, d’où « — »'}`}
      csv={csv}
    >
      {pages.length ? (
        <div className="sd-tw">
          <table>
            <thead>
              <tr>
                <th>Page</th>
                <th className="num">Visites</th>
                <th className="num">Clics</th>
                <th className="num" title="Clics /go/ pour 100 visites">Clics /100</th>
                <th className="num" title="Revenu réel pour 100 visites">€ /100</th>
                <th className="sd-hide-m">Marchands</th>
              </tr>
            </thead>
            <tbody>
              {pages.slice(0, 25).map((p) => {
                const c100 = per100(p.clicks, p.visits)
                const r100 = p.sold === null ? null : per100(p.sold, p.visits)
                return (
                  <tr key={p.page}>
                    <td className="u">
                      <PageLink path={p.page} query={query} />
                    </td>
                    <td className="num">{n0(p.visits)}</td>
                    <td className="num">{n0(p.clicks)}</td>
                    <td className="num">{c100 === null ? '—' : n1(c100)}</td>
                    <td className="num">{r100 === null ? '—' : eur(r100)}</td>
                    <td className="sd-hide-m">
                      <span className="sd-tags">
                        {p.brands.slice(0, 3).map((b) => (
                          <span key={b.brand} className="sd-tag">{`${b.brand} ${b.n}`}</span>
                        ))}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty>Aucune visite sur la période.</Empty>
      )}
    </Card>
  )
}
