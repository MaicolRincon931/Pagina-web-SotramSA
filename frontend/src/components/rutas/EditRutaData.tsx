import { useQuery } from "@tanstack/react-query";
import { useLocation } from "react-router";
import { getRouteById } from "../../api/RutaAPI";
import EditModalRuta from "./EditModalRuta";

export default function EditRutaData() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const editRouteId = queryParams.get("editRoute");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["route", editRouteId],
    queryFn: () => getRouteById(editRouteId!),
    enabled: !!editRouteId, // Previene que se ejecute sin ID
  });

  if (!editRouteId) return null;
  if (isLoading) return <p className="text-center text-slate-600">Cargando...</p>;
  if (isError || !data) return <p className="text-center text-red-600">Error al cargar la ruta.</p>;

  return <EditModalRuta data={data} routeId= {editRouteId} />;
}
