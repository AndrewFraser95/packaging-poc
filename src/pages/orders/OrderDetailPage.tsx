import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { BoxLoader } from '../../components/BoxLoader/BoxLoader'
import { Button } from '../../components/Button/Button'
import { Card } from '../../components/Card/Card'
import { EmptyState } from '../../components/EmptyState/EmptyState'
import { Modal } from '../../components/Modal/Modal'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { StatusBadge } from '../../components/StatusBadge/StatusBadge'
import { money, shortDate } from '../../data/format'
import { stages, statusOf, type Stage } from '../../data/orders'
import { useOrders } from '../../data/useOrders'
import styles from './OrderDetailPage.module.css'

function Details({ items }: { items: [string, string][] }) {
  return (
    <dl className={styles.details}>
      {items.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function OrderDetailPage() {
  const { id } = useParams()
  const { orders, setStage } = useOrders()
  const [pending, setPending] = useState<Stage | null>(null)
  const location = useLocation()
  const navigate = useNavigate()

  if (!orders) return <div style={{ textAlign: 'center' }}><BoxLoader label="Loading order" /></div>

  const order = orders.find((o) => o.id === id)
  if (!order) return <EmptyState title="Order not found" message={`There is no order ${id}.`} action={<Link to="/orders">Back to orders</Link>} />

  const index = stages.indexOf(order.stage)
  const previous = stages[index - 1]
  const next = stages[index + 1]
  const close = () => setPending(null)

  return (
    <>
      <p>
        {/* "default" means the page was opened directly, with no list to go back to. */}
        <Button variant="secondary" size="sm" onClick={() => (location.key === 'default' ? navigate('/orders') : navigate(-1))}>← Orders</Button>
      </p>
      <PageHeader title={order.id} subtitle={order.customer} actions={<StatusBadge status={statusOf(order)} />} />
      <div className="stack">
        <Card title="Progress">
          <ol className={styles.steps}>
            {stages.map((stage, i) => (
              <li key={stage} className={i <= index ? styles.done : undefined} aria-current={i === index ? 'step' : undefined}>{stage}</li>
            ))}
          </ol>
          <div className="row">
            {next && <Button onClick={() => setPending(next)}>Mark as {next.toLowerCase()}</Button>}
            {previous && <Button variant="secondary" onClick={() => setPending(previous)}>Move back to {previous.toLowerCase()}</Button>}
          </div>
        </Card>
        <div className="grid">
          <Card title="Box">
            <Details items={[['Style', order.product], ['Size', order.size], ['Material', order.material], ['Print', order.print]]} />
          </Card>
          <Card title="Order">
            <Details items={[['Quantity', order.quantity.toLocaleString('en-GB')], ['Total', money(order.total)], ['Due', shortDate(order.due)]]} />
          </Card>
          <Card title="Contact">
            <Details items={[['Name', order.contact], ['Email', order.email]]} />
          </Card>
        </div>
      </div>
      <Modal open={pending !== null} title="Change order status?" onClose={close} actions={<>
        <Button variant="secondary" onClick={close}>Cancel</Button>
        <Button onClick={() => { if (pending) setStage(order.id, pending); close() }}>Confirm</Button>
      </>}>
        <p>{order.id} will move from {order.stage.toLowerCase()} to {pending?.toLowerCase()}.</p>
      </Modal>
    </>
  )
}
