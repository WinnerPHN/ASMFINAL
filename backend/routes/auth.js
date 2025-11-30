const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Ðãng k?
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Ki?m tra user ð? t?n t?i chýa - S?A L?I \$ B?NG CÁCH ESCAPE
    let user = await User.findOne({ 
      $or: [{ email: email }, { username: username }] 
    });
    if (user) {
      return res.status(400).json({ message: 'User ð? t?n t?i' });
    }

    // M? hóa password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // T?o user m?i
    user = new User({
      username,
      email,
      password: hashedPassword,
    });

    await user.save();

    // T?o JWT token
    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('L?i server');
  }
});

// Ðãng nh?p
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Ki?m tra user
    let user = await User.findOne({ username: username });
    if (!user) {
      return res.status(400).json({ message: 'Thông tin ðãng nh?p không h?p l?' });
    }

    // So sánh password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Thông tin ðãng nh?p không h?p l?' });
    }

    // T?o JWT token
    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
      (err, token) => {
        if (err) throw err;
        res.json({ 
          token, 
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
          }
        });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('L?i server');
  }
});

module.exports = router;
