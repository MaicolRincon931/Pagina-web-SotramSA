import { useNavigate } from "react-router";
import { useState, useEffect } from "react";

const TerritorySection = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    {
      number: "20+",
      label: "Municipios",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )
    },
    {
      number: "150km",
      label: "De cobertura",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        </svg>
      )
    }
  ];

  return (
    <section className="relative py-16 px-4 bg-gradient-to-br from-white via-gray-50 to-green-50/30 dark:from-gray-800 dark:via-gray-900 dark:to-gray-900 overflow-hidden min-h-[85vh]">

      {/* Elementos decorativos de fondo animados */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-20 w-64 h-64 bg-[#179c3c]/8 dark:bg-[#179c3c]/12 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-[#179c3c]/10 dark:bg-[#179c3c]/15 rounded-full blur-2xl animate-bounce-slow"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-green-400/5 rounded-full blur-xl animate-float-slow"></div>
      </div>

      {/* Partículas flotantes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-[#179c3c]/20 rounded-full animate-float`}
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Contenido de texto */}
          <div className={`space-y-6 transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}>

            {/* Badge superior con animación */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#179c3c]/10 to-green-400/10 dark:from-[#179c3c]/20 dark:to-green-400/20 px-4 py-2 rounded-full backdrop-blur-sm border border-[#179c3c]/20 animate-slide-down">
              <div className="w-2 h-2 bg-[#179c3c] rounded-full animate-pulse"></div>
              <span className="text-[#179c3c] font-semibold text-sm uppercase tracking-wide">Nuestro Territorio</span>
            </div>

            {/* Título principal con efecto escritura */}
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
                <span className={`block transform transition-all duration-700 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                  Conectamos
                </span>
                <span className={`block text-[#179c3c] bg-gradient-to-r from-[#179c3c] to-green-600 bg-clip-text text-transparent transform transition-all duration-700 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                  Cundinamarca
                </span>
              </h2>
              <div className={`w-16 h-1 bg-gradient-to-r from-[#179c3c] to-green-600 rounded-full transform transition-all duration-700 delay-700 ${isVisible ? 'scale-x-100' : 'scale-x-0'} origin-left`}></div>
            </div>

            {/* Descripción con animación escalonada */}
            <div className="space-y-3">
              <p className={`text-lg text-gray-700 dark:text-gray-300 leading-relaxed transform transition-all duration-700 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                Desde Madrid hasta cada rincón de Cundinamarca, SOTRAM es el puente que une comunidades,
                conecta familias e impulsa el desarrollo regional.
              </p>
              <p className={`text-base text-gray-600 dark:text-gray-400 leading-relaxed transform transition-all duration-700 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                Nuestra red de transporte integra municipios, facilita el comercio y fortalece los lazos
                entre las comunidades rurales y urbanas de la región.
              </p>
            </div>

            {/* Estadísticas con animación de contador */}
            <div className={`grid grid-cols-2 gap-6 py-4 transform transition-all duration-700 delay-1200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              {stats.map((stat, index) => (
                <div key={index} className="text-center group cursor-pointer">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#179c3c]/10 to-green-400/10 dark:from-[#179c3c]/20 dark:to-green-400/20 rounded-full mb-2 group-hover:from-[#179c3c] group-hover:to-green-600 group-hover:text-white transition-all duration-500 group-hover:scale-110 shadow-lg group-hover:shadow-xl">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-[#179c3c] dark:text-[#179c3c] mb-1 group-hover:scale-105 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA con efecto brillante */}
            <div className={`pt-4 transform transition-all duration-700 delay-1400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              <button
                onClick={() => navigate('/rutas')}
                className="group relative inline-flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-[#179c3c] to-green-600 hover:from-green-700 hover:to-[#179c3c] text-white font-semibold rounded-xl transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <span className="relative">Conoce nuestras rutas</span>
                <svg className="relative w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Columna de imagen con personaje de apoyo */}
          <div className={`relative transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}>

            {/* Imagen principal con efectos mejorados */}
            <div className="relative z-20 group">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-500 transform group-hover:scale-[1.02]">
                <img
                  src="/inicio/dron.jpg"
                  alt="Territorio SOTRAM"
                  className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay con gradiente animado */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>


                {/* Texto sobre la imagen */}
                <div className="absolute bottom-4 left-25 right-4 transform transition-all duration-500 group-hover:translate-y-[-4px]">
                  <h3 className="text-white text-xl font-bold mb-1">Madrid</h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    Corazón de nuestra operación en Cundinamarca
                  </p>
                </div>

                {/* Indicador de ubicación animado */}
                <div className="absolute top-4 right-4 bg-[#179c3c] text-white p-2 rounded-full animate-pulse shadow-lg">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  </svg>
                </div>
              </div>
              {/* Personaje SOTRAM como elemento de apoyo */}
              <div className="absolute -bottom-8 -left-6 z-10 animate-float">
                <div className="relative">
                  <img
                    src="/inicio/hombre_sotram_1.png"
                    alt="Personaje SOTRAM"
                    className="w-24 h-auto drop-shadow-lg transform hover:scale-105 transition-transform duration-300"
                  />
                  {/* Sombra del personaje */}
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-black/10 rounded-full blur-sm"></div>
                </div>
              </div>

            </div>



            {/* Elementos decorativos alrededor */}
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#179c3c]/20 dark:bg-[#179c3c]/30 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-[#179c3c]/15 dark:bg-[#179c3c]/25 rounded-full blur-2xl animate-bounce-slow"></div>

            {/* Elemento flotante informativo */}
            <div className="absolute top-8 -right-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-lg p-3 animate-float-reverse border border-[#179c3c]/20">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#179c3c] rounded-full animate-pulse"></div>
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">En línea</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Líneas decorativas de conexión animadas */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <svg className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full" viewBox="0 0 800 400">
          <path
            d="M100,200 Q400,100 700,200"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            className="text-[#179c3c] animate-draw"
            strokeDasharray="1000"
            strokeDashoffset="1000"
          />
          <path
            d="M100,250 Q400,350 700,250"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            className="text-[#179c3c] animate-draw-reverse"
            strokeDasharray="1000"
            strokeDashoffset="1000"
          />
        </svg>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(8px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-15px) scale(1.05); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slide-down {
          0% { transform: translateY(-20px) opacity: 0; }
          100% { transform: translateY(0px) opacity: 1; }
        }
        @keyframes draw {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes draw-reverse {
          0% { stroke-dashoffset: -1000; }
          100% { stroke-dashoffset: 0; }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-reverse {
          animation: float-reverse 4s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
        .animate-slide-down {
          animation: slide-down 0.8s ease-out;
        }
        .animate-draw {
          animation: draw 3s ease-in-out 1s forwards;
        }
        .animate-draw-reverse {
          animation: draw-reverse 3s ease-in-out 1.5s forwards;
        }
      `}</style>
    </section>
  );
};

export default TerritorySection;