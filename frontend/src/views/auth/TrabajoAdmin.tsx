import { useRequireAuth } from "../../hooks/useRequireAuth";
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import {FaPlus } from "react-icons/fa"
import { useLocation, useNavigate } from "react-router"
import { getWorks, deleteTrabajo, patchTrabajoActivo } from "../../api/TrabajoAPI"
import TrabajoGrid from "../../components/trabajo/TrabajoGrid";
import ModalTrabajo from "../../components/trabajo/ModalTrabajo";
import { toast } from "react-toastify"

export default function TrabajoAdmin() {
    useRequireAuth();
    const queryClient = useQueryClient();
    const navigate = useNavigate()
    const location = useLocation();
    const [busqueda, setBusqueda] = useState("")
    const { data, isLoading } = useQuery({
        queryKey: ['vacantes'],
        queryFn: getWorks,
    })
    if (isLoading) return 'Cargando...'
    const vacantesFiltradas = data?.filter((vacante) =>
        vacante.titulo.toLocaleLowerCase().includes(busqueda.toLocaleLowerCase()) ||
        vacante.descripcion.toLocaleLowerCase().includes(busqueda.toLocaleLowerCase())
    )
    // Eliminar trabajo
    const handleDelete = async (id: string) => {
            await deleteTrabajo(id);
            toast.success('Vacante eliminada correctamente')
            queryClient.invalidateQueries({ queryKey: ['vacantes'] });
    }
    const queryParams = new URLSearchParams(location.search);
    const editId = queryParams.get("editWork");
    const vacanteToEdit = data?.find(v => v._id === editId);

    return (
        <>
            <section className="min-h-[80vh] bg-gradient-to-b from-[#179c3c]/10 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 flex items-center justify-center py-10 px-2 transition-colors">
                <div className="w-full max-w-5xl mx-auto rounded-3xl shadow-2xl bg-white/95 dark:bg-gray-900/95 border border-[#179c3c]/20 dark:border-[#179c3c]/30 p-6 md:p-12">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[#179c3c] dark:text-[#179c3c] drop-shadow-lg tracking-tight text-center md:text-left">
                            Administrador de Vacantes
                        </h1>
                        <button
                            className="flex items-center gap-2 bg-[#179c3c] hover:bg-[#179c3c]/90 transition-all duration-200 px-6 py-2 rounded-xl text-white font-bold shadow-lg text-lg border-2 border-[#179c3c]/0 hover:border-[#179c3c] scale-100 hover:scale-105 cursor-pointer"
                            onClick={() => navigate(location.pathname + "?newWork=true")}
                        >
                            <FaPlus className="text-base" /> Nueva Vacante
                        </button>
                    </div>
                    {/* Buscador */}
                    <div className="mb-10 max-w-md mx-auto">
                        <input
                            type="text"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            placeholder="Buscar por nombre de la vacante o descripción"
                            className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#179c3c]"
                        />
                    </div>
                    {vacantesFiltradas?.length ? (
                        <TrabajoGrid
                            vacantes={vacantesFiltradas}
                            onDelete={handleDelete}
                            onToggleActivo={async (vacante) => {
                                try {
                                    await patchTrabajoActivo(vacante._id, !vacante.activo);
                                    queryClient.invalidateQueries({ queryKey: ['vacantes'] });
                                } catch (e) {
                                    alert('Error al cambiar el estado');
                                }
                            }}
                        />
                    ) : (
                        <p className="text-center text-gray-500 dark:text-gray-400 mt-10">No hay vacantes registradas</p>
                    )}
                    <ModalTrabajo initialData={vacanteToEdit} isEdit={!!editId} />
                </div>
            </section>
        </>
    )
}
