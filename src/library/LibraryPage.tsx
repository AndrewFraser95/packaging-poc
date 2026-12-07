import { Navigate, useParams } from 'react-router-dom'
import { AppLayout } from '../components/AppLayout/AppLayout'
import { PageHeader } from '../components/PageHeader/PageHeader'
import { entries, groups } from './registry'

const nav = [
  { items: [{ label: '← Back to app', to: '/orders' }] },
  ...groups.map((group) => ({
    title: group,
    items: entries.filter((e) => e.group === group).map((e) => ({ label: e.name, to: `/library/${e.slug}` })),
  })),
]

export function LibraryPage() {
  const { slug } = useParams()
  const entry = entries.find((e) => e.slug === slug)
  if (!entry) return <Navigate to="/library/colours" replace />
  const Demo = entry.Demo

  return (
    <AppLayout nav={nav}>
      {entry.group !== 'Page templates' && <PageHeader title={entry.name} subtitle={entry.description} />}
      <Demo key={entry.slug} />
    </AppLayout>
  )
}
