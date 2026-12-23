const { isValidSessionToken } = require('../services/adminSession');
const { SESSION_COOKIE } = require('../controllers/adminSessionController');

function hasAdminSession(req) {
  return isValidSessionToken(req.cookies?.[SESSION_COOKIE]);
}

function requireAdminSession(req, res, next) {
  if (!hasAdminSession(req)) {
    return res.status(401).json({ error: 'Sign in to make changes.' });
  }
  return next();
}

module.exports = requireAdminSession;
module.exports.hasAdminSession = hasAdminSession;
