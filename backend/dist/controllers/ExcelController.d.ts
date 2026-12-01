import type { Request, Response } from 'express';
export declare class ExcelController {
    static listarPreguntas: (_req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    /**
     * Body esperado:
     * {
     *   respuestasPorEtiqueta: { "Nombres": "Juan Pérez", ... },
     *   sobrescribirMaster?: boolean // Default false
     * }
     */
    static llenarExcel: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
}
