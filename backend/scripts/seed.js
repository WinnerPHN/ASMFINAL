const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nexus-api');
    
    // Ki?m tra n?u admin ð? t?n t?i
    const existingAdmin = await User.findOne({ username: 'admin' });
    if (existingAdmin) {
      console.log('? Admin user ð? t?n t?i');
      return;
    }

    // T?o admin user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('123456', salt);

    const adminUser = new User({
      username: 'admin',
      email: 'admin@nexus.com',
      password: hashedPassword,
      role: 'ADMIN'
    });

    await adminUser.save();
    console.log('? Ð? t?o admin user: admin / 123456');
    
    process.exit(0);
  } catch (error) {
    console.error('L?i khi t?o admin:', error);
    process.exit(1);
  }
};

seedAdmin();
