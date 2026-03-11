export const MARKET_PRICES = [
  { id:'tomato', name:'Tomatoes', emoji:'🍅', unit:'per kg',  price:1.20, change:+0.08, hist:[0.95,1.00,1.05,1.10,1.08,1.15,1.20], color:'#e63946' },
  { id:'potato', name:'Potatoes', emoji:'🥔', unit:'per kg',  price:0.45, change:-0.03, hist:[0.50,0.52,0.48,0.47,0.46,0.48,0.45], color:'#a0522d' },
  { id:'wheat',  name:'Wheat',    emoji:'🌾', unit:'per kg',  price:0.32, change:+0.02, hist:[0.28,0.29,0.30,0.31,0.30,0.31,0.32], color:'#f4a261' },
  { id:'milk',   name:'Milk',     emoji:'🥛', unit:'per L',   price:0.85, change:+0.05, hist:[0.72,0.74,0.76,0.78,0.80,0.82,0.85], color:'#4895ef' },
  { id:'eggs',   name:'Eggs',     emoji:'🥚', unit:'per doz', price:3.20, change:-0.10, hist:[3.50,3.40,3.35,3.30,3.28,3.25,3.20], color:'#ffd166' },
  { id:'honey',  name:'Honey',    emoji:'🍯', unit:'per kg',  price:8.50, change:+0.30, hist:[7.80,8.00,8.10,8.20,8.30,8.40,8.50], color:'#f4a261' },
  { id:'apple',  name:'Apples',   emoji:'🍎', unit:'per kg',  price:1.60, change:+0.12, hist:[1.30,1.35,1.40,1.45,1.50,1.55,1.60], color:'#e63946' },
  { id:'corn',   name:'Corn',     emoji:'🌽', unit:'per kg',  price:0.55, change:+0.03, hist:[0.48,0.49,0.50,0.51,0.52,0.54,0.55], color:'#ffd166' },
];

export const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Today'];

export const INIT_LISTINGS = [
  { id:1, product:'tomato', name:'Fresh Tomatoes',       farmer:'Green Valley Farm', qty:'200 kg',  price:1.10, emoji:'🍅', bg:'#fff5f5' },
  { id:2, product:'milk',   name:'Organic Milk',         farmer:'Sunrise Dairy',     qty:'500 L',   price:0.80, emoji:'🥛', bg:'#f0f7ff' },
  { id:3, product:'honey',  name:'Raw Wildflower Honey', farmer:'Bee Happy Farm',    qty:'80 kg',   price:8.00, emoji:'🍯', bg:'#fffbf0' },
  { id:4, product:'eggs',   name:'Free Range Eggs',      farmer:'Happy Hens',        qty:'300 doz', price:3.00, emoji:'🥚', bg:'#fffdf0' },
  { id:5, product:'apple',  name:'Gala Apples',          farmer:'Orchard Hill',      qty:'150 kg',  price:1.45, emoji:'🍎', bg:'#fff5f5' },
  { id:6, product:'wheat',  name:'Hard Red Wheat',       farmer:'Plains Farm',       qty:'1000 kg', price:0.30, emoji:'🌾', bg:'#fffaf0' },
];

export const INIT_ORDERS = [
  { id:'ORD-001', product:'Fresh Tomatoes', buyer:'Metro Grocers',   qty:'50 kg',  total:'$55.00',  status:'confirmed', date:'Mar 11' },
  { id:'ORD-002', product:'Organic Milk',   buyer:'Daily Mart',      qty:'100 L',  total:'$80.00',  status:'pending',   date:'Mar 11' },
  { id:'ORD-003', product:'Raw Honey',      buyer:'Health Foods Co', qty:'20 kg',  total:'$160.00', status:'delivered', date:'Mar 10' },
  { id:'ORD-004', product:'Free Range Eggs',buyer:'Corner Store',    qty:'50 doz', total:'$150.00', status:'pending',   date:'Mar 10' },
  { id:'ORD-005', product:'Gala Apples',    buyer:'Fresh Express',   qty:'40 kg',  total:'$58.00',  status:'cancelled', date:'Mar 9'  },
];
