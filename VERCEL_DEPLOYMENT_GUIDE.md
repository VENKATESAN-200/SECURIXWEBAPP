# SECURIX VERCEL DEPLOYMENT GUIDE

##  Files Created/Updated for Deployment:

1. **securix-react/.env** - Local development
2. **securix-react/.env.production** - Production environment
3. **securix-backend/vercel.json** - Backend Vercel config
4. **vercel.json** (root) - Full stack deployment config

##  Step-by-Step Deployment:

### 1. Frontend Deployment (React App)
`ash
cd securix-react
npm run build
`

### 2. Deploy to Vercel:
`ash
npm install -g vercel
vercel
`

When prompted, select:
- Framework: Vite
- Root Directory: ./
- Build Command: npm run build
- Output Directory: dist

### 3. Environment Variables in Vercel Dashboard:
Go to **Project Settings > Environment Variables**

Add these variables:
- **VITE_API_URL**: https://your-backend-url.vercel.app/api
- **MONGO_URI**: mongodb+srv://d67755769_db_user:pYMy8i1bSfUuk4Wt@securix.1q7bf2l.mongodb.net/securix
- **JWT_SECRET**: Your JWT secret key

### 4. Backend Deployment (Optional - For API):
You can host the backend on:
- **Vercel** (supports Node.js)
- **Railway**
- **Render**
- **Heroku** (paid)

If deploying backend separately, update **VITE_API_URL** with your backend URL.

##  Current Configuration:

- **Frontend**: React with Vite
- **Backend**: Express.js with MongoDB
- **Database**: MongoDB Atlas (Cloud)
- **API**: RESTful with CORS enabled

##  .env Files Created:

**.env** (Local Development):
VITE_API_URL=http://localhost:5000/api

**.env.production** (Production):
VITE_API_URL=https://securix-backend.vercel.app/api

**securix-backend/.env** (Backend):
MONGO_URI=mongodb+srv://d67755769_db_user:pYMy8i1bSfUuk4Wt@securix.1q7bf2l.mongodb.net/securix
JWT_SECRET=securix_jwt_secret_key_2024_production_mode
PORT=5000

