import type { Request, Response } from "express";
export declare class AuthController {
    static createAccount: (req: Request, res: Response) => Promise<void>;
    static login: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    static logout: (_req: Request, res: Response) => void;
    static check: (req: Request, res: Response) => void;
}
