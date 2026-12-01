"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const emailService_1 = require("../utils/emailService");
const router = (0, express_1.Router)();
// POST /api/test-email
// body: { to: string, subject?: string, html?: string }
router.post('/', async (req, res) => {
    const { to, subject, html } = req.body || {};
    if (!to || typeof to !== 'string') {
        return res.status(400).json({
            ok: false,
            error: 'Falta el parámetro "to" (correo de destino)'
        });
    }
    const from = process.env.RESEND_FROM || 'maicol.antonio@sotramsa.com';
    const emailSubject = subject || 'Prueba de envío con Resend';
    const emailHtml = html || '<p>Este es un correo de prueba enviado desde el backend.</p>';
    const result = await (0, emailService_1.sendEmail)({ from, to, subject: emailSubject, html: emailHtml });
    if (result.ok) {
        return res.status(200).json({ ok: true, info: result.info });
    }
    return res.status(500).json({ ok: false, error: result.error });
});
exports.default = router;
//# sourceMappingURL=testEmailRoutes.js.map