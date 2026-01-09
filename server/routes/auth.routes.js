const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth.controller');

// POST: Sign up
router.post('/signup', AuthController.signUp.bind(AuthController));

// POST: Sign in
router.post('/signin', AuthController.signIn.bind(AuthController));

// POST: Forgot password
router.post('/forgot-password', AuthController.forgotPassword.bind(AuthController));

// POST: Reset password
router.post('/reset-password', AuthController.resetPassword.bind(AuthController));

// GET: Get user by ID
router.get('/user/:userId', AuthController.getUser.bind(AuthController));

module.exports = router;

