"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const EmpresaController_1 = require("../controllers/EmpresaController");
const express_validator_1 = require("express-validator");
const validation_1 = require("../middleware/validation");
const router = (0, express_1.Router)();
router.post('/', (0, express_validator_1.body)('nombre').notEmpty().withMessage('El nombre de la empresa es obligatorio'), (0, express_validator_1.body)('logo').notEmpty().withMessage('El logo de la empresa es obligatorio'), (0, express_validator_1.body)('mision').notEmpty().withMessage('La misión de la empresa es obligatoria'), (0, express_validator_1.body)('vision').notEmpty().withMessage('La visión de la empresa es obligatoria'), (0, express_validator_1.body)('historia').notEmpty().withMessage('La historia de la empresa es obligatoria'), validation_1.handleInputErrors, EmpresaController_1.EmpresaController.createData);
router.get('/', EmpresaController_1.EmpresaController.getAllEmpresa);
router.get('/:id', (0, express_validator_1.param)('id').isMongoId().withMessage('ID no válido'), validation_1.handleInputErrors, EmpresaController_1.EmpresaController.getAllEmpresaById);
router.put('/:id', (0, express_validator_1.param)('id').isMongoId().withMessage('ID no válido'), (0, express_validator_1.body)('nombre').notEmpty().withMessage('El nombre de la empresa es obligatorio'), (0, express_validator_1.body)('logo').notEmpty().withMessage('El logo de la empresa es obligatorio'), (0, express_validator_1.body)('mision').notEmpty().withMessage('La misión de la empresa es obligatoria'), (0, express_validator_1.body)('vision').notEmpty().withMessage('La visión de la empresa es obligatoria'), (0, express_validator_1.body)('historia').notEmpty().withMessage('La historia de la empresa es obligatoria'), validation_1.handleInputErrors, EmpresaController_1.EmpresaController.updateDataEmpresa);
router.delete('/:id', (0, express_validator_1.param)('id').isMongoId().withMessage('ID no válido'), validation_1.handleInputErrors, EmpresaController_1.EmpresaController.deleteDataById);
exports.default = router;
//# sourceMappingURL=sotramRoutes.js.map