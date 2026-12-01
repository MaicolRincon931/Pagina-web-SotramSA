import { useNavigate } from "react-router";

const ServicesPanel = () => {
  const navigate = useNavigate();
  const services = [
    {
      id: 'pqrs',
      title: 'PQRS',
      to: '/pqrs',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
        </svg>
      ),
      color: 'from-green-700 to-green-800',
      hoverColor: 'hover:from-green-600 hover:to-green-700'
    },
    {
      id: 'rutas',
      title: 'RUTAS',
       to: '/rutas',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      ),
      color: 'from-green-800 to-green-900',
      hoverColor: 'hover:from-green-700 hover:to-green-800'
    },
    {
      id: 'nosotros',
      title: 'NOSOTROS',
       to: '/nosotros',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H17c-.8 0-1.54.37-2.01.99l-2.54 3.36c-.24.32-.35.7-.35 1.09v2.56c0 .57-.43 1-1 1s-1-.43-1-1V9h-2v6.5c0 1.38 1.12 2.5 2.5 2.5 1.09 0 2.04-.7 2.39-1.74L14.5 14H16v8h4zM12.5 11.5c.83 0 1.5-.67 1.5-1.5S13.33 8.5 12.5 8.5 11 9.17 11 10s.67 1.5 1.5 1.5zM5.5 6C4.67 6 4 6.67 4 7.5S4.67 9 5.5 9 7 8.33 7 7.5 6.33 6 5.5 6zm2 4.5H6c-.83 0-1.5.67-1.5 1.5v7h2v7h2v-7h2v-7c0-.83-.67-1.5-1.5-1.5z"/>
        </svg>
      ),
      color: 'from-green-600 to-green-700',
      hoverColor: 'hover:from-green-500 hover:to-green-600'
    },
    {
      id: 'trabajo',
      title: 'TRABAJO',
       to: '/trabajo',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 6h-2.5l-1.5-1.5h-5L9.5 6H7c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h13c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM14 15h-4v-2h4v2zm2-4H8V9h8v2z"/>
        </svg>
      ),
      color: 'from-green-900 to-slate-900',
      hoverColor: 'hover:from-green-800 hover:to-slate-800'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="max-w-6xl mx-auto fade-in">
        {/* Título de la sección */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Nuestros Servicios
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#179c3c] to-green-600 mx-auto rounded-full"></div>
        </div>



        {/* Grid de servicios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Card principal */}
              <div 
              onClick={()=>navigate(service.to)}
              className="relative overflow-hidden glass dark:glass-dark rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 cursor-pointer border border-gray-100 dark:border-gray-700">
                
                {/* Fondo decorativo */}
                <div className="absolute inset-0 opacity-10">
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} transform rotate-12 scale-150`}></div>
                </div>

                {/* Contenido */}
                <div className="relative z-10 p-8 text-center">
                  
                  {/* Icono */}
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${service.color} ${service.hoverColor} text-white mb-6 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    {service.icon}
                  </div>

                  {/* Título */}
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 tracking-wide">
                    {service.title}
                  </h3>

                  {/* Línea decorativa */}
                  <div className={`w-16 h-1 bg-gradient-to-r ${service.color} mx-auto rounded-full mb-4 transform transition-all duration-300 group-hover:w-20`}></div>

                  {/* Descripción breve */}
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {service.id === 'pqrs' && 'Peticiones, quejas, reclamos y sugerencias para mejorar nuestro servicio'}
                    {service.id === 'rutas' && 'Conoce todas nuestras rutas disponibles y horarios de servicio'}
                    {service.id === 'nosotros' && 'Conoce más sobre nuestra historia y compromiso con la movilidad'}
                    {service.id === 'trabajo' && 'Únete a nuestro equipo y forma parte del cambio en el transporte'}
                  </p>
                </div>

                {/* Efecto hover de fondo */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                {/* Border hover effect */}
                <div className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', maskComposite: 'subtract' }}></div>
              </div>

              {/* Elemento decorativo flotante */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full opacity-20 group-hover:opacity-60 transform group-hover:scale-150 transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* CTA adicional */}
        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
            ¿Necesitas más información? Estamos aquí para ayudarte
          </p>
          
        </div>
      </div>

      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-200 dark:bg-green-800 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-green-300 dark:bg-green-700 rounded-full opacity-10 blur-3xl"></div>
      </div>
    </section>
  );
};

export default ServicesPanel;