import type { Request, Response } from "express";
export declare class RutaController {
    static createRoute: (req: Request, res: Response) => Promise<void>;
    static getAllRoutes: (req: Request, res: Response) => Promise<void>;
    static getRouteById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    static updateRoute: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    static patchRouteState: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    static deleteRoute: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
}
