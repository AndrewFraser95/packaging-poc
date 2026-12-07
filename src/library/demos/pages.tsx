/* Page compositions with mock data. The real pages reuse these layouts. */
import { useState } from 'react'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { seedOrders, type View } from '../../data/orders'
import { MetricsView } from '../../pages/metrics/MetricsView'
import { OrdersView } from '../../pages/orders/OrdersView'
import { QuoteBuilder } from '../../pages/quote/QuoteBuilder'

export function OrdersPage() {
  const [{ view, search }, setFilter] = useState<{ view: View; search: string }>({ view: 'All', search: '' })
  return (
    <>
      <PageHeader title="Orders" subtitle="Template: the layout used by the live Orders page" />
      <OrdersView orders={seedOrders} view={view} search={search} onChange={(view, search) => setFilter({ view, search })} />
    </>
  )
}

export function QuotePage() {
  return (
    <>
      <PageHeader title="New customer quote" subtitle="Template: the live layout, with saving switched off" />
      <QuoteBuilder />
    </>
  )
}

export function MetricsPage() {
  return (
    <>
      <PageHeader title="Metrics" subtitle="Template: the live layout, using the sample orders" />
      <MetricsView orders={seedOrders} />
    </>
  )
}
