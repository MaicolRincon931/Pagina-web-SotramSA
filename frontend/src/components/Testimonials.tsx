import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  comment: string;
  route: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "María González",
    location: "Bogotá",
    rating: 5,
    comment: "Excelente servicio, siempre puntuales y muy cómodos los buses. He viajado con SOTRAM por más de 10 años y nunca me han fallado.",
    route: "Bogotá - Mosquera",
    date: "Diciembre 2024"
  },
  {
    id: 2,
    name: "Carlos Rodríguez",
    location: "Funza",
    rating: 5,
    comment: "La mejor empresa de transporte de la región. Conductores muy profesionales y buses en excelente estado. Totalmente recomendado.",
    route: "Funza - Calle 80",
    date: "Noviembre 2024"
  },
  {
    id: 3,
    name: "Ana Martínez",
    location: "Soacha",
    rating: 4,
    comment: "Muy buen servicio, precios justos y horarios cumplidos. Me siento segura viajando con ellos, especialmente en las noches.",
    route: "Soacha - Bogotá",
    date: "Diciembre 2024"
  },
  {
    id: 4,
    name: "Jorge Herrera",
    location: "Madrid",
    rating: 5,
    comment: "50 años de experiencia se notan. Servicio de calidad, buses modernos con GPS y conductores muy amables. Una empresa confiable.",
    route: "Madrid - Siberia",
    date: "Octubre 2024"
  },
  {
    id: 5,
    name: "Lucía Vargas",
    location: "Mosquera",
    rating: 5,
    comment: "Viajo diariamente por trabajo y SOTRAM nunca me ha dejado plantada. Excelente frecuencia y muy buena atención al cliente.",
    route: "Mosquera - Bogotá",
    date: "Noviembre 2024"
  },
  {
    id: 6,
    name: "Pedro Sánchez",
    location: "Canoas",
    rating: 4,
    comment: "Muy satisfecho con el servicio. Los buses son cómodos y el personal siempre muy atento. Una empresa que realmente se preocupa por sus usuarios.",
    route: "Canoas - Calle 80",
    date: "Diciembre 2024"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
  };

  const prevTestimonial = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="relative py-16 bg-gradient-to-br from-green-50 to-white overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-green-200/20"
            style={{
              width: `${Math.random() * 80 + 30}px`,
              height: `${Math.random() * 80 + 30}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 6 + 8}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Título de la sección */}
        <div className="text-center mb-12">
          <h2 className={`text-3xl md:text-4xl font-bold text-green-700 mb-4 transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            Lo que dicen nuestros usuarios
          </h2>
          <p className={`text-lg text-gray-600 max-w-2xl mx-auto transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.2s' }}>
            50 años conectando vidas, creando historias y construyendo confianza
          </p>
        </div>

        {/* Carrusel de testimonios */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div className={`bg-white rounded-xl shadow-xl p-8 mx-4 transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: `${index * 0.1}s` }}>
                    {/* Icono de comillas */}
                    <div className="flex justify-center mb-6">
                      <div className="bg-green-100 p-3 rounded-full">
                        <Quote className="w-6 h-6 text-green-600" />
                      </div>
                    </div>

                    {/* Comentario */}
                    <p className="text-gray-700 text-lg leading-relaxed mb-6 text-center italic">
                      "{testimonial.comment}"
                    </p>

                    {/* Calificación */}
                    <div className="flex justify-center mb-4">
                      <div className="flex space-x-1">
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>

                    {/* Información del usuario */}
                    <div className="text-center">
                      <h4 className="font-bold text-green-700 text-lg mb-1">
                        {testimonial.name}
                      </h4>
                      <p className="text-gray-600 text-sm mb-2">
                        {testimonial.location}
                      </p>
                      <div className="text-xs text-gray-500">
                        <p className="mb-1">Ruta: {testimonial.route}</p>
                        <p>{testimonial.date}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controles del carrusel */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
          >
            <ChevronLeft className="w-6 h-6 text-green-600 group-hover:text-green-700" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
          >
            <ChevronRight className="w-6 h-6 text-green-600 group-hover:text-green-700" />
          </button>

          {/* Indicadores */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-green-600 scale-125' 
                    : 'bg-gray-300 hover:bg-green-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Estadísticas de satisfacción */}
        <div className={`mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.6s' }}>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-3xl font-bold text-green-600 mb-2">4.8/5</div>
              <div className="flex justify-center mb-2">
                {renderStars(5)}
              </div>
              <p className="text-gray-600 text-sm">Calificación promedio</p>
            </div>
          </div>

          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
              <p className="text-gray-600 text-sm">Usuarios satisfechos</p>
            </div>
          </div>

          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-3xl font-bold text-green-600 mb-2">15K+</div>
              <p className="text-gray-600 text-sm">Reseñas positivas</p>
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
            transform: translateY(-15px) rotate(3deg);
          }
        }
      `}</style>
    </div>
  );
}