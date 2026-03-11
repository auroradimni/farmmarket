export default function MiniChart({ data, color }) {
  const max = Math.max(...data), min = Math.min(...data)
  const norm = data.map(v => 1 - (v - min) / (max - min + 0.01))
  const w = 100, h = 32, step = w / (data.length - 1)
  const pts = norm.map((y, i) => `${i * step},${y * h}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: '32px' }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
