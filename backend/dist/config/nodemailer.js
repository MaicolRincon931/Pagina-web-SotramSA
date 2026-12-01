"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.transport = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const config = () => {
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const secure = port === 465; // true solo para 465 (SSL). 587 usa STARTTLS.
    return {
        host,
        port,
        secure,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
        // No forzar authMethod; dejar que el servidor negocie (LOGIN/PLAIN)
        // Mejorar compatibilidad con proveedores que requieren STARTTLS en 587
        requireTLS: !secure,
        tls: {
            // Mantener flexibilidad para certificados intermedios/self-signed en algunos proveedores
            rejectUnauthorized: false,
            servername: host,
        },
        // Evitar quedarnos colgados en entorno de producción cuando el proveedor o puerto está bloqueado
        connectionTimeout: 20000, // 20s
        socketTimeout: 20000, // 20s
        // Útil para diagnósticos en producción; puedes desactivar si hace ruido en logs
        debug: true,
        logger: true,
    };
};
exports.transport = nodemailer_1.default.createTransport(config());
//# sourceMappingURL=nodemailer.js.map