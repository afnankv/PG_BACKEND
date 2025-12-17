const express = require('express');
const router = express.Router();
const {
  signup,
  loginWithEmail
} = require('../controllers/auth.controller');

router.post('/signup', signup);
router.post('/loginWithEmail', loginWithEmail);

module.exports = router;
