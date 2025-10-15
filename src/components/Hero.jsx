import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  const logoRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.5, rotation: -10 },
      { opacity: 1, scale: 1, rotation: 0, duration: 1, ease: 'elastic.out(1, 0.5)' }
    )
    .fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo(
      subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    )
    .fromTo(
      ctaRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
      '-=0.3'
    );
  }, []);

  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #4AB69C 0%, #FFACAE 50%, #004A4F 100%)'
      }}
    >
      {/* Overlay decorativo suave */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10"></div>
      
      {/* Patrón de fondo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Contenido */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img 
            ref={logoRef}
            src="/Logo2.png" 
            alt="Todo a Bordo" 
            className="h-60 md:h-68 lg:h-52 w-auto object-contain drop-shadow-2xl"
          />
        </div>

        <h1 
          ref={titleRef}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
        >
          Nuestros Productos
        </h1>
        
        <p 
          ref={subtitleRef}
          className="text-xl md:text-2xl text-white text-opacity-95 mb-10 font-light max-w-3xl mx-auto"
        >
          Descubre la mejor selección de artículos de viaje. Calidad y estilo en cada producto.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToProducts}
            className="group relative px-128 py-4 bg-white text-secondary font-bold text-lg rounded-full hover:bg-accent transition-all duration-300 shadow-2xl hover:shadow-accent/50 hover:scale-105"
          >
            <span className="relative z-10">Explorar Productos</span>
            <div className="absolute inset-0 bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </button>
          
          <button
            onClick={scrollToProducts}
            className="px-8 py-4 border-2 border-white text-white font-semibold text-lg rounded-full hover:bg-white hover:text-secondary transition-all duration-300"
          >
            Ver Catálogo
          </button>
        </div>

        {/* Scroll indicator */}
       
      </div>

      {/* Elementos decorativos flotantes con colores de la paleta */}
      <div className="absolute top-20 left-10 w-24 h-24 rounded-full opacity-30 blur-2xl animate-pulse" 
           style={{ background: '#FFACAE' }}></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full opacity-25 blur-2xl animate-pulse" 
           style={{ background: '#4AB69C', animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 right-20 w-20 h-20 rounded-full opacity-20 blur-xl animate-pulse" 
           style={{ background: '#004A4F', animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-1/3 left-1/4 w-32 h-32 rounded-full opacity-15 blur-2xl animate-pulse" 
           style={{ background: '#FFACAE', animationDelay: '1.5s' }}></div>
      <div className="absolute top-1/4 right-1/3 w-28 h-28 rounded-full opacity-20 blur-2xl animate-pulse" 
           style={{ background: '#4AB69C', animationDelay: '2s' }}></div>
    </div>
  );
};

export default Hero;
