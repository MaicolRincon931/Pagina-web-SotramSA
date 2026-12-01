"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const fs_1 = __importDefault(require("fs"));
const resend_1 = require("resend");
async function sendEmail({ from, to, subject, html, attachments = [] }) {
    // Envío EXCLUSIVO vía Resend (sin fallback SMTP)
    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
        return { ok: false, error: 'RESEND_API_KEY no configurada en el servidor.' };
    }
    try {
        const resend = new resend_1.Resend(resendApiKey);
        const resendFrom = process.env.RESEND_FROM || from;
        const resendAttachments = attachments.map(att => {
            if (att.content) {
                return { filename: att.filename, content: att.content };
            }
            if (att.path) {
                const buffer = fs_1.default.readFileSync(att.path);
                return { filename: att.filename, content: buffer };
            }
            return { filename: att.filename || 'adjunto', content: Buffer.from('') };
        });
        const { data, error } = await resend.emails.send({
            from: resendFrom,
            to: Array.isArray(to) ? to : [to],
            subject,
            html,
            attachments: resendAttachments,
        });
        if (error) {
            console.error('⚠️  Resend error:', error);
            return { ok: false, error: error?.message || 'Error al enviar con Resend' };
        }
        console.log('✉️  Email enviado via Resend:', data?.id);
        return { ok: true, info: data };
    }
    catch (err) {
        console.error('⚠️  Excepción usando Resend:', err?.message || err);
        return { ok: false, error: err?.message || 'Excepción al usar Resend' };
    }
}
exports.sendEmail = sendEmail;
//# sourceMappingURL=emailService.js.map