import { BoxLoader } from '../../components/BoxLoader/BoxLoader'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { useOrders } from '../../data/useOrders'
import { MetricsView } from './MetricsView'

export function MetricsPage() {
  const { orders } = useOrders()
  return (
    <>
      <PageHeader title="Metrics" />
      {orders ? <MetricsView orders={orders} /> : <div style={{ textAlign: 'center' }}><BoxLoader label="Loading metrics" /></div>}
    </>
  )
}
