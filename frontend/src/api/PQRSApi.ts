import api from '../lib/axios';
import { viewPQRSSchema, type PQRS, type Pqrs, type PQRSForm, type PqrsResponse } from '../types';

export async function postPQRS(formData: PQRSForm, archivo?: File) {
    try {
        const dataToSend = new FormData();

        // Añadir campos del formulario
        for (const key in formData) {
            dataToSend.append(key, formData[key as keyof PQRSForm]);
        }

        // Si hay archivo, lo añadimos
        if (archivo) {
            dataToSend.append('archivo', archivo);
        }

        const { data } = await api.post('/pqrs', dataToSend, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            withCredentials: true
        });

        return data;
    } catch (error: any) {
        if (error?.isAxiosError && error.response) {
            throw new Error(error.response.data?.error || 'Error desconocido');
        } else {
            throw new Error('Error inesperado');
        }
    }
}


export async function getPqrs(page = 1, limit = 12): Promise<PqrsResponse> {
  try {
    const { data } = await api.get("/pqrs", {
      params: { page, limit }
    });

    const response = viewPQRSSchema.safeParse(data);
    if (response.success) {
      return response.data;
    } else {
      throw new Error("Error al validar los datos del servidor");
    }
  } catch (error: any) {
    throw new Error(error?.response?.data?.error || "Error al cargar PQRS");
  }
}


export async function getPqrsById(pqrsId: Pqrs['_id']): Promise<PQRS> {
  try{
    const url = `/pqrs/${pqrsId}`
    const { data } = await api.get<PQRS>(url)
    return data

  }catch (error: any) {
    if (error?.isAxiosError && error.response) {
      throw new Error(error.response.data?.error || "Error desconocido");
    } else {
      throw new Error("Error inesperado");
    }
  }
}