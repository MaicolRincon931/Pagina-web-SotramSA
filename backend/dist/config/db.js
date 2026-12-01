"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const colors_1 = __importDefault(require("colors"));
const node_process_1 = require("node:process");
//Conexión a la base de datos
const connectDB = async () => {
    try {
        const connection = await mongoose_1.default.connect(process.env.DATABASE_URL);
        //Obteniendo la url de conexión
        const url = `${connection.connection.host}:${connection.connection.port}`;
        console.log(colors_1.default.cyan.bold(`Mongo DB conectado en: ${url}`));
    }
    catch (error) {
        console.log(colors_1.default.red.bold('❌ Error al conectar Mongo DB:'));
        console.error(error.message); // muestra el mensaje real
        (0, node_process_1.exit)(1);
    }
};
exports.connectDB = connectDB;
//# sourceMappingURL=db.js.map