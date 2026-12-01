import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] bg-white px-6 text-center">
      <h1 className="text-7xl font-extrabold text-slate-800">404</h1>
      <p className="text-xl md:text-2xl font-semibold text-slate-700 mt-4">
        ¡Vaya! Página no encontrada.
      </p>
      <p className="text-slate-500 mt-2 max-w-md">
        La página que buscas no existe o ha sido movida. Revisa la URL o regresa al inicio.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 px-6 rounded-full transition"
      >
        Volver al inicio
      </Link>
      
    </section>
  );
}
