"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.enviarSolicitudTrabajo = void 0;
const emailService_1 = require("../utils/emailService");
const excelMapping_1 = require("../utils/excelMapping");
const excelService_1 = require("../utils/excelService");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const enviarSolicitudTrabajo = async (req, res) => {
    try {
        const { nombre, tipoIdentificacion, cedula, telefono, correo, vacante } = req.body;
        const archivo = req.file ? req.file.filename : undefined;
        const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px; background-color: #f9fafb;">
        <h2 style="color: #179c3c; text-align: center;">Nueva Solicitud de Empleo</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px; font-weight: bold; width: 40%;">Nombre completo:</td><td style="padding: 8px;">${nombre}</td></tr>
          <tr style="background-color: #f1f5f9;"><td style="padding: 8px; font-weight: bold;">Tipo de identificación:</td><td style="padding: 8px;">${tipoIdentificacion}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Cédula:</td><td style="padding: 8px;">${cedula}</td></tr>
          <tr style="background-color: #f1f5f9;"><td style="padding: 8px; font-weight: bold;">Teléfono:</td><td style="padding: 8px;">${telefono}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Correo:</td><td style="padding: 8px;">${correo}</td></tr>
          <tr style="background-color: #f1f5f9;"><td style="padding: 8px; font-weight: bold;">Vacante a postular:</td><td style="padding: 8px;">${vacante}</td></tr>
        </table>
        <p style="text-align: center; font-size: 12px; color: #6b7280; margin-top: 24px;">
          Este mensaje fue generado automáticamente por la página de SOTRAM.<br/>
          Si tienes dudas comunícate al área de sistemas: maicol.antonio@sotramsa.com
        </p>
      </div>
    `;
        // Preferir respuestasPorEtiqueta si viene del frontend (mismo mapping que descarga)
        let respuestasPorEtiqueta = null;
        const raw = req.body;
        if (raw.respuestasPorEtiqueta) {
            try {
                respuestasPorEtiqueta = typeof raw.respuestasPorEtiqueta === 'string'
                    ? JSON.parse(raw.respuestasPorEtiqueta)
                    : raw.respuestasPorEtiqueta;
            }
            catch {
                respuestasPorEtiqueta = null;
            }
        }
        // Si no viene, intentar parsear arrays/objetos serializados para no perder datos
        if (!respuestasPorEtiqueta) {
            const parseJSONMaybe = (v) => {
                if (typeof v === 'string') {
                    try {
                        return JSON.parse(v);
                    }
                    catch {
                        return v;
                    }
                }
                return v;
            };
            const body = {
                ...raw,
                hermanos: parseJSONMaybe(raw.hermanos),
                idiomas: parseJSONMaybe(raw.idiomas),
                trayectoriasEmpresasSeleccionadas: parseJSONMaybe(raw.trayectoriasEmpresasSeleccionadas),
                trayectoriasModalidadesSeleccionadas: parseJSONMaybe(raw.trayectoriasModalidadesSeleccionadas),
                experienciasLaborales: parseJSONMaybe(raw.experienciasLaborales),
                referenciasPersonales: parseJSONMaybe(raw.referenciasPersonales),
                referenciaFamiliar: parseJSONMaybe(raw.referenciaFamiliar),
            };
            respuestasPorEtiqueta = (0, excelMapping_1.buildRespuestasPorEtiquetaFromSolicitud)(body);
        }
        // Generar la hoja de vida para adjuntar al correo
        const { filledPath, filledName } = await (0, excelService_1.fillExcelFile)(respuestasPorEtiqueta, true);
        // Intentar enviar correo con manejo de errores mejorado
        const result = await (0, emailService_1.sendEmail)({
            from: process.env.RESEND_FROM || 'maicol.antonio@sotramsa.com',
            to: process.env.SELECCION,
            subject: `Solicitud de Empleo - ${nombre}`,
            html: htmlContent,
            attachments: [
                ...(archivo
                    ? [
                        {
                            filename: archivo,
                            path: `./uploads/${archivo}`,
                        },
                    ]
                    : []),
                {
                    filename: filledName,
                    path: filledPath,
                },
            ],
        });
        if (result.ok) {
            res.status(201).json({
                message: "Solicitud de empleo enviada exitosamente",
                emailSent: true,
                messageId: result.info?.messageId
            });
        }
        else {
            console.error('Error al enviar email:', result.error);
            res.status(201).json({
                message: "Solicitud de empleo recibida. El email no pudo ser enviado pero tu solicitud ha sido registrada.",
                emailSent: false,
                error: result.error || "Error en el servicio de email"
            });
        }
    }
    catch (error) {
        console.error('Error general:', error);
        res.status(500).json({ error: "Error al procesar la solicitud de empleo" });
    }
};
exports.enviarSolicitudTrabajo = enviarSolicitudTrabajo;
//# sourceMappingURL=SolicitudTrabajoController.js.map