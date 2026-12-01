import type { Request, Response } from "express";
export declare class TrabajoController {
    static createWork: (req: Request, res: Response) => Promise<void>;
    static getAllWorks: (req: Request, res: Response) => Promise<void>;
    static getWorkById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    static updateWork: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    static patchWorkState: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    static deleteWork: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
}
