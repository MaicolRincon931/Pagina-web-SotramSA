import { FaEdit, FaTrash } from 'react-icons/fa';
import { useNavigate } from 'react-router';

// Construye la URL de Cloudinary a partir del public_id
const getCloudinaryUrl = (publicId: string | undefined) => {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  if (!publicId || !cloudName) return '/no-image.png';

  return `https://res.cloudinary.com/${cloudName}/image/upload/${publicId}`;
};

export default function TrabajoCard({
  vacante,
  onDelete,
  onToggleActivo
}: {
  vacante: any,
  onDelete: (id: string) => void,
  onToggleActivo: (vacante: any) => void
}) {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl shadow-xl p-0 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 transition hover:shadow-2xl group flex flex-col overflow-hidden">
      <div className="relative">
        <img
          src={getCloudinaryUrl(vacante.imagen)}
          alt={vacante.titulo}
          className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/no-image.png';
          }}
        />
        <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold shadow-md
          ${vacante.activo ? 'bg-[#179c3c] text-white' : 'bg-gray-300 text-gray-700 dark:bg-gray-700 dark:text-gray-200'}`}
        >
          {vacante.activo ? 'Activa' : 'Inactiva'}
        </span>
      </div>
      <div className="flex-1 flex flex-col p-5">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
          {vacante.titulo}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-base mb-2 line-clamp-3">{vacante.descripcion}</p>
        {vacante.requisitos?.length > 0 && (
          <ul className="text-sm text-gray-700 dark:text-gray-300 mb-3 list-disc pl-5">
            {vacante.requisitos.map((r: string, i: number) => <li key={i}>{r}</li>)}
          </ul>
        )}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <button
            onClick={() => onToggleActivo(vacante)}
            className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold transition-colors border-2 cursor-pointer
              ${vacante.activo
                ? 'bg-[#179c3c] border-[#179c3c] text-white hover:bg-green-700 hover:border-green-700'
                : 'bg-gray-200 border-gray-300 text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 hover:bg-gray-300'}
            `}
            title={vacante.activo ? 'Desactivar' : 'Activar'}
          >
            <span className="inline-block w-2 h-2 rounded-full mr-1" style={{ background: vacante.activo ? '#fff' : '#888' }}></span>
            {vacante.activo ? 'Activa' : 'Inactiva'}
          </button>
          <div className="flex gap-2 text-lg">
            <button
              className="rounded-full p-2 bg-gray-100 dark:bg-gray-800 text-[#179c3c] hover:bg-[#179c3c] hover:text-white transition-colors cursor-pointer"
              title="Editar"
              onClick={() => navigate(location.pathname + `?editWork=${vacante._id}`)}
            >
              <FaEdit />
            </button>
            <button
              className="rounded-full p-2 bg-gray-100 dark:bg-gray-800 text-red-500 hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
              title="Eliminar"
              onClick={() => onDelete(vacante._id)}
            >
              <FaTrash />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
