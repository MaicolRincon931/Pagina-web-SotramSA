"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fillExcelFile = void 0;
const exceljs_1 = __importDefault(require("exceljs"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const UPLOADS_DIR = path_1.default.join(__dirname, '../../uploads');
const BASE_FILE_NAME = 'hoja de vida SOTRAM S.xlsx';
const BASE_FILE_PATH = path_1.default.join(UPLOADS_DIR, BASE_FILE_NAME);
const SHEET_NAME = 'Datos';
function normalizeLabel(label) {
    return (label || '')
        .toString()
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .replace(/\s+/g, ' ');
}
function formatFechaDDMMYYYY(input) {
    const v = (input ?? '').toString().trim();
    if (!v)
        return '';
    // dd/MM/yyyy
    const ddmmyyyy = /^([0-3]?\d)[/.-]([01]?\d)[/.-](\d{4})$/;
    const yyyymmdd = /^(\d{4})[-/.]([01]?\d)[-/.]([0-3]?\d)$/;
    if (ddmmyyyy.test(v))
        return v.replace(/[.-]/g, '/');
    if (yyyymmdd.test(v)) {
        const m = v.match(yyyymmdd);
        const yyyy = m[1], mm = m[2].padStart(2, '0'), dd = m[3].padStart(2, '0');
        return `${dd}/${mm}/${yyyy}`;
    }
    const d = new Date(v);
    if (!isNaN(d.getTime())) {
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = String(d.getFullYear());
        return `${dd}/${mm}/${yyyy}`;
    }
    return v; // fallback
}
function toUpperValue(value) {
    return (value ?? '').toString().toUpperCase();
}
async function fillExcelFile(respuestasPorEtiqueta, fillBlanks = true) {
    if (!fs_1.default.existsSync(BASE_FILE_PATH)) {
        throw new Error(`Archivo base no encontrado: ${BASE_FILE_PATH}`);
    }
    const workbook = new exceljs_1.default.Workbook();
    await workbook.xlsx.readFile(BASE_FILE_PATH);
    const worksheet = workbook.getWorksheet(SHEET_NAME);
    if (!worksheet)
        throw new Error(`Hoja '${SHEET_NAME}' no encontrada en base`);
    let actualizadas = 0;
    const etiquetasCoincidentes = new Set();
    // Normalizar las claves de respuestas una sola vez
    const normRespuestas = {};
    Object.entries(respuestasPorEtiqueta || {}).forEach(([k, v]) => {
        normRespuestas[normalizeLabel(k)] = v ?? '';
    });
    worksheet.eachRow((row, rowNumber) => {
        const etiqueta = normalizeLabel(row.getCell(1).text);
        if (!etiqueta)
            return;
        let valor = normRespuestas[etiqueta];
        // Formatear fechas si aplica
        if (etiqueta.includes('fecha')) {
            valor = formatFechaDDMMYYYY(valor);
        }
        const cell = worksheet.getCell(rowNumber, 2);
        if (valor !== undefined && valor !== null) {
            cell.value = toUpperValue(valor);
            etiquetasCoincidentes.add(etiqueta);
            actualizadas++;
        }
        else if (fillBlanks) {
            cell.value = ' ';
        }
    });
    const faltantes = Object.keys(respuestasPorEtiqueta).filter((k) => !etiquetasCoincidentes.has(normalizeLabel(k)));
    const filledName = `hoja_de_vida_llena_${Date.now()}.xlsx`;
    const filledPath = path_1.default.join(UPLOADS_DIR, filledName);
    await workbook.xlsx.writeFile(filledPath);
    return { filledPath, filledName, actualizadas, faltantes };
}
exports.fillExcelFile = fillExcelFile;
//# sourceMappingURL=excelService.js.map