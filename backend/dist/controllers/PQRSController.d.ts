/// <reference types="multer" />
import { Request, Response } from "express";
interface MulterRequest extends Request {
    file?: Express.Multer.File;
}
export declare const createPQRS: (req: MulterRequest, res: Response) => Promise<void>;
export declare const getAllPqrs: (req: Request, res: Response) => Promise<void>;
export declare const getPqrsById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export {};
