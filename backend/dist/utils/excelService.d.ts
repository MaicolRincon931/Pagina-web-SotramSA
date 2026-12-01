export declare function fillExcelFile(respuestasPorEtiqueta: Record<string, string>, fillBlanks?: boolean): Promise<{
    filledPath: string;
    filledName: string;
    actualizadas: number;
    faltantes: string[];
}>;
