import { FaCheck } from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import { getWorks } from "../api/TrabajoAPI";
import TrabajoForm from "./TrabajoForm";

export default function TrabajaConNosotros() {
  const { data: vacantes, isLoading } = useQuery({
    queryKey: ["vacantes"],
    queryFn: getWorks,
  });

  // Función para obtener la URL correcta de la imagen
  const getImageUrl = (imagen: string | undefined) => {
    if (!imagen) return "/no-image.png";
    
    // Si ya es una URL completa de Cloudinary, usarla directamente
    if (imagen.startsWith('https://res.cloudinary.com/')) {
      return imagen;
    }
    
    // Si es solo el nombre del archivo, construir la URL de Cloudinary
    // Reemplaza 'tu-cloud-name' con tu cloud name real
   const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
   return `https://res.cloudinary.com/${cloudName}/image/upload/${imagen}`;

  };

  return (
    <section className="min-h-[80vh] bg-gradient-to-b from-white via-green-50 to-[#179c3c]/10 dark:from-gray-900 dark:via-gray-950 dark:to-[#179c3c]/20 py-16 px-2 md:px-8 transition-colors">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#179c3c] dark:text-[#179c3c] mb-4 drop-shadow-lg tracking-tight">
          Trabaja con nosotros
        </h2>
        <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 font-medium">
          Únete al equipo de SOTRAM y contribuye al desarrollo de la movilidad regional.
        </p>
      </div>

      {isLoading ? (
        <div className="text-center text-gray-500 dark:text-gray-300 text-lg">Cargando vacantes...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {vacantes && vacantes.length > 0 ? (
              vacantes.filter(v => v.activo).map((puesto) => (
                <div
                  key={puesto._id}
                  className="group bg-white/90 dark:bg-gray-900/90 rounded-3xl shadow-2xl border border-[#179c3c]/30 dark:border-[#179c3c]/40 overflow-hidden flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-green-200 dark:hover:shadow-green-900 hover:border-[#179c3c]"
                >
                  <div className="relative">
                    <img
                      src={getImageUrl(puesto.imagen)}
                      alt={puesto.titulo}
                      className="h-44 w-full object-cover bg-gray-100 dark:bg-gray-800 group-hover:opacity-90 transition-opacity"
                      onError={(e) => {
                        // Fallback si la imagen no carga
                        const target = e.target as HTMLImageElement;
                        target.src = "/no-image.png";
                      }}
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2 bg-[#179c3c] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wide">
                      Vacante
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-[#179c3c] mb-3 group-hover:underline underline-offset-4">
                      {puesto.titulo}
                    </h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-200 text-sm mb-4 flex-1">
                      {puesto.requisitos.map((req: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2">
                          <FaCheck className="text-[#179c3c] mt-1 flex-shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="px-6 pb-6 flex justify-end">
                    <span className="inline-block bg-[#179c3c]/10 text-[#179c3c] text-xs font-semibold px-4 py-1 rounded-full">
                      SOTRAM
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center text-gray-500 dark:text-gray-300 text-lg">
                No hay vacantes disponibles en este momento.
              </div>
            )}
          </div>

          <TrabajoForm />
        </>
      )}
    </section>
  );
}