import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { getActiveSocialMedia, getSocialIcon } from '../config/socialMedia.jsx';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);
  const overlayRef = useRef(null);
  const socialLinksRef = useRef([]);
  
  // Obtener redes sociales activas desde la configuración
  const socialLinks = getActiveSocialMedia();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (isOpen) {
      // Animación de apertura
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        display: 'block'
      });

      gsap.to(sidebarRef.current, {
        x: 0,
        duration: 0.5,
        ease: 'power3.out'
      });

      // Animar los enlaces sociales con stagger
      gsap.fromTo(
        socialLinksRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.1,
          delay: 0.3,
          ease: 'power2.out'
        }
      );
    } else {
      // Animación de cierre
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        display: 'none'
      });

      gsap.to(sidebarRef.current, {
        x: '100%',
        duration: 0.4,
        ease: 'power3.in'
      });
    }
  }, [isOpen]);

  return (
    <>
      {/* Botón Hamburguesa Flotante - Estilo Minimalista */}
      <button
        onClick={toggleMenu}
        className={`fixed top-6 right-6 z-50 w-14 h-14 flex items-center justify-center rounded-full shadow-2xl transition-all duration-300 hover:scale-110 ${
          isOpen ? 'bg-secondary' : 'bg-white hover:shadow-primary/50'
        }`}
        aria-label="Toggle menu"
      >
        <div className="w-6 h-5 flex flex-col justify-between">
          <span
            className={`block h-0.5 w-full transition-all duration-300 ${
              isOpen ? 'rotate-45 translate-y-2 bg-white' : 'bg-secondary'
            }`}
          ></span>
          <span
            className={`block h-0.5 w-full transition-all duration-300 ${
              isOpen ? 'opacity-0 bg-white' : 'bg-secondary'
            }`}
          ></span>
          <span
            className={`block h-0.5 w-full transition-all duration-300 ${
              isOpen ? '-rotate-45 -translate-y-2 bg-white' : 'bg-secondary'
            }`}
          ></span>
        </div>
      </button>

      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={toggleMenu}
        className="fixed inset-0 bg-black bg-opacity-50 z-40 hidden"
        style={{ opacity: 0 }}
      ></div>

      {/* Sidebar - Estilo Minimalista */}
      <div
        ref={sidebarRef}
        className="fixed top-0 right-0 h-full w-24 z-40 shadow-2xl"
        style={{ 
          transform: 'translateX(100%)',
          background: '#FAFAFA'
        }}
      >
        {/* Contenido del Sidebar */}
        <div className="h-full flex flex-col justify-center items-center px-4">
          {/* Redes Sociales - Dinámicas desde configuración */}
          <div className="flex flex-col gap-6 items-center">
            {socialLinks.map((social, index) => (
              <a
                key={social.id}
                ref={(el) => (socialLinksRef.current[index] = el)}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group transition-all duration-300 hover:scale-110"
                style={{ opacity: 0 }}
                title={social.name}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 group-hover:shadow-xl"
                  style={{ backgroundColor: social.color }}
                >
                  {getSocialIcon(social.id)}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
