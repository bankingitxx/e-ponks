# Quick Start Guide

## 🚀 Local Development Setup

### 1. Clone and Setup
```bash
cd "E-PO NKS"
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run seed  # Create initial data
npm run dev   # Start backend server
```

### 3. Frontend Setup (New Terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm start     # Start frontend
```

### 4. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health

## 🔐 Login Credentials
- **Admin**: admin / password
- **Cashier**: cashier / password  
- **Sale**: sale / password

## 📱 Testing the System

### 1. Test Sale Flow (Mobile View)
1. Login as "sale"
2. Browse products and add to cart
3. Enter customer information
4. Place order

### 2. Test Cashier Real-time Updates
1. Login as "cashier" in another browser/tab
2. Watch for new orders appearing in real-time
3. Update order statuses

### 3. Test Admin Features
1. Login as "admin"
2. View dashboard statistics
3. Manage products and users

## 🛠️ Common Issues & Solutions

### Port Already in Use
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

### MongoDB Connection Issues
```bash
# Start MongoDB service
sudo systemctl start mongod
# Or on macOS
brew services start mongodb-community
```

### Frontend Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📋 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/epo
PORT=3001
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_SOCKET_URL=http://localhost:3001
```

## 🎯 Next Steps

1. **Customize Products**: Edit the seed.js file or use admin panel
2. **Modify UI**: Update Tailwind CSS classes in components
3. **Add Features**: Extend API routes and React components
4. **Deploy**: Follow DEPLOYMENT.md for production setup

## 📞 Support

If you encounter any issues:
1. Check console logs in browser
2. Check backend terminal output
3. Verify MongoDB is running
4. Ensure all environment variables are set
