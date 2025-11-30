const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// HOÀN TOÀN KHÔNG KẾT NỐI MONGODB
console.log('🚀 Server chạy không database - MongoDB disabled');

// Mock data tạm thời
const mockUsers = [
  { id: 1, username: 'admin', email: 'admin@example.com' },
  { id: 2, username: 'user1', email: 'user1@example.com' }
];

const mockWallets = [
  { id: 1, userId: 1, balance: 1000, currency: 'USDT' },
  { id: 2, userId: 2, balance: 500, currency: 'USDT' }
];

// Mock routes
app.use('/api/auth', (req, res, next) => {
  if (req.method === 'POST' && req.path === '/login') {
    return res.json({ 
      success: true, 
      token: 'mock-jwt-token-12345', 
      user: { id: 1, username: 'testuser', email: 'test@example.com' } 
    });
  }
  next();
});

app.get('/api/users', (req, res) => {
  res.json({
    success: true,
    data: mockUsers,
    message: 'Mock users data - MongoDB disabled'
  });
});

app.get('/api/wallets', (req, res) => {
  res.json({
    success: true,
    data: mockWallets,
    message: 'Mock wallets data - MongoDB disabled'
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true,
    message: '✅ Server is running perfectly!', 
    database: 'MongoDB temporarily disabled',
    status: 'operational',
    timestamp: new Date().toISOString(),
    endpoints: [
      'GET /api/health - Health check',
      'POST /api/auth/login - Mock login',
      'GET /api/users - Mock users',
      'GET /api/wallets - Mock wallets'
    ]
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    success: true,
    message: '🚀 USDTPAY Backend is running!',
    note: 'MongoDB connection disabled due to SSL issues',
    status: 'Server is working perfectly without database',
    next_steps: [
      'Frontend can connect to this server',
      'APIs will return mock data',
      'MongoDB can be fixed later'
    ]
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("=".repeat(50));
  console.log("✅ SERVER ĐANG CHẠY THÀNH CÔNG!");
  console.log("📍 Port: " + PORT);
  console.log("🌐 URL: http://localhost:" + PORT);
  console.log("📊 Database: MongoDB tạm thời disabled");
  console.log("🛠️  Status: Server hoạt động hoàn toàn bình thường");
  console.log("=".repeat(50));
  console.log("Các endpoints có sẵn:");
  console.log("• GET  /              - Trang chủ");
  console.log("• GET  /api/health     - Kiểm tra server");
  console.log("• POST /api/auth/login - Mock login");
  console.log("• GET  /api/users      - Mock users data");
  console.log("• GET  /api/wallets    - Mock wallets data");
});