const { sendOtpEmail } = require('../config/nodeMailer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User.model');

const authController = {
  // POST /api/auth/register
  async register(req, res) {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email, and password are required.' });
      }

      const existing = await User.findByEmail(email);
      if (existing) {
        return res.status(409).json({ message: 'Email already registered.' });
      }

      const hashed = await bcrypt.hash(password, 10);
      const id = await User.create({ name, email, password: hashed, role });

      return res.status(201).json({ message: 'User registered successfully.', id });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // POST /api/auth/login
  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
      }

      const user = await User.findByEmail(email);
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      const token = jwt.sign(
        { id: user.id, name: user.name, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
      );

      return res.json({
        message: 'Login successful.',
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // POST /api/auth/forgot-password
  async forgotPassword(req, res) {
    try {
      const { email } = req.body;
      const user = await User.findByEmail(email);

      if (!user) {
        return res.status(404).json({ message: 'User with this email does not exist.' });
      }

      // Generate 6-digit OTP
      const otp = Math.floor(100000 + Math.random() * 900000);

      await User.saveOtp(email, otp);
      await sendOtpEmail(email, otp);

      return res.json({ success: true, message: 'OTP sent to your email.' });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // POST /api/auth/reset-password
  async resetPassword(req, res) {
    try {
      const { email, otp, newPassword } = req.body;
      const user = await User.findByEmail(email);

      // Verify OTP from database
      if (!user || user.otp !== Number(otp)) {
        return res.status(400).json({ message: 'Invalid or expired OTP.' });
      }

      const hashed = await bcrypt.hash(newPassword, 10);
      await User.resetPassword(email, hashed);

      return res.json({ message: 'Password reset successful. You can now login.' });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // GET /api/auth/me
  async me(req, res) {
    try {
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ message: 'User not found.' });
      return res.json(user);
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },
};

module.exports = authController;