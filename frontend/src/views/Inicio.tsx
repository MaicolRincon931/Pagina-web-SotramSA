import { useEffect, useState } from "react";
import { Bus, Users, Clock, CheckCircle, ArrowRight, Briefcase } from "lucide-react";
import PlaneaViaje from "./PlaneaViaje";
import TerritorySection from "../components/TerritorySection";
import Ubicacion from "../components/Ubicación";
import Testimonials from "../components/Testimonials";
import OptimizedImage from '../components/OptimizedImage';

export default function DynamicHero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      {/* Fondo con bolas verdes animadas */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-green-400/20"
            style={{
              width: `${Math.random() * 120 + 40}px`,
              height: `${Math.random() * 120 + 40}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 8 + 12}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Título SOTRAM S.A en la parte superior */}
      <div className="relative z-10 w-full text-center pt-6 px-4">
        <div className="flex items-center justify-center gap-4 ">
          <OptimizedImage 
            src="/logo png.png" 
            alt="Logo SOTRAM" 
            className={`h-12 md:h-16 w-auto transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}
            width={64}
            height={64}
            priority={true}
          />
          <h1 className={`text-4xl md:text-5xl font-black italic text-green-700 tracking-wide transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            SOTRAM S.A
          </h1>
        </div>
        <p className={`text-sm md:text-base text-gray-600 font-semibold max-w-2xl mx-auto transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.3s' }}>
          SOCIEDAD OPERADORA DE TRANSPORTE MULTIMODAL
        </p>
      </div>

      {/* Layout principal responsivo */}
      <div className="relative z-10 flex-1 px-4 md:px-8 py-8 md:py-16">
        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-7 lg:gap-2 lg:items-center lg:max-w-7xl lg:mx-auto">
          {/* Estadísticas - Izquierda (1 columna) */}
          <div className="space-y-3 max-w-[180px]">
            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '0.8s' }}>
              <div className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <Bus className="w-4 h-4 mx-auto mb-1 text-green-500" />
                  <span className="text-lg font-bold block">50+</span>
                  <span className="text-gray-500 text-xs font-semibold group-hover:text-gray-700">RUTAS ACTIVAS</span>
                </div>
              </div>
            </div>

            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '1s' }}>
              <div className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <CheckCircle className="w-4 h-4 mx-auto mb-1 text-green-500" />
                  <span className="text-lg font-bold block">10/10</span>
                  <span className="text-gray-500 text-xs font-semibold group-hover:text-gray-700">CALIDAD</span>
                </div>
              </div>
            </div>

            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '1.2s' }}>
              <div className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <Users className="w-4 h-4 mx-auto mb-1 text-green-500" />
                  <span className="text-lg font-bold block">100K+</span>
                  <span className="text-gray-500 text-xs font-semibold group-hover:text-gray-700">USUARIOS FELICES</span>
                </div>
              </div>
            </div>

            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '1.4s' }}>
              <div className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <Clock className="w-4 h-4 mx-auto mb-1 text-green-500" />
                  <span className="text-lg font-bold block">98%</span>
                  <span className="text-gray-500 text-xs font-semibold group-hover:text-gray-700">SATISFACCIÓN</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bus - Centro (3 columnas) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className={`transform transition-all duration-1500 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'}`} style={{ transitionDelay: '0.5s' }}>
              <OptimizedImage
                src="/inicio/BUS_FINAL.png"
                alt="SOTRAM Bus"
                className="w-full h-auto max-h-[1000px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                width={1000}
                height={600}
                priority={true}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
              />
            </div>
          </div>

          {/* Botones - Derecha (1 columna) */}
          <div className="space-y-3 max-w-[180px] ml-auto">
            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '2.2s' }}>
              <a href="/rutas" className="w-full px-3 py-2.5 text-sm bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg shadow-md hover:from-green-700 hover:to-green-800 transition-all duration-300 flex items-center justify-center hover:scale-105 hover:shadow-lg group">
                <Bus className="w-4 h-4 mr-1 group-hover:animate-pulse" />
                <span className="font-semibold">VER RUTAS</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '2.4s' }}>
              <a href="/trabajo" className="w-full px-3 py-2.5 text-sm bg-white border-2 border-green-600 text-green-700 rounded-lg shadow-md hover:bg-green-50 hover:border-green-700 transition-all duration-300 flex items-center justify-center hover:scale-105 hover:shadow-lg group">
                <Briefcase className="w-4 h-4 mr-1 group-hover:animate-pulse" />
                <span className="font-semibold text-xs">TRABAJA CON NOSOTROS</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden max-w-md mx-auto space-y-8">
          {/* Bus - Primero en móvil */}
          <div className="flex justify-center items-center">
            <div className={`transform transition-all duration-1500 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'}`} style={{ transitionDelay: '0.5s' }}>
              <OptimizedImage
                src="/inicio/BUS_FINAL.png"
                alt="SOTRAM Bus"
                className="w-full h-auto max-h-[400px] object-contain drop-shadow-2xl"
                width={400}
                height={240}
                priority={true}
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>
          </div>

          {/* Estadísticas - Grid 2x2 en móvil */}
          <div className="grid grid-cols-2 gap-3">
            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '0.8s' }}>
              <div className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <Bus className="w-4 h-4 mx-auto mb-1 text-green-500" />
                  <span className="text-lg font-bold block">50+</span>
                  <span className="text-gray-500 text-xs font-semibold group-hover:text-gray-700">RUTAS ACTIVAS</span>
                </div>
              </div>
            </div>

            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '1s' }}>
              <div className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <CheckCircle className="w-4 h-4 mx-auto mb-1 text-green-500" />
                  <span className="text-lg font-bold block">10/10</span>
                  <span className="text-gray-500 text-xs font-semibold group-hover:text-gray-700">CALIDAD</span>
                </div>
              </div>
            </div>

            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '1.2s' }}>
              <div className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <Users className="w-4 h-4 mx-auto mb-1 text-green-500" />
                  <span className="text-lg font-bold block">100K+</span>
                  <span className="text-gray-500 text-xs font-semibold group-hover:text-gray-700">USUARIOS FELICES</span>
                </div>
              </div>
            </div>

            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '1.4s' }}>
              <div className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                <div className="text-green-600 text-center group-hover:text-green-700">
                  <Clock className="w-4 h-4 mx-auto mb-1 text-green-500" />
                  <span className="text-lg font-bold block">98%</span>
                  <span className="text-gray-500 text-xs font-semibold group-hover:text-gray-700">SATISFACCIÓN</span>
                </div>
              </div>
            </div>
          </div>

          {/* Botones - Al final en móvil */}
          <div className="space-y-3">
            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '2.2s' }}>
              <a href="/rutas" className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl shadow-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 flex items-center justify-center hover:scale-105 hover:shadow-xl group">
                <Bus className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                <span className="font-semibold">VER RUTAS</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '2.4s' }}>
              <a href="/trabajo" className="w-full px-6 py-3 bg-white border-2 border-green-600 text-green-700 rounded-xl shadow-lg hover:bg-green-50 hover:border-green-700 transition-all duration-300 flex items-center justify-center hover:scale-105 hover:shadow-xl group">
                <Briefcase className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                <span className="font-semibold">TRABAJA CON NOSOTROS</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
      `}</style>
      
      {/* Componentes adicionales dentro del div principal */}
      <div className="relative z-10">
        <PlaneaViaje/>
        <Testimonials/>
        <TerritorySection/>
        <Ubicacion/>
      </div>
    </div>
  );
}