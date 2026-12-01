import { navBarAdmin } from "../../data/dataHeader";
import { Link } from "react-router-dom";
import { useRequireAuth } from "../../hooks/useRequireAuth";

export default function AdminPanel() {
  useRequireAuth();
  return (
    <section className="min-h-[80vh] bg-gradient-to-b from-[#179c3c]/10 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 flex items-center justify-center py-16 px-2 transition-colors">
      <div className="w-full max-w-3xl mx-auto rounded-3xl shadow-2xl bg-white/95 dark:bg-gray-900/95 border border-[#179c3c]/20 dark:border-[#179c3c]/30 p-10 md:p-16 flex flex-col items-center justify-center">
        <div className="max-w-2xl w-full text-center space-y-8">
          {/* Título principal */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#179c3c] dark:text-[#179c3c] mb-2 drop-shadow-lg tracking-tight">Bienvenido al Panel de Administración</h1>
          {/* Descripción */}
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 font-medium">
            Desde aquí puedes modificar las rutas, las vacantes disponibles, la información de la empresa<br />
            y consultar todos los PQRS.
          </p>
          {/* Navegación Admin */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
            {navBarAdmin.map((item) => (
              <Link
                key={item.id}
                to={item.url}
                className="group bg-[#179c3c]/90 hover:bg-[#179c3c] transition-all duration-200 p-6 rounded-2xl text-white font-bold shadow-lg text-center text-lg flex flex-col items-center gap-2 border-2 border-[#179c3c]/0 hover:border-[#179c3c] scale-100 hover:scale-105"
              >
                <span className="group-hover:underline underline-offset-4">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
