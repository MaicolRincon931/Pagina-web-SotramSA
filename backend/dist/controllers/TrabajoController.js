"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrabajoController = void 0;
const Trabajo_1 = __importDefault(require("../models/Trabajo"));
class TrabajoController {
    static createWork = async (req, res) => {
        const trabajo = new Trabajo_1.default(req.body);
        try {
            await trabajo.save();
            res.send('La vacante ha sido registrada');
        }
        catch (error) {
            console.log(error);
        }
    };
    static getAllWorks = async (req, res) => {
        try {
            const works = await Trabajo_1.default.find({});
            res.json(works);
        }
        catch (error) {
            console.log(error);
        }
    };
    static getWorkById = async (req, res) => {
        const { id } = req.params;
        try {
            const work = await Trabajo_1.default.findById(id);
            if (!work) {
                const error = new Error('Vacante no encontrada');
                return res.status(404).json({ error: error.message });
            }
            res.json(work);
        }
        catch (error) {
            console.log(error);
        }
    };
    static updateWork = async (req, res) => {
        const { id } = req.params;
        try {
            const work = await Trabajo_1.default.findByIdAndUpdate(id, req.body);
            if (!work) {
                const error = new Error('Información no encontrada');
                return res.status(404).json({ error: error.message });
            }
            await work.save();
            res.json('Vacante actualizada');
        }
        catch (error) {
            console.log(error);
        }
    };
    static patchWorkState = async (req, res) => {
        const { id } = req.params;
        const { activo } = req.body;
        try {
            const work = await Trabajo_1.default.findByIdAndUpdate(id, { activo }, { new: true } // para que devuelva el documento actualizado
            );
            if (!work) {
                return res.status(404).json({ error: 'Vacante no encontrada' });
            }
            res.json({
                message: 'Estado actualizado correctamente',
                trabajo: work,
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al actualizar el estado' });
        }
    };
    static deleteWork = async (req, res) => {
        const { id } = req.params;
        try {
            const work = await Trabajo_1.default.findByIdAndDelete(id);
            if (!work) {
                return res.status(404).json({ error: 'Vacante no encontrada' });
            }
            res.json({ message: 'Vacante eliminada' });
        }
        catch (error) {
            res.status(500).json({ error: 'Error al eliminar la vacante' });
        }
    };
}
exports.TrabajoController = TrabajoController;
//# sourceMappingURL=TrabajoController.js.map