"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateJWT = void 0;
// En tu archivo utils/jwt.ts
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const generateJWT = (payload) => {
    const token = jsonwebtoken_1.default.sign({ id: payload.id.toString() }, // Convertir a string aquí
    process.env.JWT_SECRET || 'tu-secret-key', { expiresIn: '50m' });
    return token;
};
exports.generateJWT = generateJWT;
//# sourceMappingURL=jwt.js.map