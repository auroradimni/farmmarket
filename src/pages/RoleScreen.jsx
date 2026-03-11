export default function RoleScreen({ onSelect }) {
  return (
    <div className="role-screen">
      <h1>🌿 FarmMarket</h1>
      <p>Connect farmers directly with buyers — at the best market price.</p>
      <div className="role-cards">
        <div className="role-card" onClick={() => onSelect('farmer')}>
          <span className="role-emoji">👨‍🌾</span>
          <h3>I'm a Farmer</h3>
          <p>List your products, track prices, and manage orders from buyers.</p>
          <span className="role-btn">Enter as Farmer →</span>
        </div>
        <div className="role-card" onClick={() => onSelect('buyer')}>
          <span className="role-emoji">🛒</span>
          <h3>I'm a Buyer</h3>
          <p>Find fresh products at fair prices directly from local farms.</p>
          <span className="role-btn">Enter as Buyer →</span>
        </div>
      </div>
    </div>
  )
}
