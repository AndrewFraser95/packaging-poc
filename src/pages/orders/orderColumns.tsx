import { Link } from 'react-router-dom'
import { StatusBadge } from '../../components/StatusBadge/StatusBadge'
import type { Column } from '../../components/Table/Table'
import { money, shortDate } from '../../data/format'
import { statusOf, type Order } from '../../data/orders'

export const orderColumns: Column<Order>[] = [
  { header: 'Order', cell: (o) => <Link to={`/orders/${o.id}`}>{o.id}</Link> },
  { header: 'Customer', cell: (o) => o.customer },
  { header: 'Product', cell: (o) => o.product },
  { header: 'Qty', cell: (o) => o.quantity.toLocaleString('en-GB'), align: 'right' },
  { header: 'Total', cell: (o) => money(o.total), align: 'right' },
  { header: 'Due', cell: (o) => shortDate(o.due) },
  { header: 'Status', cell: (o) => <StatusBadge status={statusOf(o)} /> },
]
