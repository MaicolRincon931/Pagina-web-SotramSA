/// <reference types="multer" />
import { Request, Response } from "express";
interface MulterRequest extends Request {
    file?: Express.Multer.File;
}
export declare const enviarSolicitudTrabajo: (req: MulterRequest, res: Response) => Promise<void>;
export {};
