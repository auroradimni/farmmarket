import { MARKET_PRICES, DAYS } from '../data/data'

export default function BigChart({ product, range }) {
  const mp = MARKET_PRICES.find(m => m.id === product) || MARKET_PRICES[0]
  const data = range === '7d' ? mp.hist : mp.hist.map((v, i) => v * (0.95 + i * 0.01))
  const max = Math.max(...data), min = Math.min(...data)
  const pad = { t: 10, r: 10, b: 30, l: 40 }
  const W = 700, H = 160
  const iW = W - pad.l - pad.r, iH = H - pad.t - pad.b
  const pts = data.map((v, i) => {
    const x = pad.l + (i / (data.length - 1)) * iW
    const y = pad.t + (1 - (v - min) / (max - min + 0.001)) * iH
    return `${x},${y}`
  }).join(' ')
  const areaBot = `${pad.l},${pad.t + iH} ${pts} ${pad.l + iW},${pad.t + iH}`
  const labels = range === '7d' ? DAYS : ['W1','W2','W3','W4','W5','W6','W7']

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="svg-chart" style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={mp.color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={mp.color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
        const y = pad.t + t * iH
        const val = (max - t * (max - min)).toFixed(2)
        return (
          <g key={i}>
            <line x1={pad.l} y1={y} x2={pad.l + iW} y2={y} stroke="#e2ece3" strokeWidth="1" />
            <text x={pad.l - 6} y={y + 4} textAnchor="end" fontSize="9" fill="#6b7c6e">${val}</text>
          </g>
        )
      })}
      <polygon points={areaBot} fill="url(#cg)" />
      <polyline points={pts} fill="none" stroke={mp.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((v, i) => {
        const x = pad.l + (i / (data.length - 1)) * iW
        const y = pad.t + (1 - (v - min) / (max - min + 0.001)) * iH
        return <circle key={i} cx={x} cy={y} r="3.5" fill="white" stroke={mp.color} strokeWidth="2" />
      })}
      {labels.map((l, i) => (
        <text key={i} x={pad.l + (i / (labels.length - 1)) * iW} y={H - 8} textAnchor="middle" fontSize="9" fill="#6b7c6e">{l}</text>
      ))}
    </svg>
  )
}
