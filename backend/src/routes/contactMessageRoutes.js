const express = require('express');
const controller = require('../controllers/contactMessageController');
const requireAdminSession = require('../middleware/requireAdminSession');
const rateLimit = require('../middleware/rateLimit');

const contactLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  message: 'You have sent several messages in a short time. Please wait a few minutes and try again.',
});

const router = express.Router();
router.post('/', contactLimiter, controller.create);
router.get('/', requireAdminSession, controller.list);
router.get('/export.csv', requireAdminSession, controller.exportCsv);
router.delete('/:id', requireAdminSession, controller.remove);

module.exports = router;
