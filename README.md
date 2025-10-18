# Binghulam Backend Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Install MongoDB (if not installed)

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Windows:**
Download from: https://www.mongodb.com/try/download/community

**Or use MongoDB Atlas (Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `.env` with the connection string

### 3. Setup Environment Variables

Make sure your `.env` file has all required variables:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

### 4. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server running in development mode on port 5000
```

### 5. Test the API

Open browser or use curl:
```bash
curl http://localhost:5000
```

Should return:
```json
{
  "success": true,
  "message": "Binghulam Store API is running!",
  "version": "1.0.0"
}
```

---

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/search?q=query` - Search products

### Cart
- `GET /api/cart` - Get user cart (Protected)
- `POST /api/cart/items` - Add to cart (Protected)
- `PUT /api/cart/items/:id` - Update cart item (Protected)
- `DELETE /api/cart/items/:id` - Remove from cart (Protected)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order details (Protected)

### Admin
- `GET /api/admin/dashboard/stats` - Dashboard stats (Admin)
- `GET /api/admin/orders` - All orders (Admin)
- `POST /api/admin/products` - Create product (Admin)
- `PUT /api/admin/products/:id` - Update product (Admin)
- `DELETE /api/admin/products/:id` - Delete product (Admin)

---

## 🔧 Optional Services Setup

### Cloudinary (for image uploads)
1. Go to https://cloudinary.com
2. Sign up for free account
3. Get credentials from dashboard
4. Add to `.env`:
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Email Service (Nodemailer with Gmail)
1. Enable 2-factor authentication on Gmail
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Add to `.env`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=noreply@binghulam.com
```

### Stripe (for payments)
1. Go to https://stripe.com
2. Sign up and get API keys
3. Add to `.env`:
```env
STRIPE_SECRET_KEY=sk_test_your_key
```

---

## 🧪 Testing the API

### Create Admin User (First Time)

You need to manually create an admin user in MongoDB:

```javascript
// Connect to MongoDB shell
mongosh

// Use your database
use ecommerce

// Create admin user
db.users.insertOne({
  firstName: "Admin",
  lastName: "User",
  email: "admin@binghulam.com",
  password: "$2a$10$YOUR_HASHED_PASSWORD", // Use bcrypt to hash
  role: "admin",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

Or register normally and then update the role:
```javascript
db.users.updateOne(
  { email: "your_email@example.com" },
  { $set: { role: "admin" } }
)
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `brew services list` (Mac)
- Check connection string in `.env`
- Try MongoDB Atlas if local doesn't work

### Port Already in Use
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Module Not Found
```bash
npm install
```

### CORS Error from Frontend
- Make sure `FRONTEND_URL` in `.env` matches your React app URL
- Default: `http://localhost:3000`

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/          # Database, Cloudinary config
│   ├── models/          # MongoDB schemas
│   ├── controllers/     # Business logic
│   ├── routes/          # API routes
│   ├── middleware/      # Auth, upload, error handling
│   ├── utils/           # Helper functions
│   └── app.js           # Express app setup
├── .env                 # Environment variables
├── server.js            # Entry point
└── package.json
```

---

## 🚀 Deployment

### Deploy to Railway
1. Go to https://railway.app
2. Connect GitHub repo
3. Add environment variables
4. Deploy!

### Deploy to Render
1. Go to https://render.com
2. New Web Service
3. Connect repo
4. Add environment variables
5. Deploy!

Both offer free tiers with MongoDB Atlas integration!