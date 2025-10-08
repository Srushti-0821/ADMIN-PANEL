const express = require('express');
const { loginUser, getMe } = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/login', loginUser);
router.get('/me', auth, getMe);

module.exports = router;