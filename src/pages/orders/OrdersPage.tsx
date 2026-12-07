import { useNavigate, useSearchParams } from 'react-router-dom'
import { BoxLoader } from '../../components/BoxLoader/BoxLoader'
import { Button } from '../../components/Button/Button'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { filterOrders, views } from '../../data/orders'
import { useOrders } from '../../data/useOrders'
import { OrdersView } from './OrdersView'

export function OrdersPage() {
  const { orders } = useOrders()
  const navigate = useNavigate()
  // Tab and search live in the URL, so coming back from an order keeps them.
  const [params, setParams] = useSearchParams()
  const view = views.find((v) => v === params.get('view')) ?? 'All'
  const search = params.get('q') ?? ''

  return (
    <>
      <PageHeader title="Orders" subtitle={orders ? `${filterOrders(orders, 'Open', '').length} open orders` : undefined} actions={<Button onClick={() => navigate('/quotes/new')}>New quote</Button>} />
      {orders ? (
        <OrdersView
          orders={orders}
          view={view}
          search={search}
          onChange={(nextView, q) => setParams({ ...(nextView !== 'All' && { view: nextView }), ...(q && { q }) }, { replace: true })}
        />
      ) : (
        <div style={{ textAlign: 'center' }}><BoxLoader label="Loading orders" /></div>
      )}
    </>
  )
}
