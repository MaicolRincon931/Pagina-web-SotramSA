import ServiceStationSection from "../components/ServiceStationSection";
import { useInView } from "react-intersection-observer";

export default function EstacionServicio() {
  // Hooks para animaciones de entrada
  const [titleRef, titleInView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [galleryRef, galleryInView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <>
      <ServiceStationSection/>
      
      {/* Galería de imágenes de la estación */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-100 to-white">
        <div className="max-w-7xl mx-auto">
          <div 
            ref={titleRef}
            className={`text-center mb-12 transition-all duration-1000 ${
              titleInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Nuestras Instalaciones
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Conoce nuestras modernas instalaciones diseñadas para brindarte el mejor servicio
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#179c3c] to-green-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div 
            ref={galleryRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Estación Principal */}
            <div className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 ${
              galleryInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: galleryInView ? '0ms' : '0ms' }}
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="/estacion/estacion1.jpg" 
                  alt="Estación de Servicio Principal" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {/* Mejorando la visibilidad del texto con mejor gradiente */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent group-hover:from-black/70 transition-all duration-500"></div>
                {/* Agregando sombra adicional para el texto */}
                <div className="absolute bottom-6 left-6 right-6">
                
                  <h3 className="text-white text-2xl font-bold mb-2 drop-shadow-lg">Estación Principal</h3>
                  <p className="text-white/95 text-sm drop-shadow-md leading-relaxed">
                    Moderna infraestructura con tecnología de punta para garantizar un servicio de calidad excepcional
                  </p>
                </div>
              </div>
            </div>

            {/* Vista Exterior */}
            <div className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 ${
              galleryInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: galleryInView ? '200ms' : '0ms' }}
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="/estacion/estacion2.jpg" 
                  alt="Vista Exterior de la Estación" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent group-hover:from-black/70 transition-all duration-500"></div>
                <div className="absolute bottom-6 left-6 right-6">
                 
                  <h3 className="text-white text-2xl font-bold mb-2 drop-shadow-lg">Vista Panorámica</h3>
                  <p className="text-white/95 text-sm drop-shadow-md leading-relaxed">
                    Amplio espacio y fácil acceso para vehículos de todo tipo, diseñado pensando en tu comodidad
                  </p>
                </div>
              </div>
            </div>

            {/* Isla de Combustible 1 */}
            <div className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 ${
              galleryInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: galleryInView ? '400ms' : '0ms' }}
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="/estacion/isla2.jpg" 
                  alt="Isla de Combustible Premium" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent group-hover:from-black/70 transition-all duration-500"></div>
                <div className="absolute bottom-6 left-6 right-6">
                 
                  <h3 className="text-white text-2xl font-bold mb-2 drop-shadow-lg">Biomax</h3>
                  <p className="text-white/95 text-sm drop-shadow-md leading-relaxed">
                    Combustible de la más alta calidad con certificaciones internacionales para el mejor rendimiento
                  </p>
                </div>
              </div>
            </div>

            {/* Isla de Combustible 2 */}
            <div className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 ${
              galleryInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: galleryInView ? '600ms' : '0ms' }}
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="/estacion/isla1.jpg" 
                  alt="Segunda Isla de Servicio" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent group-hover:from-black/70 transition-all duration-500"></div>
                <div className="absolute bottom-6 left-6 right-6">
               
                  <h3 className="text-white text-2xl font-bold mb-2 drop-shadow-lg">Factura Electrónica</h3>
                  <p className="text-white/95 text-sm drop-shadow-md leading-relaxed">
                    Recibe Factura electrónica de tus consumos 
                  </p>
                </div>
              </div>
            </div>
          </div>


        </div>
      </section>
    </>
  )
}
