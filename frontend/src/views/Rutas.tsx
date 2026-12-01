
import { useQuery } from "@tanstack/react-query";
import { getRoutes } from "../api/RutaAPI";
import { useState } from "react";
import { FaBus } from 'react-icons/fa';
import { FaArrowRightArrowLeft } from "react-icons/fa6";

export default function Rutas() {
  const [busqueda, setBusqueda] = useState("");
  const { data: rutas=[], isLoading } = useQuery({
    queryKey: ["rutas"],
    queryFn: getRoutes,
  });

  // Normaliza texto eliminando tildes y pasándolo a minúsculas
  const normalizar = (texto: string) =>
    texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  // Filtra rutas activas por palabras clave en salida, destino o compañia
  const rutasFiltradas = (rutas || [])
    .filter((ruta) => ruta.activo)
    .filter((ruta) => {
      const textoRuta = `${ruta.salida} ${ruta.destino} ${ruta.compañia}`;
      return normalizar(busqueda)
        .split(" ")
        .every((palabra) => normalizar(textoRuta).includes(palabra));
    });

  // Agrupa rutas filtradas por compañia
  const rutasPorCompania = rutasFiltradas.reduce((acc, ruta) => {
    const compania = ruta.compañia || "SIN COMPAÑÍA";
    if (!acc[compania]) acc[compania] = [];
    acc[compania].push(ruta);
    return acc;
  }, {} as Record<string, typeof rutas>);


  if (isLoading) {
    return (
      <section className="bg-gradient-to-b from-white via-green-50 to-gray-100 dark:from-gray-900 dark:via-green-950 dark:to-gray-900 py-16 px-6 md:px-12 transition-colors">
        <div className="max-w-7xl mx-auto text-center mb-10 fade-in">
          <h2 className="text-4xl font-extrabold text-[#179c3c] dark:text-green-300 mb-3 drop-shadow-lg">Rutas Disponibles</h2>
          <p className="text-gray-600 dark:text-gray-300">Cargando rutas...</p>
        </div>
      </section>
    );
  }




  return (
    <section className="bg-gradient-to-b from-white via-green-50 to-gray-100 dark:from-gray-900 dark:via-green-950 dark:to-gray-900 py-12 px-4 md:px-8 transition-colors min-h-screen">
      <div className="max-w-4xl mx-auto text-center mb-8 fade-in">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#179c3c] dark:text-green-300 mb-2 drop-shadow-lg">Rutas Disponibles</h2>
        <p className="text-gray-600 dark:text-gray-300">Consulta nuestras rutas por destino o punto de partida.</p>
        <div className="mt-6 max-w-md mx-auto">
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por origen o destino..."
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 glass dark:glass-dark text-gray-900 dark:text-white shadow-lg focus:outline-none focus:ring-2 focus:ring-[#179c3c] transition-all duration-300"
          />
        </div>
      </div>

      {Object.keys(rutasPorCompania).length > 0 ? (
        Object.entries(rutasPorCompania).map(([compania, rutas]) => (
          <div key={compania} className="mb-12 fade-in">
            <h3 className="text-xl md:text-2xl font-extrabold text-[#179c3c] dark:text-green-300 mb-4 text-left border-b-2 border-[#179c3c]/20 pb-2 max-w-6xl mx-auto px-2">
              {compania}
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
      
              {rutas.map((ruta) => (
                <div
                  key={ruta._id}
                  className="rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-800 glass dark:glass-dark group transition-all duration-300 hover:scale-[1.03] hover:shadow-green-200 dark:hover:shadow-green-900 hover:border-[#179c3c] flex flex-col md:flex-row items-center md:items-stretch fade-in"
                >
                  <div className="flex-1 p-5 flex flex-col gap-2 justify-center">
                    
                    <div className="flex items-center gap-3 mb-1">
                     
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{ruta.salida}</span>
                      <FaArrowRightArrowLeft className="text-gray-400 text-sm animate-pulse" />
                       <FaBus className="text-[#179c3c] dark:text-green-300 text-2xl animate-bounce" />
                      
                        <FaArrowRightArrowLeft className="text-gray-400 text-sm animate-pulse"/>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{ruta.destino}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600 dark:text-gray-300 text-sm">{ruta.horario}</span>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center items-end bg-gray-50 dark:bg-gray-800 px-6 py-4 min-w-[120px] md:min-w-[160px] rounded-xl shadow-inner">
                    <span className="text-2xl font-extrabold text-[#179c3c] dark:text-green-300">${ruta.tarifa.toLocaleString('es-CO')}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">COP</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          
          
        ))
      ) : (
        <p className="col-span-2 text-center text-gray-500 dark:text-gray-300 text-lg">
          No se encontraron rutas para esta búsqueda.
        </p>
      )}

      {/* Beneficios */}
      <div className="mt-24 max-w-4xl mx-auto fade-in">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="bg-green-100 dark:bg-green-900 rounded-full w-14 h-14 flex items-center justify-center mb-3 shadow-lg animate-pulse">
              <span className="text-2xl text-[#179c3c] dark:text-green-300">
                {/* Horario flexible icono */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </span>
            </div>
            <h4 className="font-bold text-lg mb-1">Horarios Flexibles</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">Servicios desde muy temprano hasta altas horas</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-green-100 dark:bg-green-900 rounded-full w-14 h-14 flex items-center justify-center mb-3 shadow-lg animate-pulse">
              <span className="text-2xl text-[#179c3c] dark:text-green-300">
                {/* Tarifa justa icono */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v8m0 0c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
                </svg>
              </span>
            </div>
            <h4 className="font-bold text-lg mb-1">Tarifas Justas</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">Precios competitivos sin comprometer la calidad</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-green-100 dark:bg-green-900 rounded-full w-14 h-14 flex items-center justify-center mb-3 shadow-lg animate-pulse">
              <span className="text-2xl text-[#179c3c] dark:text-green-300">
                {/* Cobertura icono */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10s10-4.48 10-10c0-5.52-4.48-10-10-10zm0 18c-4.41 0-8-3.59-8-8 0-4.41 3.59-8 8-8s8 3.59 8 8c0 4.41-3.59 8-8 8zm0-14a6 6 0 100 12 6 6 0 000-12z" />
                </svg>
              </span>
            </div>
            <h4 className="font-bold text-lg mb-1">Amplia Cobertura</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">Conectamos los principales destinos de la región</p>
          </div>
        </div>
      </div>

      {/* Nota importante */}
      <div className="max-w-4xl mx-auto mt-10 bg-green-50 dark:bg-green-950 rounded-xl p-6 border border-green-200 dark:border-green-900 fade-in">
        <strong className="block font-semibold mb-1">Nota importante sobre los horarios:</strong>
        <span className="text-gray-700 dark:text-gray-200 text-sm">
          Los horarios están sujetos a cambios según la demanda de cada ruta. Es posible que varíen los tiempos mínimamente. Además, la ruta después de la última hora de salida puede demorarse hasta 2 horas aproximadamente en terminar. Por favor, ten en cuenta esta información al planificar tu viaje.
        </span>
      </div>

    </section>
  );
}
