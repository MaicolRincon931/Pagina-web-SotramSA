"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const colors_1 = __importDefault(require("colors"));
const server_1 = __importDefault(require("./server"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
// Ruta absoluta a la carpeta uploads y uploads/vacantes
const uploadsDir = path_1.default.join(__dirname, '../uploads');
const vacantesDir = path_1.default.join(uploadsDir, 'vacantes');
// Crear carpeta uploads si no existe
if (!fs_1.default.existsSync(uploadsDir)) {
    fs_1.default.mkdirSync(uploadsDir);
    console.log('📁 Carpeta "uploads" creada');
}
// Crear carpeta uploads/vacantes si no existe
if (!fs_1.default.existsSync(vacantesDir)) {
    fs_1.default.mkdirSync(vacantesDir);
    console.log('📁 Carpeta "uploads/vacantes" creada');
}
const port = process.env.PORT || 3000;
server_1.default.listen(port, () => {
    console.log(colors_1.default.cyan.bold(`REST API funcionado en el puerto ${port}`));
});
//# sourceMappingURL=index.js.map