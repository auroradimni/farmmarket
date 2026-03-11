import { useState } from 'react'
import { MARKET_PRICES } from '../data/data'
import MiniChart from '../components/MiniChart'
import BigChart from '../components/BigChart'

export default function MarketPage() {
  const [selected, setSelected] = useState('tomato')
  const [range, setRange] = useState('7d')
  const mp = MARKET_PRICES.find(m => m.id === selected)

  return (
    <div className="fadeUp">
      <div className="page-header">
        <div>
          <h2>Market Prices</h2>
          <p>Live prices updated daily — sell at the right moment</p>
        </div>
      </div>

      <div className="market-grid">
        {MARKET_PRICES.map(m => (
          <div key={m.id} className={`price-card ${selected === m.id ? 'selected' : ''}`} onClick={() => setSelected(m.id)}>
            <div className="pc-emoji">{m.emoji}</div>
            <div className="pc-name">{m.name}</div>
            <div className="pc-unit">{m.unit}</div>
            <div className="pc-price">${m.price.toFixed(2)}</div>
            <div className={`pc-change ${m.change >= 0 ? 'up' : 'down'}`}>
              {m.change >= 0 ? '▲' : '▼'} ${Math.abs(m.change).toFixed(2)} today
            </div>
            <div style={{ marginTop: '0.75rem' }}>
              <MiniChart data={m.hist} color={m.color} />
            </div>
          </div>
        ))}
      </div>

      <div className="chart-area">
        <div className="chart-header">
          <div>
            <div className="chart-title">{mp.emoji} {mp.name} — Price History</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '0.15rem' }}>
              Current: <strong style={{ color: 'var(--green)' }}>${mp.price.toFixed(2)} {mp.unit}</strong>
            </div>
          </div>
          <div className="chart-tabs">
            {['7d', '4w'].map(r => (
              <button key={r} className={`chart-tab ${range === r ? 'active' : ''}`} onClick={() => setRange(r)}>
                {r === '7d' ? '7 Days' : '4 Weeks'}
              </button>
            ))}
          </div>
        </div>
        <BigChart product={selected} range={range} />
      </div>
    </div>
  )
}
