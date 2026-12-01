"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.storageV = exports.storageVacantes = exports.storageLogo = exports.storagePQRS = void 0;
const cloudinary_1 = require("cloudinary");
const multer_storage_cloudinary_1 = require("multer-storage-cloudinary");
const dotenv_1 = __importDefault(require("dotenv"));
// Storage para PQRS (permite imágenes y PDFs)
exports.storagePQRS = new multer_storage_cloudinary_1.CloudinaryStorage({
    cloudinary: cloudinary_1.v2,
    params: async (req, file) => {
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(2, 8);
        const originalName = file.originalname.split('.')[0];
        const fileExtension = file.mimetype.split('/')[1];
        return {
            folder: 'sotram/pqrs',
            public_id: `${originalName}_${timestamp}_${randomString}`,
            format: fileExtension === 'svg+xml' ? 'svg' : fileExtension,
            resource_type: 'auto',
        };
    },
});
dotenv_1.default.config();
// Validar variables de entorno
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    console.error('❌ Error: Faltan variables de entorno de Cloudinary');
    console.log('Variables requeridas: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET');
    process.exit(1);
}
console.log('🔧 Configurando Cloudinary con cloud_name:', process.env.CLOUDINARY_CLOUD_NAME);
cloudinary_1.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true, // Usar HTTPS
});
// Verificar conexión con Cloudinary
cloudinary_1.v2.api.ping()
    .then(() => console.log('✅ Conexión con Cloudinary exitosa'))
    .catch(err => console.error('❌ Error conectando con Cloudinary:', err));
// Storage para logos (usado por multer)
exports.storageLogo = new multer_storage_cloudinary_1.CloudinaryStorage({
    cloudinary: cloudinary_1.v2,
    params: async (req, file) => {
        console.log('📤 Configurando parámetros de subida para:', file.originalname);
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(2, 8);
        const originalName = file.originalname.split('.')[0];
        const fileExtension = file.mimetype.split('/')[1];
        const params = {
            folder: 'sotram',
            public_id: `${originalName}_${timestamp}_${randomString}`,
            format: fileExtension === 'svg+xml' ? 'svg' : fileExtension,
            resource_type: 'auto',
            transformation: [
                {
                    width: 600,
                    height: 600,
                    crop: 'limit',
                    quality: 'auto:good'
                }
            ]
        };
        console.log('📋 Parámetros de subida:', params);
        return params;
    }
});
// Storage para vacantes
exports.storageVacantes = new multer_storage_cloudinary_1.CloudinaryStorage({
    cloudinary: cloudinary_1.v2,
    params: async (req, file) => {
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(2, 8);
        const originalName = file.originalname.split('.')[0];
        const fileExtension = file.mimetype.split('/')[1];
        return {
            folder: 'sotram/vacantes',
            public_id: `${originalName}_${timestamp}_${randomString}`,
            format: fileExtension === 'svg+xml' ? 'svg' : fileExtension,
            resource_type: 'auto',
            transformation: [
                {
                    width: 1200,
                    height: 800,
                    crop: 'limit',
                    quality: 'auto:good'
                }
            ]
        };
    }
});
// Storage genérico
exports.storageV = new multer_storage_cloudinary_1.CloudinaryStorage({
    cloudinary: cloudinary_1.v2,
    params: async (req, file) => {
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(2, 8);
        const originalName = file.originalname.split('.')[0];
        const fileExtension = file.mimetype.split('/')[1];
        return {
            folder: 'sotram',
            public_id: `${originalName}_${timestamp}_${randomString}`,
            format: fileExtension === 'svg+xml' ? 'svg' : fileExtension,
            resource_type: 'auto',
            transformation: [
                {
                    width: 800,
                    height: 800,
                    crop: 'limit',
                    quality: 'auto:good',
                },
            ],
        };
    },
});
exports.default = cloudinary_1.v2;
//# sourceMappingURL=cloudinary.js.map