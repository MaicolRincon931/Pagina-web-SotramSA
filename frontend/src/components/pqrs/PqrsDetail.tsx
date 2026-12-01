import type { PQRS } from '../../types'
import { Download } from 'lucide-react'

export default function PqrsDetail({ data }: { data: PQRS }) {

  const formattedDate = data.createdAt
    ? new Date(data.createdAt).toLocaleString('es-CO', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'America/Bogota'
      })
    : 'Sin fecha';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700">

      {/* Tipo */}
      <div className="flex flex-col gap-1">
        <span className="font-semibold">Tipo de Solicitud:</span>
        <input
          className="p-2 border border-gray-300 rounded-lg bg-gray-50"
          type="text"
          value={data.tipo}
          readOnly
        />
      </div>

      {/* Fecha */}
      <div className="flex flex-col gap-1">
        <span className="font-semibold">Fecha de Creación:</span>
        <input
          className="p-2 border border-gray-300 rounded-lg bg-gray-50"
          type="text"
          value={formattedDate}
          readOnly
        />
      </div>

      {/* Nombre */}
      <div className="flex flex-col gap-1">
        <span className="font-semibold">Nombre:</span>
        <input
          className="p-2 border border-gray-300 rounded-lg bg-gray-50"
          type="text"
          value={data.nombre}
          readOnly
        />
      </div>

      {/* Correo */}
      <div className="flex flex-col gap-1">
        <span className="font-semibold">Correo:</span>
        <input
          className="p-2 border border-gray-300 rounded-lg bg-gray-50"
          type="email"
          value={data.correo}
          readOnly
        />
      </div>

      {/* Teléfono */}
      <div className="flex flex-col gap-1">
        <span className="font-semibold">Número de contacto:</span>
        <input
          className="p-2 border border-gray-300 rounded-lg bg-gray-50"
          type="text"
          value={data.numero}
          readOnly
        />
      </div>

      {/* Asunto */}
      <div className="flex flex-col gap-1">
        <span className="font-semibold">Asunto:</span>
        <input
          className="p-2 border border-gray-300 rounded-lg bg-gray-50"
          type="text"
          value={data.asunto}
          readOnly
        />
      </div>

      {/* Descripción */}
      <div className="md:col-span-2 flex flex-col gap-1">
        <span className="font-semibold">Descripción:</span>
        <div className="p-3 border border-gray-300 rounded-lg bg-gray-50 max-h-40 overflow-y-auto whitespace-pre-wrap">
          {data.descripcion}
        </div>
      </div>

      {/* Archivo */}
      {data.archivo && (
        <div className="md:col-span-2 mt-2">
          <span className="font-semibold">Archivo Adjunto:</span>
          <a
            href={`${import.meta.env.VITE_API_UPLOADS}/uploads/${data.archivo}`}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-2 text-blue-700 hover:text-blue-900 hover:underline font-semibold"
          >
            <Download size={18} />
            Descargar archivo
          </a>
        </div>
      )}

    </div>
  )
}
