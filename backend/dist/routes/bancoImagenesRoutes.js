"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const cloudinary_1 = __importDefault(require("../config/cloudinary"));
const router = express_1.default.Router();
// middleware/uploadVacantes.ts
const cloudinary_2 = require("../config/cloudinary");
const uploadVacantes = (0, multer_1.default)({
    storage: cloudinary_2.storageVacantes,
    limits: { fileSize: 5 * 1024 * 1024 },
});
// ✅ SUBIR imagen directamente a Cloudinary (sotram/vacantes)
router.post('/', uploadVacantes.single('file'), async (req, res) => {
    try {
        const file = req.file;
        if (!file) {
            return res.status(400).json({ error: 'No se recibió ningún archivo' });
        }
        return res.status(200).json({
            message: 'Imagen subida correctamente a Cloudinary',
            file: {
                url: file.path,
                public_id: file.filename,
            },
        });
    }
    catch (error) {
        console.error('❌ Error al subir imagen:', error);
        return res.status(500).json({
            error: 'Error al subir imagen',
            message: error instanceof Error ? error.message : 'Error desconocido',
        });
    }
});
// ✅ LISTAR imágenes de la carpeta "sotram" en Cloudinary
router.get('/', async (req, res) => {
    try {
        console.log('📋 Listando imágenes de Cloudinary...');
        const result = await cloudinary_1.default.api.resources({
            type: 'upload',
            prefix: 'sotram/vacantes',
            max_results: 100,
        });
        const imagenes = result.resources.map((img) => ({
            url: img.secure_url,
            public_id: img.public_id,
            created_at: img.created_at,
            format: img.format,
            width: img.width,
            height: img.height,
            bytes: img.bytes
        }));
        console.log(`✅ ${imagenes.length} imágenes encontradas`);
        res.json({ imagenes });
    }
    catch (err) {
        console.error('❌ Error al listar imágenes:', err);
        res.status(500).json({
            error: 'No se pudieron listar las imágenes',
            details: err instanceof Error ? err.message : 'Error desconocido'
        });
    }
});
// ✅ ELIMINAR una imagen por su public_id
router.delete('/:public_id', async (req, res) => {
    const publicId = decodeURIComponent(req.params.public_id);
    try {
        console.log('🗑️ Eliminando imagen:', publicId);
        const result = await cloudinary_1.default.uploader.destroy(publicId);
        if (result.result !== 'ok') {
            console.error('❌ Cloudinary no pudo eliminar:', result);
            return res.status(404).json({
                error: 'No se pudo eliminar la imagen',
                details: result
            });
        }
        console.log('✅ Imagen eliminada exitosamente');
        res.json({
            message: 'Imagen eliminada correctamente',
            result
        });
    }
    catch (error) {
        console.error('❌ Error al eliminar imagen:', error);
        res.status(500).json({
            error: 'No se pudo eliminar la imagen',
            details: error instanceof Error ? error.message : 'Error desconocido'
        });
    }
});
exports.default = router;
//# sourceMappingURL=bancoImagenesRoutes.js.map