"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const User_1 = __importDefault(require("../models/User"));
const jwt_1 = require("../utils/jwt");
class AuthController {
    static createAccount = async (req, res) => {
        try {
            const user = new User_1.default(req.body);
            await user.save();
            res.send('Cuenta creada');
        }
        catch (error) {
            res.status(500).json({ error: 'Hubo un error' });
        }
    };
    static login = async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await User_1.default.findOne({ email });
            if (!user) {
                return res.status(401).json({ error: 'Usuario no encontrado' });
            }
            // Comparar contraseñas directamente (sin bcrypt)
            if (user.password !== password) {
                return res.status(401).json({ error: 'Contraseña incorrecta' });
            }
            // Convertir ObjectId a string
            const token = (0, jwt_1.generateJWT)({ id: user._id.toString() });
            res.json({ token });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({ error: 'Hubo un error en el servidor' });
        }
    };
    static logout = (_req, res) => {
        res.json({ message: 'Sesión cerrada' });
    };
    static check = (req, res) => {
        res.json({ logged: true });
    };
}
exports.AuthController = AuthController;
//# sourceMappingURL=AuthController.js.map