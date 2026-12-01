import api from "../lib/axios";

import type { EmpresaType } from "../views/auth/NosotrosAdmin";

export async function getNosotros(): Promise<EmpresaType> {
    try {
        const { data } = await api.get<EmpresaType>('/empresa')
        return data

    } catch (error: any) {
        if (error?.isAxiosError && error.response) {
            throw new Error(error.response.data?.error || 'Error desconocido');
        } else {
            throw new Error('Error inesperado');
        }
    }
}


export async function updateNosotros(formData: FormData) {
    try {

        const empresa = await getNosotros();

        const { data } = await api.put<string>(`/empresa/${empresa._id}`, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
    
        });
        return data;
    } catch (error: any) {
        if (error?.isAxiosError && error.response) {
            throw new Error(error.response.data?.error || "Error desconocido");
        } else {
            throw new Error("Error inesperado");
        }
    }
}