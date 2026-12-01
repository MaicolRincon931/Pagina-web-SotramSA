"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExcelController = void 0;
const exceljs_1 = __importDefault(require("exceljs"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const excelService_1 = require("../utils/excelService");
// Desde src/controllers necesitamos subir dos niveles para llegar a backend/uploads
const UPLOADS_DIR = path_1.default.join(__dirname, '../../uploads');
const BASE_FILENAME = 'hoja de vida SOTRAM S.xlsx';
const BASE_FILE_PATH = path_1.default.join(UPLOADS_DIR, BASE_FILENAME);
const SHEET_NAME = 'Datos';
function ensureBaseFileExists() {
    if (!fs_1.default.existsSync(BASE_FILE_PATH)) {
        throw new Error(`No se encontró el archivo base en: ${BASE_FILE_PATH}`);
    }
}
function normalizeLabel(label) {
    return (label || '').replace(/\r?\n/g, ' ').trim();
}
class ExcelController {
    static listarPreguntas = async (_req, res) => {
        try {
            ensureBaseFileExists();
            const workbook = new exceljs_1.default.Workbook();
            await workbook.xlsx.readFile(BASE_FILE_PATH);
            const worksheet = workbook.getWorksheet(SHEET_NAME);
            if (!worksheet) {
                return res.status(404).json({ error: `Hoja "${SHEET_NAME}" no encontrada` });
            }
            const preguntas = [];
            worksheet.eachRow((row, rowNumber) => {
                const etiqueta = normalizeLabel(row.getCell(1).text);
                const respuestaActual = row.getCell(2).text || '';
                if (etiqueta) {
                    preguntas.push({ fila: rowNumber, etiqueta, respuestaActual });
                }
            });
            res.json({ archivo: BASE_FILENAME, hoja: SHEET_NAME, total: preguntas.length, preguntas });
        }
        catch (error) {
            res.status(500).json({ error: error.message || 'Error al listar preguntas' });
        }
    };
    /**
     * Body esperado:
     * {
     *   respuestasPorEtiqueta: { "Nombres": "Juan Pérez", ... },
     *   sobrescribirMaster?: boolean // Default false
     * }
     */
    static llenarExcel = async (req, res) => {
        try {
            const { respuestasPorEtiqueta, sobrescribirMaster } = req.body;
            if (!respuestasPorEtiqueta || typeof respuestasPorEtiqueta !== 'object') {
                return res.status(400).json({ error: 'Se requieren respuestasPorEtiqueta como objeto' });
            }
            ensureBaseFileExists();
            const { filledPath, filledName, actualizadas, faltantes } = await (0, excelService_1.fillExcelFile)(respuestasPorEtiqueta, true);
            // Opcionalmente, sobrescribir el master (no recomendado por defecto)
            if (sobrescribirMaster === true) {
                const wb = new exceljs_1.default.Workbook();
                await wb.xlsx.readFile(filledPath);
                await wb.xlsx.writeFile(BASE_FILE_PATH);
            }
            const staticPath = `/uploads/${filledName}`;
            const publicUrl = `${req.protocol}://${req.get('host')}${staticPath}`;
            res.json({
                message: 'Hoja de vida generada correctamente',
                archivoBase: BASE_FILENAME,
                hoja: SHEET_NAME,
                actualizadas,
                faltantes,
                urlDescarga: publicUrl,
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ error: error.message || 'Error al llenar el Excel' });
        }
    };
}
exports.ExcelController = ExcelController;
//# sourceMappingURL=ExcelController.js.map