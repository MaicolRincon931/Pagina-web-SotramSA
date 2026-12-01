import { navBarUser } from "../data/dataHeader";

export default function Footer() {
  return (
    <footer className="bg-[#179c3c] text-white">
      {/* Sección de logos */}
      <div className="bg-white py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-center items-center gap-8">
          <img
            src="/logo png.png"
            alt="SOTRAM Logo"
            className="h-12 object-contain"
          />
          <img
            src="/Logo-Vigilados_Color_PNG.png"
            alt="Vigilado SuperTransporte"
            className="h-12 object-contain"
          />
        </div>
      </div>

      {/* Contenido principal del footer */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Oficina Madrid */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-white"></span> Oficina Madrid
            </h3>
            <p className="text-sm mb-2">
              Sociedad Operadora de Transporte Multimodal
            </p>
            <p className="text-sm mb-2">
              Servicio de calidad en movilidad
            </p>
            <p className="text-sm flex items-center gap-1">
              📍 Madrid, Cundinamarca
            </p>
            <p className="text-sm flex items-center gap-1">
              🏢 Calle 7 N° 21 - 23, Barrio El Sociego
            </p>
          </div>

          {/* Oficina Bogotá */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-white"></span> Oficina Bogotá
            </h3>
            <p className="text-sm flex items-center gap-1">
              📍 Bogotá D.C.
            </p>
            <p className="text-sm flex items-center gap-1">
              🏢 Calle 20 # 82-52 Oficina 408
            </p>
            <p className="text-sm flex items-center gap-1">
              🏢 Centro Empresarial Hayuelos
            </p>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contacto</h3>
            <p className="text-sm flex items-center gap-1">
              📞 RadioTaxi: 825 5000
            </p>
            <p className="text-sm flex items-center gap-1">
              ☎️ Teléfono: 825 0101
            </p>
            <p className="text-sm flex items-center gap-1">
              🕒 Lunes a Viernes: 8:00 AM - 5:00 PM
            </p>
            <p className="text-sm flex items-center gap-1">
              📧 sotramsa25@gmail.com
            </p>
            <p className="text-sm flex items-center gap-1">
              📧 calidad@sotramsa.com
            </p>
          </div>

          {/* Enlaces */}
          <div>
            <h3 className="text-lg font-bold mb-4">Enlaces</h3>
            <ul className="space-y-2">
              {navBarUser.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    className="text-sm hover:underline transition-colors block"
                  >
                    - {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Línea inferior */}
      <div className="bg-green-900 py-4 px-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} SOTRAM. Todos los derechos reservados.
        </p>
        <p className="text-xs mt-1 text-green-200">
          Vigilado por la Superintendencia de Transporte
        </p>
      </div>
    </footer>
  );
}
