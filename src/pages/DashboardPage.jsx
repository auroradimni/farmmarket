import { MARKET_PRICES } from '../data/data'

export default function DashboardPage({ role, listings, orders }) {
  const revenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((s, o) => s + parseFloat(o.total.replace(/[^0-9.]/g, '')), 0)

  return (
    <div className="fadeUp">
      <div className="page-header">
        <div>
          <h2>{role === 'farmer' ? '👨‍🌾 Farmer Dashboard' : '🛒 Buyer Dashboard'}</h2>
          <p>Wednesday, March 11, 2026</p>
        </div>
        <div className="weather-chip">☀️ 22°C · Good selling weather</div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="sc-top">
            <div className="sc-icon" style={{ background: 'var(--green-pale)' }}>📦</div>
            <span className="sc-badge badge-up">+2 today</span>
          </div>
          <div className="sc-val">{listings.length}</div>
          <div className="sc-label">{role === 'farmer' ? 'Active Listings' : 'Available Products'}</div>
        </div>
        <div className="stat-card">
          <div className="sc-top">
            <div className="sc-icon" style={{ background: 'var(--yellow-pale)' }}>📋</div>
            <span className="sc-badge badge-neutral">{orders.filter(o => o.status === 'pending').length} pending</span>
          </div>
          <div className="sc-val">{orders.length}</div>
          <div className="sc-label">Total Orders</div>
        </div>
        <div className="stat-card">
          <div className="sc-top">
            <div className="sc-icon" style={{ background: 'var(--green-pale)' }}>💰</div>
            <span className="sc-badge badge-up">↑ 12%</span>
          </div>
          <div className="sc-val">${revenue.toFixed(0)}</div>
          <div className="sc-label">{role === 'farmer' ? 'Total Revenue' : 'Total Spent'}</div>
        </div>
        <div className="stat-card">
          <div className="sc-top">
            <div className="sc-icon" style={{ background: 'var(--sky-pale)' }}>📈</div>
            <span className="sc-badge badge-up">Live</span>
          </div>
          <div className="sc-val">$1.20</div>
          <div className="sc-label">Best Price Today (Tomatoes)</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        <div className="sc">
          <div className="sc-hdr">
            <div>
              <div className="sc-ttl">Top Market Prices</div>
              <div className="sc-sub">Today's best opportunities</div>
            </div>
          </div>
          {MARKET_PRICES.slice(0, 5).map(m => (
            <div key={m.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.7rem 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontSize: '1.3rem' }}>{m.emoji}</span>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '0.88rem' }}>{m.name}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{m.unit}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--ff-display)', fontWeight: '800', color: 'var(--green)' }}>${m.price.toFixed(2)}</div>
                <div style={{ fontSize: '0.72rem', fontWeight: '600', color: m.change >= 0 ? 'var(--green)' : 'var(--red)' }}>
                  {m.change >= 0 ? '▲' : '▼'} ${Math.abs(m.change).toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="sc">
          <div className="sc-hdr">
            <div>
              <div className="sc-ttl">Recent Orders</div>
              <div className="sc-sub">Latest activity</div>
            </div>
          </div>
          {orders.slice(0, 5).map(o => (
            <div key={o.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.7rem 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: '600', fontSize: '0.85rem' }}>{o.product}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{o.buyer} · {o.date}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: '700', color: 'var(--green)', fontSize: '0.88rem' }}>{o.total}</div>
                <span className={`order-status os-${o.status}`} style={{ fontSize: '0.65rem' }}>{o.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
