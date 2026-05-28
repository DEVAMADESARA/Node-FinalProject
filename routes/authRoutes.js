const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { attachUser, redirectIfAuthenticated } = require('../middleware/auth');

router.get('/register', attachUser, redirectIfAuthenticated, authController.showRegister);
router.post('/register', attachUser, redirectIfAuthenticated, authController.register);
router.get('/login', attachUser, redirectIfAuthenticated, authController.showLogin);
router.post('/login', attachUser, redirectIfAuthenticated, authController.login);
router.post('/logout', authController.logout);

module.exports = router;
