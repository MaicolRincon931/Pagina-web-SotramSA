// Enviar solicitud de trabajo con archivo PDF
export async function postSolicitudTrabajo(formData: any, archivo?: File) {
    try {
        const dataToSend = new FormData();
        for (const key in formData) {
            const val = formData[key];
            if (val === undefined || val === null) continue;
            // Si es objeto/array, serializamos a JSON para que el backend pueda parsear
            if (typeof val === 'object' && !(val instanceof File) && !(val instanceof Blob) && !(val instanceof Date)) {
                dataToSend.append(key, JSON.stringify(val));
            } else {
                dataToSend.append(key, val as any);
            }
        }
        if (archivo) {
            dataToSend.append('archivo', archivo);
        }
        const { data } = await api.post('/solicitud-trabajo', dataToSend, {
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
// PATCH para cambiar el estado activo de una vacante
export async function patchTrabajoActivo(id: string, activo: boolean) {
    try {
        const { data } = await api.patch(`/trabajo/${id}`, { activo }, { withCredentials: true });
        return data;
    } catch (error: any) {
        if (error?.isAxiosError && error.response) {
            throw new Error(error.response.data?.error || 'Error desconocido');
        } else {
            throw new Error('Error inesperado');
        }
    }
}
import api from "../lib/axios";
import { viewTrabajoSchema} from "../types";

export async function createTrabajo(formData: any) {
    try {
        const { data } = await api.post('/trabajo', formData, { withCredentials: true });
        return data;
    } catch (error: any) {
        if (error?.isAxiosError && error.response) {
            throw new Error(error.response.data?.error || 'Error desconocido');
        } else {
            throw new Error('Error inesperado');
        }
    }
}

export async function updateTrabajo(formData: any) {
    try {
        const { data } = await api.put(`/trabajo/${formData._id}`, formData, { withCredentials: true });
        return data;
    } catch (error: any) {
        if (error?.isAxiosError && error.response) {
            throw new Error(error.response.data?.error || 'Error desconocido');
        } else {
            throw new Error('Error inesperado');
        }
    }
}

export async function deleteTrabajo(id: string) {
    try {
        const { data } = await api.delete(`/trabajo/${id}`, { withCredentials: true });
        return data;
    } catch (error: any) {
        if (error?.isAxiosError && error.response) {
            throw new Error(error.response.data?.error || 'Error desconocido');
        } else {
            throw new Error('Error inesperado');
        }
    }
}

export async function getWorks() {
    try {

        const { data } = await api.get('/trabajo')
        const response = viewTrabajoSchema.safeParse(data)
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

