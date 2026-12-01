
import { viewRoutesSchema, type Ruta, type RutaForm } from '../types';
import api from '../lib/axios';

type RutaApi = {
    formData: RutaForm,
    routeId: Ruta['_id']
}

export async function createRuta(formData: RutaForm) {
    try {
        const { data } = await api.post('/rutas', formData, { withCredentials: true });
        return data;
    } catch (error: any) {
        if (error?.isAxiosError && error.response) {
            throw new Error(error.response.data?.error || 'Error desconocido');
        } else {
            throw new Error('Error inesperado');
        }
    }
}

export async function getRoutes() {
    try {

        const { data } = await api.get('/rutas')
        const response = viewRoutesSchema.safeParse(data)
        if (response.success) {
            return response.data
        }
    } catch (error: any) {
        if (error?.isAxiosError && error.response) {
            throw new Error(error.response.data?.error || 'Error desconocido');
        } else {
            throw new Error('Error inesperado');
        }
    }
}

export async function getRouteById(routeId: Ruta["_id"]): Promise<Ruta> {
  try {
    const url = `/rutas/${routeId}`;
    const { data } = await api.get<Ruta>(url, { withCredentials: true });
    return data;
  } catch (error: any) {
    if (error?.isAxiosError && error.response) {
      throw new Error(error.response.data?.error || "Error desconocido");
    } else {
      throw new Error("Error inesperado");
    }
  }
}

export async function updateRoute({formData, routeId}: Pick<RutaApi, 'formData' | 'routeId' >) {
  try {
    const url = `/rutas/${routeId}`;
    const { data } = await api.put<string>(url, formData, { withCredentials: true });
    return data;
  } catch (error: any) {
    if (error?.isAxiosError && error.response) {
      throw new Error(error.response.data?.error || "Error desconocido");
    } else {
      throw new Error("Error inesperado");
    }
  }
}


export async function deleteRouteById(routeId: Ruta["_id"]): Promise<Ruta> {
  try {
    const { data } = await api.delete<Ruta>(`/rutas/${routeId}`, { withCredentials: true }) 
    return data;
  } catch (error: any) {
    if (error?.isAxiosError && error.response) {
      throw new Error(error.response.data?.error || "Error desconocido");
    } else {
      throw new Error("Error inesperado");
    }
  }
}

export async function updateStateRoute(routeId: Ruta['_id'], currentState: boolean) {
  try {
    const url = `/rutas/${routeId}`;
    const nuevoEstado = !currentState;
    const { data } = await api.patch(url, {
      activo: nuevoEstado,
    }, { withCredentials: true });
    return data;
  } catch (error: any) {
    if (error?.isAxiosError && error.response) {
      throw new Error(error.response.data?.error || "Error desconocido");
    } else {
      throw new Error("Error inesperado");
    }
  }
}