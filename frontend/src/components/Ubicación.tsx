export default function Ubicacion() {
  return (
    <section className="bg-white dark:bg-gray-900 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-800 text-center mb-8 dark:text-white">¿Cómo Llegar?</h2>
        <div className="rounded-xl overflow-hidden shadow-lg">
          <iframe
            title="Ubicación SOTRAM"
            src="https://www.google.com/maps?q=Calle+7+%2321-23,+Madrid,+Cundinamarca&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
