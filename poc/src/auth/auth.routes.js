const express = require('express');
const { login } = require('./cognito.mock');

const router = express.Router();

// 1. Login / Autenticación -> Token JWT
router.post('/auth/login', login);

module.exports = router;
