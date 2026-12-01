import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import OptimizedImage from './OptimizedImage';

export default function Gallery() {
  return (
    <section className="bg-gradient-to-b from-white via-green-50 to-gray-100 dark:from-gray-900 dark:via-green-950 dark:to-gray-900 py-16 px-6 transition-colors">
      <div className="max-w-4xl mx-auto text-center fade-in">
        <h2 className="text-4xl font-extrabold text-[#179c3c] dark:text-green-300 mb-8 tracking-tight drop-shadow-lg">Galería</h2>
        <Carousel
          autoPlay
          infiniteLoop
          showThumbs={false}
          showStatus={false}
          showIndicators={true}
        >
          <div className="glass shadow-xl">
            <OptimizedImage 
              src="/galeria/capacitacion.jpg" 
              alt="Capacitación de personal" 
              className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-105" 
              width={800}
              height={600}
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <p className="legend bg-[#179c3c] bg-opacity-90 text-white rounded-b-xl">Capacitación de personal</p>
          </div>
          <div className="glass shadow-xl">
            <OptimizedImage 
              src="/galeria/anyicar.JPG" 
              alt="Vehículo Anyicar" 
              className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-105" 
              width={800}
              height={600}
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <p className="legend bg-[#179c3c] bg-opacity-90 text-white rounded-b-xl"></p>
          </div>
          <div className="glass shadow-xl">
            <OptimizedImage 
              src="/galeria/capacitacion_2.jpg" 
              alt="Reunión de capacitación" 
              className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-105" 
              width={800}
              height={600}
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <p className="legend bg-[#179c3c] bg-opacity-90 text-white rounded-b-xl">Reunión</p>
          </div>
          <div className="glass shadow-xl">
            <OptimizedImage 
              src="/galeria/bus ruta bojaca.jpg" 
              alt="Bus en ruta Bojacá" 
              className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-105" 
              width={800}
              height={600}
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <p className="legend bg-[#179c3c] bg-opacity-90 text-white rounded-b-xl">Bus en Ruta</p>
          </div>
          <div className="glass shadow-xl">
            <OptimizedImage 
              src="/galeria/bus y conductor de sotram.jpg" 
              alt="Bus y conductor de SOTRAM" 
              className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-105" 
              width={800}
              height={600}
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <p className="legend bg-[#179c3c] bg-opacity-90 text-white rounded-b-xl">Paradero en Madrid</p>
          </div>
          <div className="glass shadow-xl">
            <OptimizedImage 
              src="/galeria/bus y conductores de sotram.jpg" 
              alt="Bus y conductores de SOTRAM" 
              className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-105" 
              width={800}
              height={600}
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <p className="legend bg-[#179c3c] bg-opacity-90 text-white rounded-b-xl">Nuestro personal capacitado</p>
          </div>
          <div className="glass shadow-xl">
            <OptimizedImage 
              src="/galeria/buses y conductores de traines.jpg" 
              alt="Buses y conductores de traines" 
              className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-105" 
              width={800}
              height={600}
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <p className="legend bg-[#179c3c] bg-opacity-90 text-white rounded-b-xl">Nuestro personal capacitado</p>
          </div>
        </Carousel>
      </div>
    </section>
  );
}

