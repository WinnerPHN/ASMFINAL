const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['ADMIN', 'USER'], default: 'USER' },
  joinedAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['active', 'suspended'], default: 'active' },
  apiKey: String,
  apiKeyCreatedAt: Date,
  apiKeyExpiresAt: Date,
  usage: { type: Number, default: 0 },
  subscriptionPlanId: String,
  wallet: {
    chain: { type: String, default: 'TRX' },
    address: String,
    hexAddress: String,
    privateKey: String,
    balance: { type: Number, default: 0 },
    activity: [{
      id: String,
      type: String,
      amount: Number,
      timestamp: Date
    }]
  },
  subWallets: [{
    chain: String,
    address: String,
    hexAddress: String,
    privateKey: String,
    balance: { type: Number, default: 0 },
    activity: [{
      id: String,
      type: String,
      amount: Number,
      timestamp: Date
    }],
    label: String
  }],
  apiKeyHistory: [{
    id: String,
    key: String,
    purchasedAt: Date,
    expiresAt: Date,
    durationLabel: String,
    cost: Number
  }],
  isTwoFactorEnabled: { type: Boolean, default: false },
  twoFactorSecret: String
});

module.exports = mongoose.model('User', userSchema);
