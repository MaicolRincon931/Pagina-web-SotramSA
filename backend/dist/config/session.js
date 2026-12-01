"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sessionMiddleware = void 0;
const express_session_1 = __importDefault(require("express-session"));
const connect_mongo_1 = __importDefault(require("connect-mongo"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
function sessionMiddleware() {
    const isProduction = process.env.NODE_ENV === 'production';
    return (0, express_session_1.default)({
        secret: process.env.SESSION_SECRET || 'sotramsecret',
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: isProduction, // Solo true en producción (HTTPS)
            sameSite: isProduction ? 'none' : 'lax', // 'none' en prod, 'lax' en dev
            maxAge: 1000 * 60 * 60 * 24, // 1 día
        },
        store: connect_mongo_1.default.create({
            mongoUrl: process.env.DATABASE_URL,
            collectionName: 'sessions',
        }),
    });
}
exports.sessionMiddleware = sessionMiddleware;
//# sourceMappingURL=session.js.map