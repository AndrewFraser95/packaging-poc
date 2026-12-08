import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout/AppLayout'
import { LibraryPage } from './library/LibraryPage'
import { AccountPage } from './pages/account/AccountPage'
import { MetricsPage } from './pages/metrics/MetricsPage'
import { OrderDetailPage } from './pages/orders/OrderDetailPage'
import { OrdersPage } from './pages/orders/OrdersPage'
import { QuotePage } from './pages/quote/QuotePage'

const nav = [
  { items: [{ label: 'Account view', to: '/account' }, { label: 'Orders', to: '/orders' }, { label: 'New quote', to: '/quotes/new' }, { label: 'Metrics', to: '/metrics' }] },
  { title: 'Design', items: [{ label: 'Component library', to: '/library/colours' }] },
]

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout nav={nav}><Outlet /></AppLayout>}>
        <Route path="/account" element={<AccountPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/orders/:id" element={<OrderDetailPage />} />
        <Route path="/quotes/new" element={<QuotePage />} />
        <Route path="/metrics" element={<MetricsPage />} />
      </Route>
      <Route path="/library/:slug?" element={<LibraryPage />} />
      <Route path="*" element={<Navigate to="/orders" replace />} />
    </Routes>
  )
}
