"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const upload_1 = require("../middleware/upload");
const PQRSController_1 = require("../controllers/PQRSController");
const express_validator_1 = require("express-validator");
const validation_1 = require("../middleware/validation");
const router = express_1.default.Router();
router.post('/', upload_1.uploadPQRS.single('archivo'), PQRSController_1.createPQRS);
router.get('/', PQRSController_1.getAllPqrs);
router.get('/:id', (0, express_validator_1.param)('id').isMongoId().withMessage('ID no válido'), validation_1.handleInputErrors, PQRSController_1.getPqrsById);
exports.default = router;
//# sourceMappingURL=pqrsRoutes.js.map