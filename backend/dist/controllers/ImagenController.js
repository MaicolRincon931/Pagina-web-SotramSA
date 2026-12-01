"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.subirImagen = void 0;
const subirImagen = async (req, res) => {
    try {
        // @ts-ignore
        const file = req.file;
        if (!file) {
            return res.status(400).json({ error: 'No se subió ninguna imagen' });
        }
        res.json({
            message: 'Imagen subida correctamente',
            url: file.path, // ✅ URL pública de Cloudinary
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al subir la imagen' });
    }
};
exports.subirImagen = subirImagen;
//# sourceMappingURL=ImagenController.js.map