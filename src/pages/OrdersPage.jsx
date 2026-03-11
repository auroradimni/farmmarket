export default function OrdersPage({ role, orders, setOrders, showToast }) {
  const confirm = (id) => { setOrders(orders.map(o => o.id === id ? { ...o, status: 'confirmed' } : o)); showToast('Order confirmed!') }
  const deliver = (id) => { setOrders(orders.map(o => o.id === id ? { ...o, status: 'delivered' } : o)); showToast('Marked as delivered!') }

  return (
    <div className="fadeUp">
      <div className="page-header">
        <div><h2>Orders</h2><p>{orders.length} orders total</p></div>
      </div>

      <div className="stats-row">
        {[
          ['Pending',   orders.filter(o => o.status === 'pending').length,   'badge-neutral'],
          ['Confirmed', orders.filter(o => o.status === 'confirmed').length,  'badge-up'],
          ['Delivered', orders.filter(o => o.status === 'delivered').length,  'badge-up'],
          ['Cancelled', orders.filter(o => o.status === 'cancelled').length,  'badge-down'],
        ].map(([label, count, cls]) => (
          <div key={label} className="stat-card">
            <div className="sc-top">
              <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: '600' }}>{label}</div>
              <span className={`sc-badge ${cls}`}>{count}</span>
            </div>
            <div className="sc-val">{count}</div>
          </div>
        ))}
      </div>

      <div className="sc">
        <div className="sc-hdr"><div className="sc-ttl">All Orders</div></div>
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Product</th>
              <th>{role === 'farmer' ? 'Buyer' : 'Farmer'}</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              {role === 'farmer' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td style={{ fontFamily: 'var(--ff-display)', fontWeight: '700', color: 'var(--soil)' }}>{o.id}</td>
                <td>{o.product}</td>
                <td style={{ color: 'var(--muted)' }}>{o.buyer}</td>
                <td>{o.qty}</td>
                <td style={{ fontWeight: '700', color: 'var(--green)' }}>{o.total}</td>
                <td><span className={`order-status os-${o.status}`}>{o.status}</span></td>
                <td style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{o.date}</td>
                {role === 'farmer' && (
                  <td>
                    {o.status === 'pending' && <button className="btn btn-green" style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }} onClick={() => confirm(o.id)}>Confirm</button>}
                    {o.status === 'confirmed' && <button className="btn btn-yellow" style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }} onClick={() => deliver(o.id)}>Delivered</button>}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
