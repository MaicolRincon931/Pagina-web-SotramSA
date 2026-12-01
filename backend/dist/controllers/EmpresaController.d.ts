import type { Request, Response } from "express";
export declare class EmpresaController {
    static createData: (req: Request, res: Response) => Promise<void>;
    static getAllEmpresa: (req: Request, res: Response) => Promise<void>;
    static getAllEmpresaById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    static updateDataEmpresa: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    static deleteDataById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
}
