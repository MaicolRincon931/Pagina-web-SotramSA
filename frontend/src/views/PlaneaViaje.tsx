import { useEffect, useState } from "react";
import { Bus, Shield, Users, Clock, ArrowRight, Search, MapPin } from "lucide-react";
import { useNavigate } from "react-router";

export default function PlaneaViaje() {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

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

      {/* Contenido principal */}
      <div className="relative z-10 container mx-auto px-4 py-12 md:py-16">
        {/* Título y subtítulo */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className={`text-3xl md:text-5xl font-black text-green-700 mb-3 tracking-wide transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            50 años conectando tus caminos
          </h1>
          <h2 className={`text-xl md:text-2xl font-bold text-green-600 mb-4 transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`} style={{ transitionDelay: '0.2s' }}>
            Viaja seguro, viaja con SOTRAM
          </h2>
          <p className={`text-sm md:text-base text-gray-600 max-w-3xl mx-auto transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.4s' }}>
            Tu tranquilidad es nuestro destino. Con el respaldo de nuestro Plan Estratégico de Seguridad Vial y 
            monitoreo GPS en toda nuestra flota te llevamos a tu destino con la puntualidad y confianza que 
            nos caracteriza.
          </p>
        </div>

        {/* Buscador de rutas */}
        <div className={`max-w-4xl mx-auto bg-white rounded-xl shadow-xl p-6 md:p-8 mb-12 transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '0.6s' }}>
          <h3 className="text-xl md:text-2xl font-bold text-green-700 mb-6 text-center">
            Planea tu Viaje, Conoce tu Ruta
          </h3>
          <p className="text-gray-600 text-center mb-6">
            Verifica los recorridos disponibles y prepárate para tu próximo destino con la confianza y seguridad de Sotram S.A.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="origen" className="block text-sm font-medium text-gray-700 mb-1">Origen</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-600 h-5 w-5" />
                <input 
                  type="text" 
                  id="origen" 
                  placeholder="Ciudad de origen" 
                  className="pl-10 w-full py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300"
                />
              </div>
            </div>
            
            <div className="flex-1">
              <label htmlFor="destino" className="block text-sm font-medium text-gray-700 mb-1">Destino</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-600 h-5 w-5" />
                <input 
                  type="text" 
                  id="destino" 
                  placeholder="Ciudad de destino" 
                  className="pl-10 w-full py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300"
                />
              </div>
            </div>
            
            <div className="md:self-end">
              <button 
                onClick={() => navigate('/rutas')}
                className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg shadow-md hover:from-green-700 hover:to-green-800 transition-all duration-300 flex items-center justify-center hover:scale-105 hover:shadow-lg group"
              >
                <Search className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                <span className="font-semibold">Buscar Ruta</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Sección de beneficios */}
        <div className="max-w-6xl mx-auto">
          <h3 className={`text-xl md:text-2xl font-bold text-green-700 mb-6 text-center transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.8s' }}>
            Tu viaje con SOTRAM es un viaje de confianza
          </h3>
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Columna de beneficios */}
            <div className="md:w-1/2">
              <div className="grid md:grid-cols-2 gap-6">
                <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1s' }}>
                  <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                    <div className="flex items-start">
                      <div className="bg-green-100 p-3 rounded-full mr-4">
                        <Clock className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 mb-1 group-hover:text-green-700">50 años de Experiencia</h4>
                        <p className="text-gray-600 text-sm">Llevando a generaciones de colombianos a sus destinos y conectando con las grandes ciudades principales del país.</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1.2s' }}>
                  <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                    <div className="flex items-start">
                      <div className="bg-green-100 p-3 rounded-full mr-4">
                        <Shield className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 mb-1 group-hover:text-green-700">Seguridad Certificada</h4>
                        <p className="text-gray-600 text-sm">Operamos bajo un estricto Plan Estratégico de Seguridad Vial (PESV) para tu máxima protección.</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1.4s' }}>
                  <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                    <div className="flex items-start">
                      <div className="bg-green-100 p-3 rounded-full mr-4">
                        <Users className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 mb-1 group-hover:text-green-700">Conductores Profesionales</h4>
                        <p className="text-gray-600 text-sm">Nuestro equipo cuenta con experiencia certificada y capacitación continua.</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1.6s' }}>
                  <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 hover:scale-105 hover:bg-green-50 group">
                    <div className="flex items-start">
                      <div className="bg-green-100 p-3 rounded-full mr-4">
                        <Bus className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 mb-1 group-hover:text-green-700">Flota Monitoreada</h4>
                        <p className="text-gray-600 text-sm">El 100% de nuestros vehículos cuenta con seguimiento GPS para controlar la velocidad y garantizar tu bienestar.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Imagen de conductores */}
            <div className={`md:w-1/2 flex items-center justify-center transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1.8s' }}>
              <div className="relative overflow-hidden rounded-xl shadow-xl">
                <img 
                  src="/inicio/conductores.png" 
                  alt="Conductores profesionales de SOTRAM" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/50 to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 p-4 text-white">
                  <p className="font-bold text-lg">Nuestro equipo de conductores</p>
                  <p className="text-sm">Profesionales certificados para tu seguridad</p>
                </div>
              </div>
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
    </div>
  );
}