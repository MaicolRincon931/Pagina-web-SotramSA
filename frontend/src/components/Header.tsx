//import { colors } from "../data/colors";
import { navBarUser, navBarAdmin } from "../data/dataHeader";
import { logout } from "../api/AuthAPI";
import OptimizedImage from './OptimizedImage';

//import { IoLocationSharp } from "react-icons/io5";
//import { MdEmail } from "react-icons/md";
import { FaBars } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { useState, useEffect } from "react";
import { useTheme } from '../hooks/theme';
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid';
import { useNavigate } from "react-router-dom"; // Asegúrate de usar react-router-dom v6

type HeaderProps = {
  admin: boolean;
};

export default function Header({ admin }: HeaderProps) {
  const navBar = admin ? navBarAdmin : navBarUser;
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error durante el logout:', error);
    }
    navigate("/");
  };

  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Navbar */}
      <nav
        className={`px-4 md:px-0 transition-all duration-500 ease-in-out relative ${scrolled
          ? theme === 'dark'
            ? 'bg-gray-900/95 backdrop-blur-xl shadow-2xl border-b border-green-500/20 fixed top-0 left-0 w-full z-50'
            : 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-green-500/20 fixed top-0 left-0 w-full z-50'
          : theme === 'dark'
            ? 'bg-gray-900 border-b border-transparent'
            : 'bg-white border-b border-transparent'
          }`}
      >
        {/* Gradiente sutil en la parte inferior */}
        <div className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-green-500/60 to-transparent transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`}></div>
        <div className="flex items-center justify-between max-w-6xl mx-auto lg:max-w-none lg:mx-10 py-4">
          {/* Logo desde base de datos o estilo Figma */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate("/")} 
              className="focus:outline-none flex items-center gap-3 group transition-all duration-300 ease-in-out hover:scale-105 px-2 py-1 rounded-lg hover:bg-green-50 dark:hover:bg-green-500/10"
            >
              <div className="relative">
                <OptimizedImage
                  src="/logo png.png"
                  alt="Logo SOTRAM"
                  className="h-10 w-auto object-contain transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-lg"
                  width={60}
                  height={40}
                  priority={true}
                  onError={() => {
                    console.error('❌ Error al cargar el logo desde public folder');
                  }}
                />
              </div>


              <span className={`text-xl font-extrabold ${theme === 'dark' ? 'text-green-400' : 'text-green-800'}`}>SOTRAM</span>
              {admin ? (
                <span className={`ml-5 text-sm font-bold ${theme === 'dark' ? 'text-green-300' : 'text-green-900'}`}>Admin</span>
              ) : null}
            </button>
          </div>

          {/* Botón hamburguesa en móvil y tablet */}
          <button className={`lg:hidden text-2xl ${theme === 'dark' ? 'text-primary' : 'text-primary'} hover:text-green-600`} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <IoMdClose /> : <FaBars />}
          </button>

          {/* Menú desktop - Enlaces centrales (solo en pantallas grandes) */}
          <ul className="hidden lg:flex items-center gap-8 flex-1 justify-center">
            {navBar.map((item) => (
              <li
                key={item.id}
                className={`font-semibold text-sm relative group ${theme === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}
              >
                <a 
                  href={item.url} 
                  className={`relative px-3 py-2 rounded-lg transition-all duration-300 ease-in-out
                    ${theme === 'dark' 
                      ? 'hover:text-green-400 hover:bg-green-500/10' 
                      : 'hover:text-green-700 hover:bg-green-50'
                    }
                    transform hover:scale-105 hover:-translate-y-0.5`}
                >
                  {item.title}
                </a>
                <span className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[2px] w-0 group-hover:w-3/4 transition-all duration-300 ease-out bg-gradient-to-r from-green-500 to-green-600 rounded-full`}></span>
              </li>
            ))}
          </ul>

          {/* Botones de acción - Extremo derecho (solo en pantallas grandes) */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              aria-label="Cambiar tema"
              className={`cursor-pointer rounded-full p-2.5 border-2 transition-all duration-300 focus:outline-none transform hover:scale-110 hover:rotate-12 hover:shadow-lg
                ${theme === 'dark' 
                  ? 'bg-gray-800/80 border-green-400/50 text-green-400 hover:bg-green-500/20 hover:border-green-400' 
                  : 'bg-white/80 border-green-500/50 text-green-600 hover:bg-green-50 hover:border-green-500'
                }`}
            >
              {theme === 'dark' ? (
                <SunIcon className="h-5 w-5" />
              ) : (
                <MoonIcon className="h-5 w-5" />
              )}
            </button>
            {!admin ? (
              <a
                href="/login"
                className="cursor-pointer px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 transform hover:scale-105 hover:shadow-lg hover:-translate-y-0.5"
              >
                Ingresar
              </a>
            ) : (
              <button
                onClick={handleLogout}
                className="cursor-pointer px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 transform hover:scale-105 hover:shadow-lg hover:-translate-y-0.5"
              >
                Salir
              </button>
            )}
          </div>
        </div>

        {/* Menú móvil */}
        {isOpen && (
          <ul className={`md:hidden mt-4 flex flex-col items-center gap-6 ${theme === 'dark' ? 'glass-dark' : 'glass'} p-6 rounded-2xl shadow-lg border border-[#179c3c]/20 dark:border-[#179c3c]/30 mx-2 fade-in`}>
            {navBar.map((item) => (
              <li key={item.id} className="w-full flex justify-center">
                <a
                  href={item.url}
                  className={`block font-bold text-lg w-full text-center py-2 rounded-xl transition-colors ${theme === 'dark' ? 'text-white hover:bg-[#179c3c]/10' : 'text-gray-900 hover:bg-[#179c3c]/10'}`}
                >
                  {item.title}
                </a>
              </li>
            ))}
            <li className="w-full flex flex-col items-center gap-3 mt-2">
              <button
                onClick={toggleTheme}
                aria-label="Cambiar tema"
                className={`rounded-full p-3 border transition-colors duration-200 focus:outline-none
                  ${theme === 'dark' ? 'bg-gray-800 border-primary text-white hover:bg-primary/80' : 'bg-white border-primary text-primary hover:bg-primary/10'}`}
              >
                {theme === 'dark' ? (
                  <SunIcon className="h-5 w-5 text-white" />
                ) : (
                  <MoonIcon className="h-5 w-5" />
                )}
              </button>
              {!admin ? (
                <a
                  href="/login"
                  className={`block font-bold text-lg px-4 py-2 rounded-xl text-center bg-[#179c3c] text-white hover:bg-[#179c3c]/90 w-full`}
                >
                  Ingresar
                </a>
              ) : (
                <a
                  href="/"
                  className={`block font-bold text-lg px-4 py-2 rounded-xl text-center bg-[#179c3c] text-white hover:bg-[#179c3c]/90 w-full`}
                >
                  Salir
                </a>
              )}
            </li>
          </ul>
        )}
      </nav>
    </>
  );
}
