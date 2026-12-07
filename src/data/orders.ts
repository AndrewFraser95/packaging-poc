/* Mock orders and the rules for them. All companies and people are made up. */
import type { Status } from '../components/StatusBadge/StatusBadge'

export const stages = ['Quoted', 'In production', 'Shipped', 'Delivered'] as const
export type Stage = (typeof stages)[number]

export type Order = {
  id: string
  customer: string
  contact: string
  email: string
  product: string
  size: string
  material: string
  print: string
  quantity: number
  total: number
  /** ISO date, yyyy-mm-dd */
  due: string
  stage: Stage
}

export const views = ['All', 'Open', 'Overdue', 'Completed'] as const
export type View = (typeof views)[number]

export const today = () => {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/** Overdue is worked out from the date, never stored: unshipped work past its due date. */
export function statusOf(order: Order, on = today()): Status {
  return order.stage === 'In production' && order.due < on ? 'Overdue' : order.stage
}

export function filterOrders(orders: Order[], view: View, search: string, on = today()) {
  const term = search.trim().toLowerCase()
  return orders.filter((order) => {
    const inView =
      view === 'All' ||
      (view === 'Open' && order.stage !== 'Delivered') ||
      (view === 'Overdue' && statusOf(order, on) === 'Overdue') ||
      (view === 'Completed' && order.stage === 'Delivered')
    return inView && [order.id, order.customer, order.product].some((v) => v.toLowerCase().includes(term))
  })
}

type Row = [string, string, string, string, string, string, string, number, number, string, Stage]

const rows: Row[] = [
  ['ORD-1042', 'Example Bakery', 'Alex Reed', 'Mailer box', '300 × 220 × 80 mm', 'Single-wall', 'Two colour', 2500, 1875, '2026-12-12', 'In production'],
  ['ORD-1041', 'Sample Candle Co', 'Sam Patel', 'Folding carton', '90 × 90 × 110 mm', 'Folding carton board', 'Full colour', 5000, 2400, '2026-12-10', 'Shipped'],
  ['ORD-1040', 'Demo Outdoors', 'Jo Morgan', 'Shipping box', '600 × 400 × 400 mm', 'Double-wall', 'One colour', 800, 1120, '2026-12-02', 'In production'],
  ['ORD-1039', 'Placeholder Foods', 'Chris Lane', 'Die-cut tray', '400 × 300 × 60 mm', 'Single-wall', 'None', 12000, 4980, '2026-11-28', 'Delivered'],
  ['ORD-1038', 'Test Cosmetics', 'Robin Shaw', 'Rigid gift box', '200 × 200 × 70 mm', 'Folding carton board', 'Full colour', 600, 2310, '2026-12-19', 'Quoted'],
  ['ORD-1037', 'Example Bakery', 'Alex Reed', 'Folding carton', '150 × 150 × 90 mm', 'Folding carton board', 'Two colour', 4000, 1640, '2026-11-20', 'Delivered'],
  ['ORD-1036', 'Mock Brewery', 'Taylor Quinn', 'Shipping box', '330 × 260 × 250 mm', 'Double-wall', 'Two colour', 3000, 3450, '2026-12-04', 'In production'],
  ['ORD-1035', 'Sample Candle Co', 'Sam Patel', 'Mailer box', '250 × 180 × 100 mm', 'Single-wall', 'One colour', 1500, 960, '2026-12-22', 'Quoted'],
]

export const seedOrders: Order[] = rows.map(
  ([id, customer, contact, product, size, material, print, quantity, total, due, stage]) => ({
    id, customer, contact, product, size, material, print, quantity, total, due, stage,
    email: `${contact.split(' ')[0].toLowerCase()}@example.com`,
  }),
)
