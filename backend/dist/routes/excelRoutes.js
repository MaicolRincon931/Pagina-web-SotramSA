"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ExcelController_1 = require("../controllers/ExcelController");
const router = (0, express_1.Router)();
// Listar etiquetas de la columna A y valor actual en B
router.get('/preguntas', ExcelController_1.ExcelController.listarPreguntas);
// Llenar el Excel (copia) y devolver URL de descarga
router.post('/llenar', ExcelController_1.ExcelController.llenarExcel);
exports.default = router;
//# sourceMappingURL=excelRoutes.js.map