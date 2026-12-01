import { useState, useEffect } from 'react';
import TerritorySection from '../components/TerritorySection';

export default function DynamicHero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-gray-100 overflow-hidden">
      {/* Fondo con bolas verdes animadas */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-green-500/20"
            style={{
              width: `${Math.random() * 150 + 50}px`,
              height: `${Math.random() * 150 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 15}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: 0.2
            }}
          />
        ))}
      </div>

      {/* Sección principal con el diseño exacto de la imagen de referencia */}
      <div className="relative h-screen flex flex-col items-center justify-center">
        {/* Título SOTRAM S.A en la parte superior */}
        <div className="absolute top-0 w-full text-center pt-6">
          <h1 className="text-5xl md:text-6xl font-extrabold italic text-green-700 mb-1 tracking-wide">SOTRAM S.A</h1>
          <p className="text-sm md:text-base text-gray-700 font-bold">SOCIEDAD OPERADORA DE TRANSPORTE MULTIMODAL</p>
        </div>

        {/* Contenedor principal */}
        <div className="w-full max-w-7xl mx-auto px-4 flex items-center justify-center mt-0">
          {/* Columna izquierda: Cuadros de estadísticas */}
          <div className="w-1/6 space-y-4 z-10">
            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '0.8s' }}>
              <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-6 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <div className="flex justify-center mb-2">
                    <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                      <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h5a1 1 0 001-1v-7a1 1 0 00-.293-.707l-2-2A1 1 0 0014 3H5a1 1 0 00-1 1v1H3z" />
                    </svg>
                  </div>
                  <span className="text-2xl font-bold block">50+</span>
                  <span className="text-gray-500 text-sm font-bold group-hover:text-gray-700">RUTAS ACTIVAS</span>
                </div>
              </div>
            </div>
            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '1s' }}>
              <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <div className="flex justify-center mb-2">
                    <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-2xl font-bold block">10/10</span>
                  <span className="text-gray-500 text-sm font-bold group-hover:text-gray-700">CALIDAD</span>
                </div>
              </div>
            </div>
            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '1.2s' }}>
              <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <div className="flex justify-center mb-2">
                    <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-2xl font-bold block">100K+</span>
                  <span className="text-gray-500 text-sm font-bold group-hover:text-gray-700">USUARIOS FELICES</span>
                </div>
              </div>
            </div>
            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '1.4s' }}>
              <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <div className="flex justify-center mb-2">
                    <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-2xl font-bold block">98%</span>
                  <span className="text-gray-500 text-sm font-bold group-hover:text-gray-700">SATISFACCIÓN</span>
                </div>
              </div>
            </div>
          </div>

          {/* Centro: Bus grande con animación */}
          <div className="w-4/6 flex justify-center items-center z-10">
            <div className={`transform transition-all duration-1500 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'}`} style={{ transitionDelay: '0.5s' }}>
              <img 
                src="/inicio/BUS_FINAL.png" 
                alt="SOTRAM Bus" 
                className="w-full h-auto max-h-[750px] object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Columna derecha: Botones */}
          <div className="w-1/6 flex flex-col items-end justify-center space-y-6 z-10">
            {/* Botones */}
            <div className="space-y-4 w-full">
              <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '2.2s' }}>
                <a href="/rutas" className="w-full px-6 py-3 bg-green-600 text-white rounded-full shadow-md hover:bg-green-700 transition-all duration-300 flex items-center justify-center hover:scale-105 hover:shadow-lg">
                  <span>VER RUTAS</span>
                  <span className="ml-2">›</span>
                </a>
              </div>
              <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '2.4s' }}>
                <a href="/trabajo" className="w-full px-6 py-3 bg-white border border-green-600 text-green-700 rounded-full shadow-md hover:bg-green-50 transition-all duration-300 flex items-center justify-center hover:scale-105 hover:shadow-lg">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  <span>TRABAJA CON NOSOTROS</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Estilos para la animación de las bolas */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-20px) scale(1.1);
          }
        }
      `}</style>

      {/* Resto del contenido */}
      <TerritorySection/>
    </div>
  );
}
