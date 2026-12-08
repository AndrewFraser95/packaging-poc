import { useState } from 'react'
import { AppSidebar } from '../../components/AppSidebar/AppSidebar'
import { BarList } from '../../components/BarList/BarList'
import { BoxLoader } from '../../components/BoxLoader/BoxLoader'
import { Button } from '../../components/Button/Button'
import { Card } from '../../components/Card/Card'
import { Chart } from '../../components/Chart/Chart'
import { Drawer } from '../../components/Drawer/Drawer'
import { ScoreRing } from '../../components/ScoreRing/ScoreRing'
import { EmptyState } from '../../components/EmptyState/EmptyState'
import { Input, Select } from '../../components/Field/Field'
import { Modal } from '../../components/Modal/Modal'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { StatTile } from '../../components/StatTile/StatTile'
import { StatusBadge, statuses } from '../../components/StatusBadge/StatusBadge'
import { Table } from '../../components/Table/Table'
import { Tabs } from '../../components/Tabs/Tabs'
import { money } from '../../data/format'
import { seedOrders } from '../../data/orders'
import { orderColumns } from '../../pages/orders/orderColumns'
import { quotes, revenue } from '../../data/history'

export function Buttons() {
  const variants = ['primary', 'secondary', 'success', 'danger'] as const
  return (
    <div className="stack">
      {(['md', 'sm'] as const).map((size) => (
        <Card key={size} title={size === 'md' ? 'Default' : 'Small'}>
          <div className="row">
            {variants.map((v) => <Button key={v} variant={v} size={size}>{v}</Button>)}
            <Button size={size} disabled>disabled</Button>
          </div>
        </Card>
      ))}
    </div>
  )
}

export function Fields() {
  return (
    <Card>
      <div className="grid">
        <Input label="Customer name" placeholder="e.g. Example Bakery" />
        <Input label="Quantity" type="number" defaultValue={0} error="Enter at least 100" />
        <Select label="Material" options={['Single-wall', 'Double-wall', 'Folding carton board']} />
      </div>
    </Card>
  )
}

export function Cards() {
  return (
    <div className="grid">
      <Card title="Plain card">Content sits here.</Card>
      <Card title="With action" actions={<Button size="sm" variant="secondary">Edit</Button>}>Header actions align right.</Card>
    </div>
  )
}

export function StatTiles() {
  return (
    <div className="grid">
      <StatTile label="Revenue, November" value={money(49600)} delta="5% on October" trend="down" />
      <StatTile label="Open orders" value="37" delta="4 this week" />
      <StatTile label="Overdue" value="2" delta="1 this week" good={false} />
    </div>
  )
}

export function Badges() {
  return <Card><div className="row">{statuses.map((s) => <StatusBadge key={s} status={s} />)}</div></Card>
}

export function Tables() {
  return <Card><Table columns={orderColumns} rows={seedOrders.slice(0, 5)} rowKey={(o) => o.id} /></Card>
}

export function TabsDemo() {
  const [tab, setTab] = useState('All')
  return (
    <Card>
      <Tabs tabs={['All', 'Open', 'Completed']} active={tab} onChange={setTab} />
      <p>Showing: {tab}</p>
    </Card>
  )
}

export function Modals() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <Card>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal open={open} title="Cancel order?" onClose={close} actions={<>
        <Button variant="secondary" onClick={close}>Keep order</Button>
        <Button variant="danger" onClick={close}>Cancel order</Button>
      </>}>
        <p>ORD-1042 for Example Bakery will be marked as cancelled.</p>
      </Modal>
    </Card>
  )
}

export function PageHeaders() {
  return <Card><PageHeader title="Orders" subtitle="37 open orders" actions={<Button>New quote</Button>} /></Card>
}

export function Sidebars() {
  return (
    <div style={{ height: 320, width: 230 }}>
      <AppSidebar groups={[{ items: [
        { label: 'Orders', to: '/library/page-orders' },
        { label: 'Quote builder', to: '/library/page-quote' },
        { label: 'Metrics', to: '/library/page-metrics' },
      ] }]} />
    </div>
  )
}

export function EmptyStates() {
  return <EmptyState title="No orders yet" message="Orders appear here once a quote is accepted." action={<Button>New quote</Button>} />
}

export function Charts() {
  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
      <Card><Chart title="Revenue by month" data={revenue} format={money} /></Card>
      <Card><Chart title="Quotes sent by month" data={quotes} type="line" /></Card>
    </div>
  )
}

export function Loaders() {
  return (
    <div className="stack">
      <Card title="Animated"><div className="row"><BoxLoader size={240} /><BoxLoader size={120} /><BoxLoader size={64} /></div></Card>
      <Card title="Stages">
        <div className="row">
          {([['Flat', 0], ['Folding', 0.34], ['Closed', 0.64]] as const).map(([name, at]) => (
            <figure key={name} style={{ margin: 0, textAlign: 'center' }}>
              <BoxLoader size={180} frozenAt={at} label={name} />
              <figcaption className="muted">{name}</figcaption>
            </figure>
          ))}
        </div>
      </Card>
    </div>
  )
}

export function BarLists() {
  return (
    <Card title="Top customers">
      <BarList format={money} items={[{ label: 'Placeholder Foods', value: 4980 }, { label: 'Example Bakery', value: 3515 }, { label: 'Mock Brewery', value: 3450 }]} />
    </Card>
  )
}

export function Drawers() {
  const [open, setOpen] = useState(false)
  return (
    <Card>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer open={open} title="Original visit note" onClose={() => setOpen(false)}><p>Source text sits here.</p></Drawer>
    </Card>
  )
}

export function ScoreRings() {
  const [value, setValue] = useState(68)
  return (
    <Card>
      <div className="row">
        <ScoreRing value={value} label="Relationship" />
        <Button variant="secondary" onClick={() => setValue(value >= 90 ? 40 : value + 11)}>Change score</Button>
      </div>
    </Card>
  )
}
