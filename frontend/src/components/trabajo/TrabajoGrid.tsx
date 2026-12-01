import TrabajoCard from './TrabajoCard';

export default function TrabajoGrid({ vacantes, onDelete, onToggleActivo }: { vacantes: any[], onDelete: (id: string) => void, onToggleActivo: (vacante: any) => void }) {
  return (
    <section className="w-full min-h-[60vh] py-10 px-2 md:px-0 bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 transition-colors">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {vacantes.map((vacante) => (
          <TrabajoCard key={vacante._id} vacante={vacante} onDelete={onDelete} onToggleActivo={onToggleActivo} />
        ))}
      </div>
    </section>
  );
}
