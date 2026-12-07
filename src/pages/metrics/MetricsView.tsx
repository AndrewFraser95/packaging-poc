/* The Metrics layout, shared by the live page and the library template. */
import { BarList } from '../../components/BarList/BarList'
import { Card } from '../../components/Card/Card'
import { Chart } from '../../components/Chart/Chart'
import { StatTile } from '../../components/StatTile/StatTile'
import { money } from '../../data/format'
import { conversion, history, revenue } from '../../data/history'
import { conversionRate, summarise } from '../../data/metrics'
import type { Order } from '../../data/orders'

export function MetricsView({ orders }: { orders: Order[] }) {
  const now = summarise(orders)
  const [previous, latest] = history.slice(-2)
  const change = Math.round(((latest.revenue - previous.revenue) / previous.revenue) * 100)
  const charts = { gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }

  return (
    <div className="stack">
      <section>
        <h2>Right now</h2>
        <p className="muted">Worked out from Orders.</p>
        <div className="stack">
          <div className="grid">
            <StatTile label="Open orders" value={String(now.open)} />
            <StatTile label="Overdue" value={String(now.overdue)} />
            <StatTile label="Accepted, not yet delivered" value={money(now.orderBook)} />
            <StatTile label="Quotes awaiting an answer" value={money(now.quotedValue)} />
          </div>
          <div className="grid" style={charts}>
            <Card title="Orders by status"><BarList items={now.byStatus} /></Card>
            <Card title="Top customers by accepted value"><BarList items={now.topCustomers} format={money} /></Card>
          </div>
        </div>
      </section>
      <section>
        <h2>Last six months</h2>
        <p className="muted">Sample history, not linked to Orders.</p>
        <div className="stack">
          <div className="grid">
            <StatTile label={`Revenue, ${latest.month}`} value={money(latest.revenue)} delta={`${Math.abs(change)}% on ${previous.month}`} trend={change < 0 ? 'down' : 'up'} />
            <StatTile label="Quote conversion, six months" value={`${conversionRate(history)}%`} />
          </div>
          <div className="grid" style={charts}>
            <Card><Chart title="Revenue by month" data={revenue} format={money} /></Card>
            <Card><Chart title="Quote conversion by month" data={conversion} type="line" format={(v) => `${v}%`} /></Card>
          </div>
        </div>
      </section>
    </div>
  )
}
