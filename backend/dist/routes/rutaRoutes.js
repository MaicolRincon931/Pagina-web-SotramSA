"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const validation_1 = require("../middleware/validation");
const RutaController_1 = require("../controllers/RutaController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post('/', auth_1.authenticate, (0, express_validator_1.body)('salida').notEmpty().withMessage('La salida es obligatoria'), (0, express_validator_1.body)('destino').notEmpty().withMessage('El destino es obligatorio'), (0, express_validator_1.body)('horario').notEmpty().withMessage('El horario es obligatoria'), (0, express_validator_1.body)('tarifa').notEmpty().withMessage('La tarifa es obligatoria'), (0, express_validator_1.body)('horario').notEmpty().withMessage('El horario es obligatoria'), validation_1.handleInputErrors, RutaController_1.RutaController.createRoute);
router.get('/', RutaController_1.RutaController.getAllRoutes);
router.get('/:id', (0, express_validator_1.param)('id').isMongoId().withMessage('ID no válido'), validation_1.handleInputErrors, RutaController_1.RutaController.getRouteById);
router.delete('/:id', auth_1.authenticate, (0, express_validator_1.param)('id').isMongoId().withMessage('ID no válido'), validation_1.handleInputErrors, RutaController_1.RutaController.deleteRoute);
router.put('/:id', auth_1.authenticate, (0, express_validator_1.param)('id').isMongoId().withMessage('ID no válido'), validation_1.handleInputErrors, RutaController_1.RutaController.updateRoute);
router.patch('/:id', auth_1.authenticate, (0, express_validator_1.param)('id').isMongoId().withMessage('Id no válido'), validation_1.handleInputErrors, RutaController_1.RutaController.patchRouteState);
exports.default = router;
//# sourceMappingURL=rutaRoutes.js.map