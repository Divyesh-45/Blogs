const express = require('express');
const router = express.Router();

const requestValidator = require('../middlewares/requestValidator.middleware');
const validator = require('../validators/auth.validator');
const { Login, Register } = require('../controllers/auth.controller');

router.post('/register', requestValidator(validator?.register), Register);
router.post('/login', requestValidator(validator?.login), Login);

module.exports = router;
