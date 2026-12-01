import { useRequireAuth } from "../../hooks/useRequireAuth";
import { useState } from "react";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";
import RutaModel from "../../components/rutas/ModalRuta";
import { useNavigate } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteRouteById, getRoutes, updateStateRoute } from "../../api/RutaAPI";
import EditRutaData from "../../components/rutas/EditRutaData";
import { toast } from "react-toastify";
import type { Ruta } from "../../types";

export default function RutaAdmin() {
  useRequireAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [busqueda, setBusqueda] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["routes"],
    queryFn: getRoutes,
  });

  const { mutate } = useMutation({
    mutationFn: deleteRouteById,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["routes"],
      });
      toast.success("Ruta eliminada correctamente");
    },
  });

  const editState = useMutation({
    mutationFn: ({ routeId, currentState }: { routeId: Ruta["_id"]; currentState: boolean }) =>
      updateStateRoute(routeId, currentState),
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["routes"],
      });
      toast.success("Estado de ruta actualizado");
    },
  });

  const handleEditState = (rutaId: Ruta["_id"], estadoActual: boolean) => {
    editState.mutate({ routeId: rutaId, currentState: estadoActual });
  };

  if (isLoading) return "Cargando...";



  // Agrupa rutas por compañia
  const agruparPorCompania = (rutas: Ruta[]) => {
    return rutas.reduce((acc, ruta) => {
      const compania = ruta.compañia || "SIN COMPAÑÍA";
      if (!acc[compania]) acc[compania] = [];
      acc[compania].push(ruta);
      return acc;
    }, {} as Record<string, Ruta[]>);
  };

  // Filtro mejorado
  const rutasFiltradas = data?.filter((ruta) => {
    const texto = `${ruta.salida} ${ruta.destino} ${ruta.compañia}`.toLowerCase();
    return busqueda
      .toLowerCase()
      .split(" ")
      .every((palabra) => texto.includes(palabra));
  }) ?? [];

  const rutasPorCompania = agruparPorCompania(rutasFiltradas);


  return (
    <>
      <section className="min-h-[80vh] bg-gradient-to-b from-[#179c3c]/5 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 py-12 px-4">
  <div className="max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
      <h1 className="text-4xl font-bold text-[#179c3c] dark:text-green-300 drop-shadow tracking-tight">
        Administrar Rutas
      </h1>
      <button
        onClick={() => navigate(location.pathname + "?newRoute=true")}
        className="flex items-center gap-2 bg-[#179c3c] hover:bg-green-800 text-white px-4 py-2 rounded-xl shadow-md font-semibold text-lg transition-all border border-[#179c3c]/20 hover:border-[#179c3c]"
      >
        <FaPlus /> Nueva Ruta
      </button>
    </div>

    {/* Buscador */}
    <div className="mb-12 max-w-md mx-auto">
      <input
        type="text"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Buscar por ciudad o compañía..."
        className="w-full px-4 py-3 rounded-xl border border-[#179c3c]/30 dark:border-[#179c3c]/50 bg-white dark:bg-gray-900 text-gray-800 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#179c3c]"
      />
    </div>

    {/* Rutas agrupadas */}
    {Object.keys(rutasPorCompania).length > 0 ? (
      Object.entries(rutasPorCompania).map(([compania, rutas]) => (
        <div key={compania} className="mb-14">
          <h2 className="text-2xl font-bold text-[#179c3c] dark:text-green-300 uppercase tracking-wide mb-6 border-b border-[#179c3c]/20 pb-1">
            {compania}
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {rutas.map((ruta) => (
              <div
                key={ruta._id}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group relative"
              >
                <h3 className="text-lg font-semibold text-[#179c3c] mb-1 group-hover:underline">
                  {ruta.salida} <span className="text-gray-400">→</span> {ruta.destino}
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400">{ruta.horario}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Compañía: <span className="font-medium">{ruta.compañia}</span>
                </p>

                <p className="text-lg font-extrabold text-gray-800 dark:text-white mt-2">
                  COP ${ruta.tarifa.toLocaleString("es-CO")}
                </p>

                {/* Acciones */}
                <div className="mt-4 flex justify-between items-center">
                  <label className="flex items-center gap-1 text-sm">
                    <span className="text-gray-700 dark:text-gray-300">{ruta.activo ? "Activa" : "Inactiva"}</span>
                    <div className="relative">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={ruta.activo}
                        onChange={() => handleEditState(ruta._id, ruta.activo)}
                      />
                      <div className="w-10 h-5 bg-gray-300 peer-checked:bg-[#179c3c] rounded-full transition-colors"></div>
                      <div className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow peer-checked:translate-x-5 transform transition"></div>
                    </div>
                  </label>

                  <div className="flex gap-3 text-xl">
                    <button
                      onClick={() => navigate(location.pathname + `?editRoute=${ruta._id}`)}
                      className="text-[#179c3c] hover:text-green-800 transition-colors"
                      title="Editar"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => mutate(ruta._id)}
                      className="text-red-600 hover:text-red-800 transition-colors"
                      title="Eliminar"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))
    ) : (
      <p className="text-center text-gray-500 dark:text-gray-300 mt-10">No hay rutas disponibles.</p>
    )}
  </div>

  <RutaModel />
  <EditRutaData />
</section>


      <RutaModel />
      <EditRutaData />
    </>
  );
}
