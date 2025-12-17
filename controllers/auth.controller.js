  const User = require('../models/user.model');
  const bcrypt = require('bcryptjs');
  const jwt = require('jsonwebtoken');

  /**
   * SIGNUP
   */
  exports.signup = async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password required' });
      }

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(409).json({ message: 'User already exists' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      await User.create({
        email,
        password: hashedPassword
      });

      res.status(201).json({ message: 'Signup successful' });
    } catch (err) {
      console.error('SIGNUP ERROR:', err.message);
      res.status(500).json({ message: 'Signup failed' });
    }
  };

  /**
   * LOGIN
   */
  exports.loginWithEmail = async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password required' });
      }

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET missing');
      }

      const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
      );

      res.status(200).json({
        success: true,
        user: {
          id: user._id,
          email: user.email
        },
        token
      });
    } catch (err) {
      console.error('LOGIN ERROR:', err.message);
      res.status(500).json({ message: 'Login failed' });
    }
  };
