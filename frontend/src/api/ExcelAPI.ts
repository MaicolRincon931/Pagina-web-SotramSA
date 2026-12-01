import api from "../lib/axios";

export async function listarPreguntas() {
  const { data } = await api.get('/excel/preguntas');
  return data as { preguntas: Array<{ fila: number; etiqueta: string; respuestaActual: string }> };
}

export async function llenarExcel(payload: { respuestasPorEtiqueta: Record<string, string>, sobrescribirMaster?: boolean }) {
  const { data } = await api.post('/excel/llenar', payload, { headers: { 'Content-Type': 'application/json' } });
  return data as { urlDescarga: string, actualizadas: number, faltantes: string[] };
}