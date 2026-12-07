/* Figures worked out from the current orders. */
import { statuses } from '../components/StatusBadge/StatusBadge'
import { statusOf, today, type Order } from './orders'

const sum = (orders: Order[]) => Math.round(orders.reduce((total, o) => total + o.total, 0) * 100) / 100

export function summarise(orders: Order[], on = today()) {
  const quoted = orders.filter((o) => o.stage === 'Quoted')
  const won = orders.filter((o) => o.stage !== 'Quoted')

  const byCustomer = new Map<string, Order[]>()
  for (const order of won) byCustomer.set(order.customer, [...(byCustomer.get(order.customer) ?? []), order])

  return {
    open: orders.filter((o) => o.stage !== 'Delivered').length,
    overdue: orders.filter((o) => statusOf(o, on) === 'Overdue').length,
    quotedValue: sum(quoted),
    /** Accepted but not yet delivered. */
    orderBook: sum(won.filter((o) => o.stage !== 'Delivered')),
    byStatus: statuses.map((status) => ({ label: status, value: orders.filter((o) => statusOf(o, on) === status).length })),
    topCustomers: [...byCustomer]
      .map(([label, list]) => ({ label, value: sum(list) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5),
  }
}

/** Share of quotes won across several months, weighted by how many were sent. */
export function conversionRate(months: { sent: number; won: number }[]) {
  const sent = months.reduce((n, m) => n + m.sent, 0)
  return sent ? Math.round((months.reduce((n, m) => n + m.won, 0) / sent) * 100) : 0
}
