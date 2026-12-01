"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const authenticate = async (req, res, next) => {
    const bearer = req.headers.authorization;
    if (!bearer || !bearer.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'No autorizado' });
    }
    const token = bearer.split(' ')[1];
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        if (typeof decoded === 'object' && decoded.id) {
            const user = await User_1.default.findById(decoded.id).select('_id');
            if (user) {
                req.user = user;
                return next();
            }
            else {
                return res.status(401).json({ error: 'Token no válido' });
            }
        }
        else {
            return res.status(401).json({ error: 'Token no válido' });
        }
    }
    catch (error) {
        return res.status(401).json({ error: 'Token no válido' });
    }
};
exports.authenticate = authenticate;
//# sourceMappingURL=auth.js.map