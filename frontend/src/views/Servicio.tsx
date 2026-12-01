import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, MapPin, Shield, Phone, Wrench, Zap, Settings, Hammer } from "lucide-react";
import { useInView } from "../hooks/useInView";

export default function Servicio() {
  const [isVisible, setIsVisible] = useState(false);
  
  // Referencias para las secciones
  const movilidadRef = useRef<HTMLDivElement>(null);
  const anyicarRef = useRef<HTMLDivElement>(null);
  
  // Estados de visibilidad para cada sección
  const movilidadVisible = useInView(movilidadRef, 0.1);
  const anyicarVisible = useInView(anyicarRef, 0.1);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      {/* Encabezado */}
      <div className="container max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className={`text-4xl md:text-5xl font-black text-green-700 mb-3 transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            Nuestros Servicios
          </h1>
          <p className={`text-lg text-gray-600 max-w-3xl mx-auto transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.2s' }}>
            Descubre la amplia gama de soluciones que SOTRAM ofrece para satisfacer tus necesidades de transporte y servicios automotrices.
          </p>
        </div>

        {/* Sección 1: Movilidad */}
        <section className="mb-20" ref={movilidadRef}>
          <div className={`max-w-6xl mx-auto transform transition-all duration-1000 ease-out ${movilidadVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">Movilidad</h2>
            <p className="text-gray-600 text-center mb-10 max-w-3xl mx-auto">
              Conectamos personas y lugares con soluciones de transporte seguras, eficientes y confiables para todas tus necesidades de movilidad.
            </p>

            {/* Taxi */}
            <div className="flex flex-col md:flex-row items-center mb-20 gap-12">
              <div className="w-full md:w-1/2 flex justify-center">
                <img 
                  src="/servicios/movilidad/taxi.png" 
                  alt="Servicio de Taxi" 
                  className={`h-80 object-contain transform hover:scale-105 transition-transform duration-500 ${movilidadVisible ? 'animate-slide-right' : ''}`}
                />
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-green-700 mb-4">Servicio de Taxi</h3>
                <ul className="space-y-4">
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-left' : ''}`} style={{ animationDelay: movilidadVisible ? '0.3s' : '0s' }}>
                    <Clock className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Servicio 24/7, los 365 días del año</span>
                  </li>
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-left' : ''}`} style={{ animationDelay: movilidadVisible ? '0.6s' : '0s' }}>
                    <MapPin className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Cobertura completa en Madrid, Cundinamarca</span>
                  </li>
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-left' : ''}`} style={{ animationDelay: movilidadVisible ? '0.9s' : '0s' }}>
                    <Shield className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Servicio seguro y transparente</span>
                  </li>
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-left' : ''}`} style={{ animationDelay: movilidadVisible ? '1.2s' : '0s' }}>
                    <Phone className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Línea de Radio Taxi: 825 5000</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <p className="text-green-700 font-semibold text-lg">Disponible de domingo a domingo</p>
                </div>
              </div>
            </div>

            {/* Colectivo */}
            <div className="flex flex-col md:flex-row-reverse items-center mb-20 gap-12">
              <div className="w-full md:w-1/2 flex justify-center">
                <img 
                  src="/servicios/movilidad/colectivo.png" 
                  alt="Transporte Especial" 
                  className={`h-80 object-contain transform hover:scale-105 transition-transform duration-500 ${movilidadVisible ? 'animate-slide-left' : ''}`}
                  style={{ animationDelay: movilidadVisible ? '0.3s' : '0s' }}
                />
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-green-700 mb-4">Transporte Veredal</h3>
                <ul className="space-y-4">
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-right' : ''}`} style={{ animationDelay: movilidadVisible ? '0.6s' : '0s' }}>
                    <Zap className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Transporte para todos los rincones de Cundinamarca</span>
                  </li>
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-right' : ''}`} style={{ animationDelay: movilidadVisible ? '0.9s' : '0s' }}>
                    <Shield className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Vehículos modernos y seguros</span>
                  </li>
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-right' : ''}`} style={{ animationDelay: movilidadVisible ? '1.2s' : '0s' }}>
                    <Clock className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Puntualidad garantizada</span>
                  </li>
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-right' : ''}`} style={{ animationDelay: movilidadVisible ? '1.5s' : '0s' }}>
                    <MapPin className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Rutas personalizadas según necesidades</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <p className="text-green-700 font-semibold text-lg">Soluciones de movilidad a medida</p>
                </div>
              </div>
            </div>

            {/* Bus */}
            <div className="flex flex-col md:flex-row items-center mb-16 gap-12">
              <div className="w-full md:w-1/2 flex justify-center">
                <img 
                  src="/servicios/movilidad/BUS_FINAL.png" 
                  alt="Servicio de Bus" 
                  className={`h-80 object-contain transform hover:scale-105 transition-transform duration-500 ${movilidadVisible ? 'animate-slide-right' : ''}`}
                />
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-green-700 mb-4">Servicio Nacional y Urbano</h3>
                <ul className="space-y-4">
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-left' : ''}`} style={{ animationDelay: movilidadVisible ? '0.1s' : '0s' }}>
                    <MapPin className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Rutas: Madrid, Mosquera, Funza, Bogotá, Soacha</span>
                  </li>
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-left' : ''}`} style={{ animationDelay: movilidadVisible ? '0.2s' : '0s' }}>
                    <Clock className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Horario de servicio: 4:00 AM - 9:00 PM</span>
                  </li>
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-left' : ''}`} style={{ animationDelay: movilidadVisible ? '0.3s' : '0s' }}>
                    <Shield className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Flota moderna con monitoreo GPS</span>
                  </li>
                  <li className={`flex items-start ${movilidadVisible ? 'animate-slide-left' : ''}`} style={{ animationDelay: movilidadVisible ? '0.4s' : '0s' }}>
                    <ArrowRight className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-lg">Conectividad interurbana de alta frecuencia</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <p className="text-green-700 font-semibold text-lg">Viaja con comodidad y seguridad</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 2: Anyicar */}
        <section className="mb-20" ref={anyicarRef}>
          <div className={`bg-white rounded-xl shadow-lg p-6 md:p-8 transform transition-all duration-1000 ease-out ${anyicarVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '0.6s' }}>
            <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">Anyicar</h2>
            <p className="text-gray-600 text-center mb-10 max-w-3xl mx-auto">
              Soluciones integrales para vehículos con tecnología de punta y personal altamente calificado para mantener tu flota en óptimas condiciones.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Imagen principal de Anyicar */}
              <div className="md:col-span-3">
                <div className={`relative rounded-xl overflow-hidden h-64 md:h-120 shadow-lg ${anyicarVisible ? 'animate-slide-right' : ''}`}>
                  <img 
                    src="/servicios/anyicar/anyicar.jpg" 
                    alt="Anyicar - Servicios automotrices" 
                    className="w-full h-full object-contain md:object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-green-900/50 to-transparent flex items-center">
                    <div className="p-8 max-w-lg">
                      <h3 className="text-white text-2xl md:text-3xl font-bold mb-3">Centro de Servicio Automotriz</h3>
                      <p className="text-white/90">
                        Nuestro centro especializado ofrece soluciones completas para el mantenimiento y reparación de tu vehículo con la más alta calidad y tecnología.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Servicios específicos */}
              <div className={`bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group ${anyicarVisible ? 'animate-slide-left' : ''}`} style={{ animationDelay: anyicarVisible ? '0.4s' : '0s' }}>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/servicios/anyicar/chequeo.jpg" 
                    alt="Chequeo y mantenimiento" 
                    className="w-full h-full object-contain md:object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-green-600 p-2 rounded-full mb-2 w-10">
                      <Wrench className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-white text-xl font-bold">Mantenimiento General</h3>
                  </div>
                </div>
                <div className="p-5">
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Wrench className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Reparaciones generales</span>
                    </li>
                    <li className="flex items-start">
                      <Settings className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Mantenimiento general de patio</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className={`bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group ${anyicarVisible ? 'animate-slide-right' : ''}`} style={{ animationDelay: anyicarVisible ? '0.8s' : '0s' }}>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/servicios/anyicar/pintura.jpg" 
                    alt="Pintura y carrocería" 
                    className="w-full h-full object-contain md:object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-green-600 p-2 rounded-full mb-2 w-10">
                      <Hammer className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-white text-xl font-bold">Carrocería y Pintura</h3>
                  </div>
                </div>
                <div className="p-5">
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Hammer className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Pintura profesional</span>
                    </li>
                    <li className="flex items-start">
                      <Settings className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Fabricación de carrocería</span>
                    </li>
                    <li className="flex items-start">
                      <Wrench className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Fabricación de piezas en fibra</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className={`bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group ${anyicarVisible ? 'animate-slide-left' : ''}`} style={{ animationDelay: anyicarVisible ? '1.2s' : '0s' }}>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/servicios/anyicar/electrico.jpg" 
                    alt="Sistemas eléctricos" 
                    className="w-full h-full object-contain md:object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-green-600 p-2 rounded-full mb-2 w-10">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-white text-xl font-bold">Sistemas Eléctricos</h3>
                  </div>
                </div>
                <div className="p-5">
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Zap className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Revisión de sistemas eléctricos 24 voltios</span>
                    </li>
                    <li className="flex items-start">
                      <Settings className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Diagnóstico electrónico avanzado</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 3: Estación de Servicio */}
        <section className="mb-12">
          <div className={`transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '0.8s' }}>
            <div className="relative rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <img 
                src="/estacion/estacion1.jpg" 
                alt="Estación de Servicio SOTRAM" 
                className="w-full h-[800px] object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-green-900/30 to-black/20 flex items-center">
                <div className="p-8 md:p-12 max-w-xl">
                  <h2 className={`text-white text-3xl md:text-4xl font-bold mb-4 animate-fade-in-up`}>
                    Estación de Servicio
                  </h2>
                  <p className={`text-white/90 text-lg mb-8 animate-fade-in-up`} style={{ animationDelay: '200ms' }}>
                    Combustible de calidad, atención personalizada y servicios complementarios para tu vehículo en un solo lugar.
                  </p>
                  <Link 
                    to="/estacionservicio" 
                    className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-lg hover:bg-green-700 transition-all duration-300 group animate-bounce-subtle"
                  >
                    Conoce más sobre este servicio
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* Animación de fondo */}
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
    </div>
  );
}
