"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthController_1 = require("../controllers/AuthController");
const express_validator_1 = require("express-validator");
const validation_1 = require("../middleware/validation");
const router = (0, express_1.Router)();
router.get('/check', AuthController_1.AuthController.check);
router.post('/create-account', (0, express_validator_1.body)('nombre').notEmpty().withMessage('El nombre no puede ir vacio'), (0, express_validator_1.body)('password').notEmpty().withMessage('El password no puede ir vacio'), (0, express_validator_1.body)('email').isEmail().withMessage('Email no válido'), validation_1.handleInputErrors, AuthController_1.AuthController.createAccount);
router.post('/login', (0, express_validator_1.body)('password').notEmpty().withMessage('El password no puede ir vacio'), (0, express_validator_1.body)('email').isEmail().withMessage('Email no válido'), validation_1.handleInputErrors, AuthController_1.AuthController.login);
router.post('/logout', AuthController_1.AuthController.logout);
exports.default = router;
//# sourceMappingURL=authRouter.js.map