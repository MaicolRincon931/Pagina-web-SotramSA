"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RutaController = void 0;
const Ruta_1 = __importDefault(require("../models/Ruta"));
class RutaController {
    static createRoute = async (req, res) => {
        const ruta = new Ruta_1.default(req.body);
        try {
            await ruta.save();
            res.send('La ruta ha sido registrada');
        }
        catch (error) {
            console.log(error);
        }
    };
    static getAllRoutes = async (req, res) => {
        try {
            const routes = await Ruta_1.default.find({});
            res.json(routes);
        }
        catch (error) {
            console.log(error);
        }
    };
    static getRouteById = async (req, res) => {
        const { id } = req.params;
        try {
            const route = await Ruta_1.default.findById(id);
            if (!route) {
                const error = new Error('Ruta no encontrada');
                return res.status(404).json({ error: error.message });
            }
            res.json(route);
        }
        catch (error) {
            console.log(error);
        }
    };
    static updateRoute = async (req, res) => {
        const { id } = req.params;
        try {
            const route = await Ruta_1.default.findByIdAndUpdate(id, req.body);
            if (!route) {
                const error = new Error('Ruta no encontrada');
                return res.status(404).json({ error: error.message });
            }
            await route.save();
            res.json('Ruta actualizada');
        }
        catch (error) {
            console.log(error);
        }
    };
    static patchRouteState = async (req, res) => {
        const { id } = req.params;
        const { activo } = req.body;
        try {
            const route = await Ruta_1.default.findByIdAndUpdate(id, { activo }, { new: true } // para que devuelva el documento actualizado
            );
            if (!route) {
                return res.status(404).json({ error: 'Ruta no encontrada' });
            }
            res.json({
                message: 'Estado actualizado correctamente',
                trabajo: route,
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al actualizar el estado' });
        }
    };
    static deleteRoute = async (req, res) => {
        const { id } = req.params;
        try {
            const route = await Ruta_1.default.findById(id);
            if (!route) {
                return res.status(404).json({ error: "Ruta no encontrada" });
            }
            await route.deleteOne();
            res.json({ message: "Ruta eliminada correctamente" });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ error: "Error al eliminar la ruta" });
        }
    };
}
exports.RutaController = RutaController;
//# sourceMappingURL=RutaController.js.map