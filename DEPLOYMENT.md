# Deployment Guide

## Backend Deployment (VPS)

### Prerequisites
- VPS with MongoDB, Node.js, Express, PM2, Caddy installed
- SSH access: `ssh root@45.136.254.203 -p 2222`

### Steps

1. **Upload Backend Files**
   ```bash
   scp -P 2222 -r backend/ root@45.136.254.203:/root/epo-backend/
   ```

2. **Install Dependencies**
   ```bash
   ssh root@45.136.254.203 -p 2222
   cd /root/epo-backend
   npm install
   ```

3. **Setup Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   nano .env
   ```

4. **Start with PM2**
   ```bash
   pm2 start server.js --name "epo-backend"
   pm2 save
   pm2 startup
   ```

5. **Configure Caddy**
   ```bash
   # Copy Caddyfile to server
   scp -P 2222 Caddyfile root@45.136.254.203:/root/Caddyfile
   
   # Reload Caddy
   caddy reload --config /root/Caddyfile
   ```

## Frontend Deployment (Netlify)

### Prerequisites
- GitHub repository
- Netlify account

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo>
   git push -u origin main
   ```

2. **Connect Netlify**
   - Go to Netlify dashboard
   - Click "New site from Git"
   - Connect your GitHub repository
   - Build command: `cd frontend && npm install && npm run build`
   - Publish directory: `frontend/build`
   - Environment variables:
     - `REACT_APP_API_URL`: `https://nksepo.duckdns.org`
     - `REACT_APP_SOCKET_URL`: `https://nksepo.duckdns.org`

3. **Deploy**
   - Netlify will automatically deploy on push to main branch

## Database Setup

### Create Initial Admin User
```bash
# Connect to MongoDB
mongo

# Switch to epo database
use epo

# Create admin user
db.users.insertOne({
  username: "admin",
  email: "admin@example.com",
  password: "$2a$10$...", // Hashed password for "password"
  role: "admin",
  fullName: "Administrator",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

### Create Sample Products
```bash
db.products.insertMany([
  {
    name: "Pad Thai",
    description: "Traditional Thai stir-fried noodles",
    price: 120,
    category: "food",
    available: true,
    preparationTime: 15
  },
  {
    name: "Tom Yum Soup",
    description: "Spicy and sour Thai soup",
    price: 150,
    category: "food",
    available: true,
    preparationTime: 20
  },
  {
    name: "Thai Iced Tea",
    description: "Sweet and creamy Thai tea",
    price: 45,
    category: "beverage",
    available: true,
    preparationTime: 5
  }
])
```

## Testing

### Local Development
1. **Backend**: `cd backend && npm run dev`
2. **Frontend**: `cd frontend && npm start`

### Production Testing
1. **Backend API**: `https://nksepo.duckdns.org/api/health`
2. **Frontend**: Your Netlify URL

## Troubleshooting

### Common Issues

1. **Socket.io Connection Issues**
   - Check Caddy configuration for WebSocket support
   - Verify CORS headers in backend

2. **MongoDB Connection**
   - Check if MongoDB is running: `systemctl status mongod`
   - Verify connection string in .env

3. **PM2 Process Issues**
   - Check logs: `pm2 logs epo-backend`
   - Restart: `pm2 restart epo-backend`

4. **Caddy SSL Issues**
   - Check logs: `caddy logs`
   - Reload config: `caddy reload --config /root/Caddyfile`

### Monitoring

- **Backend Logs**: `pm2 logs epo-backend`
- **System Resources**: `htop`, `df -h`
- **Network**: `netstat -tlnp | grep :3001`

## Security Notes

1. Change default passwords
2. Use environment variables for sensitive data
3. Enable MongoDB authentication
4. Regularly update dependencies
5. Monitor logs for suspicious activity
