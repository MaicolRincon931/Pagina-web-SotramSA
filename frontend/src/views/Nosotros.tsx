import { useInView } from 'react-intersection-observer'

export default function Nosotros() {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [historyRef, historyInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [bannerRef, bannerInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [galleryRef, galleryInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative py-24 px-4 sm:px-6 lg:px-8 text-white overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/nosotros/buses frontal.jpg" 
            alt="Buses SOTRAM frontal" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#22c55e]/60 to-[#16a34a]/60"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto text-center">
          <div 
            className={`transition-all duration-1000 ${
              heroInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight drop-shadow-2xl">
              La historia de una empresa que{' '}
              <span className="text-yellow-300">mueve al municipio</span>
            </h1>
            <div className="w-24 h-1 bg-yellow-300 mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Historia Section */}
      <section 
        ref={historyRef}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50"
      >
        <div className="max-w-5xl mx-auto">
          <div 
            className={`transition-all duration-1000 delay-200 ${
              historyInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-l-8 border-[#22c55e]">
              <div className="prose prose-lg md:prose-xl max-w-none">
                <p className="text-gray-700 leading-relaxed mb-8 text-lg md:text-xl">
                  Hace <span className="font-bold text-[#22c55e] text-2xl">50 años</span>, en el corazón de Madrid Cundinamarca, nació{' '}
                  <span className="font-bold text-gray-900 bg-[#22c55e]/10 px-2 py-1 rounded">SOTRAM S.A.</span> (Sociedad Operadora de Transporte Multimodal) 
                  con una promesa clara la cual es ofrecer a nuestros pasajeros un servicio de transporte de máxima calidad, 
                  marcado por el confort, la tecnología y sobre todo, la seguridad.
                </p>
                
                <p className="text-gray-700 leading-relaxed mb-8 text-lg md:text-xl">
                  Lo que comenzó como una ruta, hoy es el motor que conecta a miles de personas con las ciudades principales del país. 
                  Somos más que una empresa de transporte; somos parte del tejido social de Cundinamarca, facilitando el acceso al trabajo, 
                  la educación y lo más importante, al reencuentro con los seres queridos.
                </p>
                
                <div className="bg-[#22c55e]/5 rounded-2xl p-6 mb-8 border-l-4 border-[#22c55e]">
                  <p className="text-gray-700 leading-relaxed text-lg md:text-xl">
                    Nuestro compromiso va enlazado como prioridad y responsabilidad con la{' '}
                    <span className="font-bold text-[#22c55e] text-xl">Seguridad Vial</span> que es la columna vertebral de nuestra operación. 
                    A través de él y con el liderazgo de nuestro Gerente General,{' '}
                    <span className="font-bold text-gray-900">Mario de Jesús Loaiza Suarez</span>, garantizamos que cada viaje 
                    cumpla con los más altos estándares.
                  </p>
                </div>
                
                <p className="text-gray-700 leading-relaxed text-lg md:text-xl font-medium">
                  Nuestra visión es seguir liderando el sector, siendo siempre sinónimo de{' '}
                  <span className="font-bold text-[#22c55e] text-xl">confianza y responsabilidad</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner Comprometidos Contigo */}
      <section 
        ref={bannerRef}
        className="relative py-24 px-4 sm:px-6 lg:px-8 text-white overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/nosotros/buses.jpg" 
            alt="Buses SOTRAM" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-blue-800/90"></div>
        </div>
        
        <div className="relative max-w-5xl mx-auto text-center">
          <div 
            className={`transition-all duration-1000 ${
              bannerInView 
                ? 'opacity-100 translate-y-0 scale-100' 
                : 'opacity-0 translate-y-8 scale-95'
            }`}
          >
            <div className="inline-block bg-yellow-400 text-blue-900 px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wide mb-6">
              Nuestro Compromiso
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 drop-shadow-2xl">
              Comprometidos contigo
            </h2>
            <p className="text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto drop-shadow-lg">
              En SOTRAM creemos que el transporte es más que movilizar personas: 
              es generar <span className="font-bold text-yellow-300">confianza</span>, <span className="font-bold text-yellow-300">bienestar</span> y <span className="font-bold text-yellow-300">progreso</span>
            </p>
          </div>
        </div>
      </section>

      {/* Galería de Personal y Buses */}
      <section 
        ref={galleryRef}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <div 
            className={`text-center mb-16 transition-all duration-1000 ${
              galleryInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="inline-block bg-[#22c55e] text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wide mb-6">
              Conoce Nuestro Equipo
            </div>
            <h3 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Nuestro <span className="text-[#22c55e]">Equipo</span> y <span className="text-[#22c55e]">Flota</span>
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Conoce a las personas y los vehículos que hacen posible nuestro servicio de calidad
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Personal */}
            <div 
              className={`transition-all duration-1000 delay-200 ${
                galleryInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img 
                    src="/nosotros/personal.jpg" 
                    alt="Personal SOTRAM" 
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="bg-[#22c55e] inline-block px-3 py-1 rounded-full text-sm font-bold mb-3">
                      EQUIPO
                    </div>
                    <h4 className="text-2xl font-bold mb-2">Nuestro Personal</h4>
                    <p className="text-white/90">Equipo comprometido con la excelencia</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Admin */}
            <div 
              className={`transition-all duration-1000 delay-400 ${
                galleryInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img 
                    src="/nosotros/admin.jpg" 
                    alt="Administración SOTRAM" 
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="bg-blue-600 inline-block px-3 py-1 rounded-full text-sm font-bold mb-3">
                      LIDERAZGO
                    </div>
                    <h4 className="text-2xl font-bold mb-2">Administración</h4>
                    <p className="text-white/90">Liderazgo y gestión estratégica</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Buses */}
            <div 
              className={`transition-all duration-1000 delay-600 ${
                galleryInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img 
                    src="/nosotros/buses.jpg" 
                    alt="Flota de buses SOTRAM" 
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="bg-yellow-500 text-black inline-block px-3 py-1 rounded-full text-sm font-bold mb-3">
                      FLOTA
                    </div>
                    <h4 className="text-2xl font-bold mb-2">Nuestra Flota</h4>
                    <p className="text-white/90">Vehículos modernos y seguros</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Conductores y Buses - Destacado */}
          <div 
            className={`transition-all duration-1000 delay-800 ${
              galleryInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative group cursor-pointer">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src="/nosotros/conductores y buses.jpg" 
                  alt="Conductores y buses SOTRAM" 
                  className="w-full h-96 md:h-[500px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
