

import { useInView } from 'react-intersection-observer';

const ServiceStationSection = () => {
  
  // Hooks para animaciones de entrada con scroll
  const [titleRef, titleInView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });
  
  const [imageRef, imageInView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });
  
  const [contentRef, contentInView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  
  const services = [
    {
      title: "Combustible Premium",
      description: "Gasolina y diésel de la más alta calidad",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
        </svg>
      )
    },
    {
      title: "Servicios Complementarios",
      description: "Tienda, lubricantes y productos de calidad",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z" />
        </svg>
      )
    },
    {
      title: "Atención 24/7",
      description: "Servicio continuo para conductores y transportistas",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,14.9L16.2,16.2Z" />
        </svg>
      )
    }
  ];

  const features = [
    {
      number: "24h",
      label: "Servicio continuo",
    },
    {
      number: "Premium",
      label: "Calidad garantizada",
    },
    {
      number: "Multi",
      label: "Servicios integrales",
    }
  ];

  return (
    <section className="relative py-5 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#179c3c]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-20 w-56 h-56 bg-yellow-500/10 rounded-full blur-3xl" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#179c3c]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        
        {/* Título principal centrado ocupando las 2 columnas */}
        <div 
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            titleInView 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-10'
          }`}
        >
          

          {/* Título principal */}
          <div className="space-y-2">
            <h2 className={`text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight transition-all duration-1000 delay-500 ${
              titleInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}>
              <span className="block">Combustible</span>
              <span className="block text-transparent bg-gradient-to-r from-[#179c3c] to-yellow-400 bg-clip-text">
                Premium
              </span>
            </h2>
            <div className={`w-24 h-1.5 bg-gradient-to-r from-[#179c3c] via-yellow-400 to-[#179c3c] rounded-full mx-auto transition-all duration-1000 delay-700 ${
              titleInView 
                ? 'opacity-100 scale-x-100' 
                : 'opacity-0 scale-x-0'
            }`}></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Columna de imagen */}
          <div 
            ref={imageRef}
            className={`relative order-2 lg:order-1 transition-all duration-1000 ${
              imageInView 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Imagen principal con efectos */}
            <div className="relative z-10 group">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="/estacion/estacion3.jpg"
                  alt="Estación de Servicio SOTRAM"
                  className="w-full h-[700px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay con gradiente dinámico */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent group-hover:from-black/60 transition-all duration-500"></div>
                
                {/* Badge flotante */}
                <div className={`absolute top-6 left-6 bg-[#179c3c] text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg transition-all duration-1000 delay-500 ${
                  imageInView 
                    ? 'opacity-100 scale-100 animate-bounce' 
                    : 'opacity-0 scale-75'
                }`} style={{animationDelay: imageInView ? '1s' : '0s'}}>
                  Abierto 24h
                </div>
                
                {/* Texto sobre la imagen */}
                <div className={`absolute bottom-8 left-8 right-8 transition-all duration-1000 delay-700 ${
                  imageInView 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-4 h-4 bg-[#179c3c] rounded-full animate-pulse"></div>
                    <span className="text-[#179c3c] font-bold text-sm uppercase tracking-wider">En Servicio</span>
                  </div>
                  <h3 className="text-white text-3xl font-bold mb-3 drop-shadow-lg">Estación Sociego</h3>
                  <p className="text-white/90 text-base leading-relaxed drop-shadow-md">
                    Combustible de calidad premium y servicios complementarios para todos los conductores
                  </p>
                </div>
              </div>
            </div>

            {/* Elementos decorativos dinámicos */}
            <div className={`absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-[#179c3c]/20 to-yellow-500/20 rounded-full blur-2xl animate-spin-slow transition-all duration-1000 delay-300 ${
              imageInView 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-75'
            }`}></div>
            <div className={`absolute -bottom-8 -left-8 w-28 h-28 bg-[#179c3c]/15 rounded-full blur-xl animate-pulse transition-all duration-1000 delay-400 ${
              imageInView 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-75'
            }`}></div>
            
           
          </div>

          {/* Contenido de texto */}
          <div 
            ref={contentRef}
            className={`relative z-10 space-y-5 order-1 lg:order-2 transition-all duration-1000 ${
              contentInView 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-10'
            }`}
          >

            {/* Descripción */}
            <div className={`space-y-5 transition-all duration-1000 delay-300 ${
              contentInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}>
              <p className="text-lg md:text-1xl text-gray-300 leading-relaxed">
                En SOTRAM contamos con una moderna estación de servicio que brinda combustible de 
                la más alta calidad y servicios complementarios las 24 horas del día.
              </p>
              <p className="text-base md:text-1lg text-gray-400 leading-relaxed">
                Ubicada estratégicamente para servir tanto a nuestra flota como al público en general, 
                garantizamos calidad, seguridad y atención excepcional.
              </p>
            </div>

            {/* Servicios */}
            <div className="space-y-4">
              {services.map((service, index) => (
                <div 
                  key={index} 
                  className={`group flex items-start space-x-4 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-[#179c3c]/10 hover:border-[#179c3c]/30 transition-all duration-300 ${
                    contentInView 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 translate-x-8'
                  }`}
                  style={{
                    transitionDelay: contentInView ? `${500 + index * 200}ms` : '0ms'
                  }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-[#179c3c]/20 group-hover:bg-[#179c3c] rounded-xl flex items-center justify-center transition-all duration-300">
                    <div className="text-[#179c3c] group-hover:text-white transition-colors duration-300">
                      {service.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{service.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Características destacadas */}
            <div className={`grid grid-cols-3 gap-4 pt-6 transition-all duration-1000 delay-700 ${
              contentInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}>
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className={`text-center group transition-all duration-500 ${
                    contentInView 
                      ? 'opacity-100 scale-100' 
                      : 'opacity-0 scale-95'
                  }`}
                  style={{
                    transitionDelay: contentInView ? `${900 + index * 150}ms` : '0ms'
                  }}
                >
                  <div className="text-2xl md:text-3xl font-bold text-[#179c3c] mb-1 group-hover:scale-110 transition-transform duration-300">
                    {feature.number}
                  </div>
                  <div className="text-xs md:text-sm text-gray-400 font-medium uppercase tracking-wide">
                    {feature.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-6 text-center">
              <a 
                target="_blank"
                href="https://www.google.com/maps/place/Vanti+Sotram/@4.7375536,-74.2761322,19.75z/data=!4m9!1m2!2m1!1ssotram!3m5!1s0x8e3f79d1ee1bb051:0xb23286811d8f9710!8m2!3d4.7376996!4d-74.2757558!16s%2Fg%2F11tj3_84xx?entry=ttu&g_ep=EgoyMDI1MDcxNi4wIKXMDSoASAFQAw%3D%3D"
                className="group inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-[#179c3c] to-green-600 hover:from-green-600 hover:to-[#179c3c] text-white font-bold rounded-2xl transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-2xl"
              >
                <span>Visítanos</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Efectos de luz de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-px h-32 bg-gradient-to-b from-transparent via-[#179c3c]/50 to-transparent"></div>
        <div className="absolute top-1/2 right-0 w-px h-24 bg-gradient-to-b from-transparent via-yellow-400/50 to-transparent"></div>
        <div className="absolute bottom-1/4 left-1/2 w-32 h-px bg-gradient-to-r from-transparent via-[#179c3c]/30 to-transparent"></div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(2deg);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ServiceStationSection;