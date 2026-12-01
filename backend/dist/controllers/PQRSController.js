"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPqrsById = exports.getAllPqrs = exports.createPQRS = void 0;
const axios_1 = __importDefault(require("axios"));
const Pqrs_1 = __importDefault(require("../models/Pqrs"));
const emailService_1 = require("../utils/emailService");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const createPQRS = async (req, res) => {
    try {
        const { tipo, nombre, correo, numero, asunto, descripcion } = req.body;
        const archivo = req.file ? req.file.originalname : undefined;
        const archivoUrl = req.file ? req.file.path : undefined;
        const nuevaPQRS = new Pqrs_1.default({
            tipo,
            nombre,
            correo,
            numero,
            asunto,
            descripcion,
            archivo: archivoUrl, // Guarda la URL de Cloudinary
        });
        const htmlContent = `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px; background-color: #f9fafb;">
    <h2 style="color: #179c3c; text-align: center;">Nueva PQRS recibida</h2>
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr>
        <td style="padding: 8px; font-weight: bold; width: 30%;">Tipo:</td>
        <td style="padding: 8px;">${tipo}</td>
      </tr>
      <tr style="background-color: #f1f5f9;">
        <td style="padding: 8px; font-weight: bold;">Nombre:</td>
        <td style="padding: 8px;">${nombre}</td>
      </tr>
      <tr>
        <td style="padding: 8px; font-weight: bold;">Correo:</td>
        <td style="padding: 8px;">${correo}</td>
      </tr>
      <tr style="background-color: #f1f5f9;">
        <td style="padding: 8px; font-weight: bold;">Teléfono:</td>
        <td style="padding: 8px;">${numero}</td>
      </tr>
      <tr>
        <td style="padding: 8px; font-weight: bold;">Asunto:</td>
        <td style="padding: 8px;">${asunto}</td>
      </tr>
      <tr style="background-color: #f1f5f9;">
        <td style="padding: 8px; font-weight: bold; vertical-align: top;">Descripción:</td>
        <td style="padding: 8px;">${descripcion.replace(/\n/g, '<br>')}</td>
      </tr>
    </table>
    <p style="text-align: center; font-size: 12px; color: #6b7280; margin-top: 24px;">
      Este mensaje fue generado automáticamente por la página de SOTRAM.
      Si tienes dudas comunicate al área de sistemas: maicol.antonio@sotramsa.com
    </p>
  </div>
`;
        // Enviar correo
        let attachments = [];
        if (archivo && archivoUrl) {
            try {
                const response = await axios_1.default.get(archivoUrl, { responseType: 'arraybuffer' });
                attachments.push({
                    filename: archivo,
                    content: Buffer.from(response.data, 'binary'),
                });
            }
            catch (err) {
                console.error('Error descargando archivo de Cloudinary:', err);
            }
        }
        const result = await (0, emailService_1.sendEmail)({
            from: process.env.RESEND_FROM || 'maicol.antonio@sotramsa.com',
            to: process.env.PQRS,
            subject: `PQRS - ${asunto}`,
            html: htmlContent,
            attachments,
        });
        await nuevaPQRS.save();
        if (result.ok) {
            res.status(201).json({ message: result.info });
        }
        else {
            console.error('Error al enviar email:', result.error);
            res.status(201).json({ message: 'PQRS recibida, pero falló envío de email', emailSent: false, error: result.error });
        }
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al crear PQRS" });
    }
};
exports.createPQRS = createPQRS;
const getAllPqrs = async (req, res) => {
    try {
        // Obtener parámetros de paginación
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12;
        const skip = (page - 1) * limit;
        // Consultar registros paginados y ordenados por fecha de creación
        const [pqrs, total] = await Promise.all([
            Pqrs_1.default.find()
                .sort({ createdAt: -1 }) // más recientes primero
                .skip(skip)
                .limit(limit),
            Pqrs_1.default.countDocuments()
        ]);
        res.json({
            pqrs, // antes estaba como items
            total,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al obtener PQRS" });
    }
};
exports.getAllPqrs = getAllPqrs;
const getPqrsById = async (req, res) => {
    const { id } = req.params;
    try {
        const pqrs = await Pqrs_1.default.findById(id);
        if (!pqrs) {
            const error = new Error('PQRS no encontrado');
            return res.status(404).json({ error: error.message });
        }
        res.json(pqrs);
    }
    catch (error) {
        console.log(error);
    }
};
exports.getPqrsById = getPqrsById;
//# sourceMappingURL=PQRSController.js.map