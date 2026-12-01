"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const upload_1 = __importDefault(require("../middleware/upload"));
const EmpresaController_1 = require("../controllers/EmpresaController");
const router = express_1.default.Router();
router.get('/', EmpresaController_1.EmpresaController.getAllEmpresa);
router.get('/:id', EmpresaController_1.EmpresaController.getAllEmpresaById);
router.post('/', upload_1.default.single('logo'), EmpresaController_1.EmpresaController.createData);
router.put('/:id', upload_1.default.single('logo'), EmpresaController_1.EmpresaController.updateDataEmpresa);
router.delete('/:id', EmpresaController_1.EmpresaController.deleteDataById);
exports.default = router;
//# sourceMappingURL=empresaRoutes.js.map