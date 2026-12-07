/* The Orders list layout, shared by the live page and the library template. */
import { Button } from '../../components/Button/Button'
import { Card } from '../../components/Card/Card'
import { EmptyState } from '../../components/EmptyState/EmptyState'
import { Input } from '../../components/Field/Field'
import { Table } from '../../components/Table/Table'
import { Tabs } from '../../components/Tabs/Tabs'
import { filterOrders, views, type Order, type View } from '../../data/orders'
import { orderColumns } from './orderColumns'

type Props = { orders: Order[]; view: View; search: string; onChange: (view: View, search: string) => void }

export function OrdersView({ orders, view, search, onChange }: Props) {
  const rows = filterOrders(orders, view, search)

  return (
    <div className="stack">
      <Tabs tabs={[...views]} active={view} onChange={(tab) => onChange(tab as View, search)} />
      <Card>
        <div style={{ maxWidth: 320, marginBottom: 16 }}>
          <Input label="Search" type="search" placeholder="Order, customer or product" value={search} onChange={(e) => onChange(view, e.target.value)} />
        </div>
        {rows.length ? (
          <Table columns={orderColumns} rows={rows} rowKey={(o) => o.id} />
        ) : (
          <EmptyState title="No matching orders" message="Try a different search or tab." action={<Button variant="secondary" onClick={() => onChange('All', '')}>Show all orders</Button>} />
        )}
      </Card>
    </div>
  )
}
