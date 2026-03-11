import { useState } from 'react'
import { MARKET_PRICES } from '../data/data'

export default function ListingsPage({ role, listings, setListings, showToast }) {
  const [modal, setModal] = useState(false)
  const [order, setOrder] = useState(null)
  const [form, setForm] = useState({ name: '', product: 'tomato', qty: '', price: '', notes: '' })
  const [oForm, setOForm] = useState({ qty: '', contact: '' })

  const marketPrice = (pid) => MARKET_PRICES.find(m => m.id === pid)?.price || 0

  const dealLabel = (price, pid) => {
    const mp = marketPrice(pid)
    if (price <= mp * 0.95) return ['🟢 Great Deal', 'deal-good']
    if (price <= mp * 1.02) return ['🟡 Fair Price', 'deal-fair']
    return ['🔴 Above Market', 'deal-fair']
  }

  const addListing = () => {
    if (!form.name || !form.qty || !form.price) return
    const mp = MARKET_PRICES.find(m => m.id === form.product)
    setListings([...listings, { id: Date.now(), ...form, price: parseFloat(form.price), emoji: mp.emoji, bg: '#f8faf7', farmer: 'Your Farm' }])
    setModal(false)
    setForm({ name: '', product: 'tomato', qty: '', price: '', notes: '' })
    showToast('Listing added successfully!')
  }

  const placeOrder = () => {
    if (!oForm.qty || !oForm.contact) return
    setOrder(null)
    setOForm({ qty: '', contact: '' })
    showToast(`Order placed for ${order.name}!`)
  }

  return (
    <div className="fadeUp">
      <div className="page-header">
        <div>
          <h2>{role === 'farmer' ? 'My Listings' : 'Browse Products'}</h2>
          <p>{role === 'farmer' ? 'Manage your products for sale' : 'Fresh products from local farmers'}</p>
        </div>
        {role === 'farmer' && <button className="btn btn-green" onClick={() => setModal(true)}>+ New Listing</button>}
      </div>

      <div className="listings-grid">
        {listings.map(l => {
          const mp = marketPrice(l.product)
          const [dealTxt, dealCls] = dealLabel(l.price, l.product)
          const savings = ((mp - l.price) / mp * 100).toFixed(0)
          return (
            <div key={l.id} className="listing-card">
              <div className="listing-img" style={{ background: l.bg }}>
                <span>{l.emoji}</span>
                <span className={`listing-deal ${dealCls}`}>{dealTxt}</span>
              </div>
              <div className="listing-body">
                <div className="listing-name">{l.name}</div>
                <div className="listing-farmer">👨‍🌾 {l.farmer}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <div>
                    <div className="listing-price">${l.price.toFixed(2)}</div>
                    <div className="listing-market">Market: ${mp.toFixed(2)} · {parseFloat(savings) > 0 ? `${savings}% below` : 'at market'}</div>
                  </div>
                </div>
                <div className="listing-qty">📦 Available: {l.qty}</div>
                <div className="listing-actions">
                  {role === 'buyer'
                    ? <button className="btn btn-green" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }} onClick={() => setOrder(l)}>🛒 Order Now</button>
                    : <button className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }} onClick={() => { setListings(listings.filter(x => x.id !== l.id)); showToast('Listing removed') }}>Remove</button>
                  }
                  <button className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>Details</button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* ADD LISTING MODAL */}
      <div className={`overlay ${modal ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && setModal(false)}>
        <div className="modal">
          <h3>New Listing</h3>
          <div className="fg-row">
            <div className="fg">
              <label>Product Name</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Fresh Tomatoes" />
            </div>
            <div className="fg">
              <label>Category</label>
              <select value={form.product} onChange={e => setForm({ ...form, product: e.target.value })}>
                {MARKET_PRICES.map(m => <option key={m.id} value={m.id}>{m.emoji} {m.name}</option>)}
              </select>
            </div>
          </div>
          <div className="modal-market-hint">
            📊 Current market price: <strong>${marketPrice(form.product).toFixed(2)}</strong> — price below this will attract more buyers!
          </div>
          <div className="fg-row">
            <div className="fg">
              <label>Your Price ($)</label>
              <input type="number" step="0.01" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="0.00" />
            </div>
            <div className="fg">
              <label>Available Quantity</label>
              <input value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value })} placeholder="e.g. 200 kg" />
            </div>
          </div>
          <div className="fg">
            <label>Notes (optional)</label>
            <textarea rows="2" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Organic, freshly harvested..." />
          </div>
          <div className="modal-footer">
            <button className="btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn btn-green" onClick={addListing}>Publish Listing</button>
          </div>
        </div>
      </div>

      {/* ORDER MODAL */}
      <div className={`overlay ${order ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && setOrder(null)}>
        <div className="modal">
          <h3>Place Order</h3>
          {order && (
            <>
              <div style={{ background: 'var(--green-pale)', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '2.5rem' }}>{order.emoji}</span>
                <div>
                  <div style={{ fontFamily: 'var(--ff-display)', fontWeight: '700', color: 'var(--soil)' }}>{order.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>from {order.farmer}</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--green)', marginTop: '0.25rem' }}>${order.price.toFixed(2)} / unit</div>
                </div>
              </div>
              <div className="fg-row">
                <div className="fg">
                  <label>Quantity</label>
                  <input value={oForm.qty} onChange={e => setOForm({ ...oForm, qty: e.target.value })} placeholder="e.g. 50 kg" />
                </div>
                <div className="fg">
                  <label>Contact / Phone</label>
                  <input value={oForm.contact} onChange={e => setOForm({ ...oForm, contact: e.target.value })} placeholder="+1 555 0000" />
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn-ghost" onClick={() => setOrder(null)}>Cancel</button>
                <button className="btn btn-green" onClick={placeOrder}>Confirm Order</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
