export default function Sidebar({ role, page, setPage, onSwitchRole }) {
  const farmerNav = [
    { id: 'dashboard', icon: '🏡', label: 'Dashboard' },
    { id: 'market',    icon: '📈', label: 'Market Prices' },
    { id: 'listings',  icon: '📦', label: 'My Listings' },
    { id: 'orders',    icon: '📋', label: 'Orders' },
  ]
  const buyerNav = [
    { id: 'dashboard', icon: '🏡', label: 'Dashboard' },
    { id: 'market',    icon: '📈', label: 'Market Prices' },
    { id: 'listings',  icon: '🛒', label: 'Browse Products' },
    { id: 'orders',    icon: '📋', label: 'My Orders' },
  ]
  const nav = role === 'farmer' ? farmerNav : buyerNav

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">🌿</div>
        <div>
          <h1>FarmMarket</h1>
          <span>Direct Farm Sales</span>
        </div>
      </div>

      {nav.map(n => (
        <button key={n.id} className={`nav-btn ${page === n.id ? 'active' : ''}`} onClick={() => setPage(n.id)}>
          <span className="ni">{n.icon}</span>{n.label}
        </button>
      ))}

      <div className="role-pill">
        <div className="role-pill-inner" onClick={onSwitchRole} title="Switch role">
          <div className="role-avatar">{role === 'farmer' ? '👨‍🌾' : '🛒'}</div>
          <div>
            <div className="role-name">{role === 'farmer' ? 'John Farmer' : 'Alex Buyer'}</div>
            <div className="role-type">{role === 'farmer' ? 'Farmer' : 'Buyer'}</div>
          </div>
          <span className="switch-txt">switch</span>
        </div>
      </div>
    </aside>
  )
}
