import { useState } from 'react'
import { INIT_LISTINGS, INIT_ORDERS } from './data/data'
import RoleScreen from './pages/RoleScreen'
import DashboardPage from './pages/DashboardPage'
import MarketPage from './pages/MarketPage'
import ListingsPage from './pages/ListingsPage'
import OrdersPage from './pages/OrdersPage'
import Sidebar from './components/Sidebar'
import Toast from './components/Toast'

export default function App() {
  const [role, setRole] = useState(null)
  const [page, setPage] = useState('dashboard')
  const [listings, setListings] = useState(INIT_LISTINGS)
  const [orders, setOrders] = useState(INIT_ORDERS)
  const [toast, setToast] = useState({ msg: '', show: false })

  const showToast = (msg) => {
    setToast({ msg, show: true })
    setTimeout(() => setToast(t => ({ ...t, show: false })), 3000)
  }

  if (!role) return <RoleScreen onSelect={r => { setRole(r); setPage('dashboard') }} />

  return (
    <div className="app">
      <Sidebar role={role} page={page} setPage={setPage} onSwitchRole={() => setRole(null)} />
      <div className="main">
        {page === 'dashboard' && <DashboardPage role={role} listings={listings} orders={orders} />}
        {page === 'market'    && <MarketPage />}
        {page === 'listings'  && <ListingsPage role={role} listings={listings} setListings={setListings} showToast={showToast} />}
        {page === 'orders'    && <OrdersPage role={role} orders={orders} setOrders={setOrders} showToast={showToast} />}
      </div>
      <Toast msg={toast.msg} show={toast.show} />
    </div>
  )
}
