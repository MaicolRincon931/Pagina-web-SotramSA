"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const validation_1 = require("../middleware/validation");
const TrabajoController_1 = require("../controllers/TrabajoController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post('/', auth_1.authenticate, (0, express_validator_1.body)('titulo').notEmpty().withMessage('El nombre de la vacante es obligatorio'), validation_1.handleInputErrors, TrabajoController_1.TrabajoController.createWork);
router.get('/', TrabajoController_1.TrabajoController.getAllWorks);
router.get('/:id', (0, express_validator_1.param)('id').isMongoId().withMessage('ID no válido'), validation_1.handleInputErrors, TrabajoController_1.TrabajoController.getWorkById);
router.put('/:id', auth_1.authenticate, (0, express_validator_1.param)('id').isMongoId().withMessage('ID no válido'), validation_1.handleInputErrors, TrabajoController_1.TrabajoController.updateWork);
router.patch('/:id', auth_1.authenticate, (0, express_validator_1.param)('id').isMongoId().withMessage('Id no válido'), validation_1.handleInputErrors, TrabajoController_1.TrabajoController.patchWorkState);
router.delete('/:id', auth_1.authenticate, (0, express_validator_1.param)('id').isMongoId().withMessage('ID no válido'), validation_1.handleInputErrors, TrabajoController_1.TrabajoController.deleteWork);
exports.default = router;
//# sourceMappingURL=trabajoRoutes.js.map