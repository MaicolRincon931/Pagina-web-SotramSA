
import { useInView } from 'react-intersection-observer';

export default function ViajeSeguro() {
  // Hooks para animaciones de entrada
  const [titleRef, titleInView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [introRef, introInView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [programsRef, programsInView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const [policyRef, policyInView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-[#1a365d] to-[#2d5a87] text-white overflow-hidden min-h-[80vh]">
        <div className="absolute inset-0 bg-black/30"></div>
        
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/viajeSeguro/conductor2.jpg" 
            alt="Conductor profesional SOTRAM" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/70 to-[#2d5a87]/90"></div>
        </div>

        <div className="relative container mx-auto px-6 h-full flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            {/* Contenido del Título */}
            <div 
              ref={titleRef}
              className={`transition-all duration-1000 ${
                titleInView 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 -translate-x-8'
              }`}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Tu seguridad no es una{' '}
                <span className="text-[#22c55e]">opción</span>,<br />
                es nuestra{' '}
                <span className="text-[#22c55e]">operación</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed max-w-2xl">
                Más de una década comprometidos con tu bienestar y el de tu familia
              </p>
            </div>

            {/* Imagen del Conductor */}
             <div 
               className={`relative transition-all duration-1000 delay-300 ${
                 titleInView 
                   ? 'opacity-100 translate-x-0 scale-100' 
                   : 'opacity-0 translate-x-8 scale-95'
               }`}
             >
               <div className="relative">
                 <div className="absolute -inset-4 bg-gradient-to-r from-[#22c55e]/20 to-blue-500/20 rounded-3xl blur-xl"></div>
                 <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-4 border border-white/20">
                   <img 
                     src="/viajeSeguro/conductor2.jpg" 
                     alt="Conductor profesional SOTRAM" 
                     className="w-full h-96 md:h-[28rem] lg:h-[32rem] object-cover rounded-2xl shadow-2xl"
                   />
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Párrafo Introductorio */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div 
            ref={introRef}
            className={`max-w-4xl mx-auto text-center transition-all duration-1000 delay-200 ${
              introInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              En SOTRAM, la seguridad es la base de todo lo que hacemos. Entendemos la responsabilidad 
              que implica transportar vidas y por eso hemos desarrollado uno de los programas de seguridad 
              más completos del sector y estipulados en nuestro{' '}
              <span className="font-semibold text-[#22c55e]">
                Plan Estratégico de Seguridad Vial (PESV)
              </span>.
            </p>
          </div>
        </div>
      </section>

      {/* Nuestros Programas de Seguridad en Acción */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div 
            ref={programsRef}
            className={`text-center mb-16 transition-all duration-1000 ${
              programsInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Nuestros Programas de{' '}
              <span className="text-[#22c55e]">Seguridad en Acción</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Control de Velocidad */}
            <div 
              className={`bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100 transition-all duration-700 ${
                programsInView 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 -translate-x-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Control de Velocidad</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Desde 2011, contamos con un sistema de monitoreo satelital (GPS) que nos permite 
                    visualizar en tiempo real la velocidad de nuestros vehículos, asegurando que siempre 
                    se respeten los límites establecidos por el Código Nacional de Tránsito.
                  </p>
                </div>
              </div>
            </div>

            {/* Prevención de Fatiga */}
            <div 
              className={`bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100 transition-all duration-700 ${
                programsInView 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-8'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Prevención de Fatiga</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Regulamos estrictamente las horas de conducción y promovemos pausas activas para 
                    garantizar que nuestros conductores estén siempre alerta y en óptimas condiciones 
                    para llevarte de forma segura.
                  </p>
                </div>
              </div>
            </div>

            {/* Cero Distracciones */}
            <div 
              className={`bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100 transition-all duration-700 ${
                programsInView 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 -translate-x-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18 12M6 6l12 12" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Cero Distracciones</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Tenemos una política de cero tolerancia al uso de equipos de comunicación mientras 
                    se conduce. Capacitamos a nuestro equipo para mantener el 100% de su atención en el camino.
                  </p>
                </div>
              </div>
            </div>

            {/* Selección Rigurosa de Conductores */}
            <div 
              className={`bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100 transition-all duration-700 ${
                programsInView 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-8'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Selección Rigurosa de Conductores</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Solo los mejores conducen para SOTRAM. Nuestro proceso de selección exige un mínimo 
                    de dos años de experiencia, realiza pruebas de aptitud y verifica antecedentes para 
                    garantizar que estás en las mejores manos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Política de Calidad y Seguridad */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div 
            ref={policyRef}
            className={`text-center mb-16 transition-all duration-1000 ${
              policyInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-[#22c55e] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Política de{' '}
              <span className="text-[#22c55e]">Calidad y Seguridad</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Nuestro compromiso inquebrantable con la excelencia y la protección de nuestros pasajeros
            </p>
          </div>

          {/* Principios de Calidad */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div 
              className={`text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-700 ${
                policyInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Cumplimiento Total</h3>
              <p className="text-gray-600 leading-relaxed">
                El cumplimiento de los requisitos pactados con los clientes y definidos por la organización.
              </p>
            </div>

            <div 
              className={`text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-700 ${
                policyInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Prevención Activa</h3>
              <p className="text-gray-600 leading-relaxed">
                La prevención de lesiones y enfermedades laborales en todos nuestros procesos.
              </p>
            </div>

            <div 
              className={`text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-700 ${
                policyInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16l3-1m-3 1l-3-1" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Marco Legal</h3>
              <p className="text-gray-600 leading-relaxed">
                El cumplimiento de los requisitos mínimos legales aplicables y otros requisitos suscritos.
              </p>
            </div>
          </div>

          {/* Sistemas de Gestión */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div 
              className={`text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-700 ${
                policyInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
              <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Sistema SST</h3>
              <p className="text-gray-600 leading-relaxed">
                La implementación efectiva del SST para la gestión integral de los riesgos laborales.
              </p>
            </div>

            <div 
              className={`text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-700 ${
                policyInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '1000ms' }}
            >
              <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Mejora Continua</h3>
              <p className="text-gray-600 leading-relaxed">
                La mejora continua de los sistemas de gestión en SST y Calidad.
              </p>
            </div>

            <div 
              className={`text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-700 ${
                policyInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '1200ms' }}
            >
              <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Certificación</h3>
              <p className="text-gray-600 leading-relaxed">
                Mantenimiento de estándares certificados de calidad y seguridad operacional.
              </p>
            </div>
          </div>

          {/* Objetivos de la Política de SST */}
          <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-[#22c55e] rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Objetivos de la Política de{' '}
                <span className="text-[#22c55e]">SST</span>
              </h3>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Imagen de Reunión - Lado Derecho */}
              <div 
                className={`relative transition-all duration-1000 delay-500 order-2 lg:order-2 ${
                  policyInView 
                    ? 'opacity-100 translate-x-0 scale-100' 
                    : 'opacity-0 translate-x-8 scale-95'
                }`}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-[#22c55e]/20 to-blue-500/20 rounded-3xl blur-xl"></div>
                  <div className="relative bg-white/50 backdrop-blur-sm rounded-3xl p-4 border border-gray-200/50">
                    <img 
                      src="/viajeSeguro/reunion.jpg" 
                      alt="Reunión de seguridad SOTRAM" 
                      className="w-full h-80 md:h-96 object-cover rounded-2xl shadow-2xl"
                    />
                    <div className="absolute bottom-6 left-6 bg-[#22c55e]/90 backdrop-blur-sm text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg">
                      Capacitación SST
                    </div>
                  </div>
                </div>
              </div>

              {/* Objetivos - Lado Izquierdo */}
              <div className="grid gap-8 order-1 lg:order-1">
                <div 
                  className={`text-center transition-all duration-700 ${
                    policyInView 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '1400ms' }}
                >
                  <div className="w-16 h-16 bg-[#22c55e] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                    01
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">Identificación</h4>
                  <p className="text-gray-600 leading-relaxed max-w-md mx-auto">
                    Identificar los peligros, evaluar y valorar los riesgos y establecer los respectivos controles.
                  </p>
                </div>

                <div 
                  className={`text-center transition-all duration-700 ${
                    policyInView 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '1600ms' }}
                >
                  <div className="w-16 h-16 bg-[#22c55e] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                    02
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">Protección</h4>
                  <p className="text-gray-600 leading-relaxed max-w-md mx-auto">
                    Proteger la seguridad y salud de todos los trabajadores mediante la mejora continua del SG-SST.
                  </p>
                </div>

                <div 
                  className={`text-center transition-all duration-700 ${
                    policyInView 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: '1800ms' }}
                >
                  <div className="w-16 h-16 bg-[#22c55e] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                    03
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">Cumplimiento</h4>
                  <p className="text-gray-600 leading-relaxed max-w-md mx-auto">
                    Cumplir la normatividad nacional vigente aplicable en materia de riesgos laborales.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Imágenes de Apoyo */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img 
                src="/viajeSeguro/conductor1.jpg" 
                alt="Conductor profesional" 
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-semibold">Conductores Profesionales</h4>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img 
                src="/viajeSeguro/camaras.jpg" 
                alt="Sistema de cámaras de seguridad" 
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-semibold">Monitoreo 24/7</h4>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img 
                src="/viajeSeguro/buspordentro.jpg" 
                alt="Interior seguro del bus" 
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-semibold">Comodidad y Seguridad</h4>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
