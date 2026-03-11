# FarmMarket 🌿

A marketplace connecting farmers directly with buyers at the best market prices.

## Features

- **Two roles** — Farmer and Buyer with different views
- **Live Market Prices** — 8 products with price history charts
- **Listings** — Farmers list products, buyers see deal quality vs market price
- **Orders** — Full order management with status tracking
- **Dashboard** — Stats overview for both roles

## Tech Stack

- React 18
- Vite
- CSS Variables (no UI library)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Project Structure

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── data/
│   └── data.js          # Market prices, listings, orders
├── components/
│   ├── Sidebar.jsx
│   ├── MiniChart.jsx
│   ├── BigChart.jsx
│   └── Toast.jsx
└── pages/
    ├── RoleScreen.jsx
    ├── DashboardPage.jsx
    ├── MarketPage.jsx
    ├── ListingsPage.jsx
    └── OrdersPage.jsx
```
