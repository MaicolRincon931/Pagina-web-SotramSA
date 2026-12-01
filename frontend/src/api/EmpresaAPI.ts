import api from '../lib/axios';
import { empresaSchema } from '../types';

export async function getEmpresa() {
  const { data } = await api.get('/empresa');
  // Validar con zod
  const result = empresaSchema.safeParse(data);
  if (result.success) return result.data;
  throw new Error('Error al obtener la información de la empresa');
}
