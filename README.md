# Electronic PO System

ระบบ Electronic PO สำหรับการสั่งซื้อสินค้าแบบออนไลน์ ประกอบด้วย 3 หน้าหลัก:
- **Sale**: หน้าสำหรับพนักงานขาย ใช้บนมือถือ สั่งสินค้าแบบ food ordering
- **Cashier**: หน้าสำหรับแคชเชียร์ รับข้อมูลแบบ real-time จาก sale
- **Admin**: หน้าสำหรับผู้ดูแลระบบ

## Architecture
- **Frontend**: React (Deploy บน Netlify)
- **Backend**: Node.js + Express + Socket.io (Deploy บน VPS)
- **Database**: MongoDB (บน VPS)
- **Domain**: nksepo.duckdns.org (API Backend)

## Project Structure
```
E-PO NKS/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/        # Main pages (Sale, Cashier, Admin)
│   │   ├── contexts/     # React contexts (Auth, Socket)
│   │   └── services/     # API services
│   ├── public/           # Static assets
│   └── package.json
├── backend/           # Node.js backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── server.js         # Main server file
│   └── package.json
├── Caddyfile          # Caddy configuration for VPS
├── netlify.toml       # Netlify deployment config
├── DEPLOYMENT.md      # Complete deployment guide
└── README.md
```

## Features

### 🛒 Sale Page (Mobile-Optimized)
- Product browsing with search and category filters
- Shopping cart with quantity management
- Customer information input
- Real-time order placement
- Mobile-responsive design

### 💰 Cashier Page
- Real-time order updates via Socket.io
- Order status management (pending → confirmed → preparing → ready → completed)
- Order details and customer information
- Order cancellation capability

### ⚙️ Admin Page
- Dashboard with statistics (products, orders, users, revenue)
- Product management (CRUD operations)
- Order history and management
- User management
- System analytics

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- Git

### Frontend (React)
```bash
cd frontend
npm install
npm start
```

### Backend (Node.js)
```bash
cd backend
npm install
npm run dev
```

### Environment Variables
Backend (.env):
```
MONGODB_URI=mongodb://localhost:27017/epo
PORT=3001
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

Frontend (.env):
```
REACT_APP_API_URL=http://localhost:3001
REACT_APP_SOCKET_URL=http://localhost:3001
```

## Default Login Credentials
- **Admin**: admin / password
- **Cashier**: cashier / password  
- **Sale**: sale / password

## Deployment

### Backend (VPS)
See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete VPS deployment instructions.

### Frontend (Netlify)
1. Push code to GitHub repository
2. Connect repository to Netlify
3. Set environment variables:
   - `REACT_APP_API_URL=https://nksepo.duckdns.org`
   - `REACT_APP_SOCKET_URL=https://nksepo.duckdns.org`

## Technology Stack
- **Frontend**: React 18, React Router, Tailwind CSS, Socket.io Client
- **Backend**: Node.js, Express, Socket.io, MongoDB, Mongoose
- **Authentication**: JWT tokens
- **Deployment**: Caddy (VPS), Netlify (Frontend)
- **Real-time**: Socket.io for instant order updates
