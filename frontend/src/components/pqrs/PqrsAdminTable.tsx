import { useMemo, useState } from "react";
import { Eye } from "lucide-react";
import { useNavigate } from "react-router";
import PqrsModal from "./PqrsModal";

export default function PQRSAdminTable({
  data,
  page,
  setPage,
  totalPages
}: {
  data: any[];
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
}) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
  const keywords = search.trim().toLowerCase().split(/\s+/); // divide por espacio y normaliza

  return data
    .filter((item) => {
      const fechaFormateada = new Date(item.createdAt).toLocaleDateString("es-CO", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      const contenido = [
        item.tipo,
        item.nombre,
        item.correo,
        item.numero,
        item.asunto,
        fechaFormateada,
      ]
        .join(" ")
        .toLowerCase();

      // verificar que todas las palabras estén en el contenido
      return keywords.every((word) => contenido.includes(word));
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}, [data, search]);


  const navigate = useNavigate()

  return (
    <>

      <section className="min-h-[80vh] bg-gradient-to-b from-[#179c3c]/10 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 py-5 px-2 transition-colors">
        <div className="max-w-7xl mx-auto  px-3">
          <h2 className="text-3xl font-extrabold text-[#179c3c] dark:text-[#179c3c] text-center mb-8 drop-shadow-lg tracking-tight">Registros de PQRS</h2>

          {/* Buscador */}
          <div className="mb-8 max-w-md mx-auto">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar..."
              className="w-full px-4 py-3 border border-[#179c3c]/30 dark:border-[#179c3c]/40 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow focus:outline-none focus:ring-2 focus:ring-[#179c3c]"
            />
          </div>

          <div className="overflow-x-auto bg-white/95 dark:bg-gray-900/95 shadow-2xl rounded-2xl border border-[#179c3c]/20 dark:border-[#179c3c]/30">
            <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-800">
              <thead className="bg-[#179c3c] text-white">
                <tr>
                  {[
                    "Tipo",
                    "Nombre",
                    "Correo",
                    "Número",
                    "Asunto",
                    "Fecha",
                    "Acciones"
                  ].map((col) => (
                    <th
                      key={col}
                      className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-[#179c3c]/20"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-6 text-gray-500 dark:text-gray-400 text-lg">
                      No hay registros.
                    </td>
                  </tr>
                ) : (
                  filtered.map((pqrs) => (
                    <tr key={pqrs._id} className="hover:bg-[#179c3c]/10 dark:hover:bg-[#179c3c]/20 transition-all">
                      <td className="px-6 py-3 text-sm text-gray-700 dark:text-gray-200">{pqrs.tipo}</td>
                      <td className="px-6 py-3 text-sm text-gray-700 dark:text-gray-200">{pqrs.nombre}</td>
                      <td className="px-6 py-3 text-sm text-gray-700 dark:text-gray-200">{pqrs.correo}</td>
                      <td className="px-6 py-3 text-sm text-gray-700 dark:text-gray-200">{pqrs.numero}</td>
                      <td className="px-6 py-3 text-sm text-gray-700 dark:text-gray-200">{pqrs.asunto}</td>
                      <td className="px-6 py-3 text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                        {pqrs.createdAt
                          ? new Date(pqrs.createdAt).toLocaleDateString("es-CO", {
                              year: "numeric",
                              month: "short",
                              day: "numeric"
                            })
                          : "N/A"}
                      </td>
                      <td className="px-6 py-3 text-center">
                        <button
                          className="text-[#179c3c] hover:text-green-800 transition-colors cursor-pointer"
                          title="Ver detalles"
                          onClick={()=> navigate(location.pathname + `?pqrsId=${pqrs._id}`)}
                        >
                          <Eye size={20} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Paginación */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-4 text-sm text-gray-600 dark:text-gray-300">
            <p>
              Página <strong>{page}</strong> de <strong>{totalPages}</strong>
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setPage(Math.max(page - 1, 1))}
                disabled={page === 1}
                className={`px-4 py-1 rounded-lg font-semibold transition-all duration-200 ${
                  page === 1
                    ? "bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
                    : "bg-[#179c3c] text-white hover:bg-green-800"
                }`}
              >
                Anterior
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`px-3 py-1 rounded-lg font-semibold border transition-all duration-200 ${
                    p === page
                      ? "bg-[#179c3c] text-white border-[#179c3c]"
                      : "bg-white dark:bg-gray-900 text-gray-900 dark:text-white border-gray-200 dark:border-gray-700 hover:bg-[#179c3c]/10 dark:hover:bg-[#179c3c]/20"
                  }`}
                >
                  {p}
                </button>
              ))}

              <button
                onClick={() => setPage(Math.min(page + 1, totalPages))}
                disabled={page === totalPages}
                className={`px-4 py-1 rounded-lg font-semibold transition-all duration-200 ${
                  page === totalPages
                    ? "bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
                    : "bg-[#179c3c] text-white hover:bg-green-800"
                }`}
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>
      </section>

    <PqrsModal />
    </>
  );
}
