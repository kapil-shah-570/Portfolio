const express = require('express');
const { createSession, login, logout } = require('../controllers/adminSessionController');
const requireAdminSession = require('../middleware/requireAdminSession');
const rateLimit = require('../middleware/rateLimit');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many sign-in attempts. Please wait 15 minutes and try again.',
});

const router = express.Router();
router.post('/login', loginLimiter, login);
router.get('/session', requireAdminSession, createSession);
router.post('/logout', logout);

module.exports = router;
