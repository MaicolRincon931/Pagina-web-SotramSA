"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const SolicitudTrabajoController_1 = require("../controllers/SolicitudTrabajoController");
const router = express_1.default.Router();
// Configuración de Multer para subir solo PDF
const storage = multer_1.default.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads');
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path_1.default.extname(file.originalname));
    }
});
const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
        cb(null, true);
    }
    else {
        cb(new Error('Solo se permiten archivos PDF'), false);
    }
};
const upload = (0, multer_1.default)({ storage, fileFilter });
router.post('/', upload.single('archivo'), SolicitudTrabajoController_1.enviarSolicitudTrabajo);
exports.default = router;
//# sourceMappingURL=solicitudTrabajoRoutes.js.map