"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const cors_2 = require("./config/cors");
const db_1 = require("./config/db");
const authRouter_1 = __importDefault(require("./routes/authRouter"));
const trabajoRoutes_1 = __importDefault(require("./routes/trabajoRoutes"));
const pqrsRoutes_1 = __importDefault(require("./routes/pqrsRoutes"));
const rutaRoutes_1 = __importDefault(require("./routes/rutaRoutes"));
const morgan_1 = __importDefault(require("morgan"));
const path_1 = __importDefault(require("path"));
const bancoImagenesRoutes_1 = __importDefault(require("./routes/bancoImagenesRoutes"));
const empresaRoutes_1 = __importDefault(require("./routes/empresaRoutes"));
const solicitudTrabajoRoutes_1 = __importDefault(require("./routes/solicitudTrabajoRoutes"));
const excelRoutes_1 = __importDefault(require("./routes/excelRoutes"));
const testEmailRoutes_1 = __importDefault(require("./routes/testEmailRoutes"));
// ⬆️ Setup inicial
dotenv_1.default.config();
(0, db_1.connectDB)();
const app = (0, express_1.default)();
// 1. CORS primero
app.use((0, cors_1.default)(cors_2.corsConfig));
// 2. Middlewares básicos
app.use((0, morgan_1.default)('dev'));
app.use(express_1.default.json()); // ⬅️ Este debe ir antes que la sesión
// 4. Archivos estáticos
app.use('/uploads', express_1.default.static(path_1.default.join(__dirname, '../uploads')));
// 5. Rutas
app.use('/api/banco-imagenes', bancoImagenesRoutes_1.default);
app.use('/api/empresa', empresaRoutes_1.default);
app.use('/api/trabajo', trabajoRoutes_1.default);
app.use('/api/rutas', rutaRoutes_1.default);
app.use('/api/solicitud-trabajo', solicitudTrabajoRoutes_1.default);
app.use('/api/pqrs', pqrsRoutes_1.default);
app.use('/api/auth', authRouter_1.default);
app.use('/api/excel', excelRoutes_1.default);
app.use('/api/test-email', testEmailRoutes_1.default);
exports.default = app;
//# sourceMappingURL=server.js.map