import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const ProductCard = ({ product, onClick }) => {
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    
    // Animación de entrada
    gsap.fromTo(
      card,
      { 
        opacity: 0, 
        y: 50,
        scale: 0.95
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top bottom-=100',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Efecto hover mejorado
    const handleMouseEnter = () => {
      gsap.to(card, {
        y: -15,
        duration: 0.4,
        ease: 'power2.out'
      });
      gsap.to(imageRef.current, {
        scale: 1.15,
        duration: 0.5,
        ease: 'power2.out'
      });
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        y: 0,
        duration: 0.4,
        ease: 'power2.out'
      });
      gsap.to(imageRef.current, {
        scale: 1,
        duration: 0.5,
        ease: 'power2.out'
      });
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3
      });
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={() => onClick(product)}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl cursor-pointer transform transition-all duration-300"
    >
      {/* Imagen */}
      <div className="relative h-80 overflow-hidden bg-gray-100 flex items-center justify-center">
        {product.images && product.images.length > 0 && product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-115"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = `
                <div class="flex flex-col items-center justify-center h-full text-gray-400 p-4">
                  <svg class="w-16 h-16 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <p class="text-sm">Sin imagen</p>
                </div>
              `;
            }}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <svg className="w-16 h-16 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <p className="text-sm">Sin imagen</p>
          </div>
        )}
        
        {/* Overlay oscuro en hover */}
        <div 
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-t from-pure-black/60 via-pure-black/20 to-transparent opacity-0 transition-opacity duration-300"
        ></div>

        {/* Badge de categoría */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
          <span className="text-xs font-bold text-secondary uppercase tracking-wide">{product.category}</span>
        </div>

        {/* Botón de vista rápida */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="bg-white text-secondary px-6 py-3 rounded-full font-bold shadow-xl hover:bg-accent hover:scale-110 transition-all duration-300">
            Vista Rápida
          </button>
        </div>
      </div>
      
      {/* Contenido */}
      <div className="p-6 bg-white">
        {product.brand && (
          <p className="text-primary text-xs font-bold uppercase tracking-wide mb-1">
            {product.brand}
          </p>
        )}
        <h3 className="text-2xl font-bold text-pure-black mb-2 group-hover:text-primary transition-colors duration-300">
          {product.name}
        </h3>
        {product.color && (
          <p className="text-accent text-sm font-semibold mb-2">
            Color: {product.color}
          </p>
        )}
        <p className="text-dark-text text-sm mb-4 line-clamp-3 leading-relaxed whitespace-pre-line">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Precio</p>
            <span className="text-3xl font-bold text-primary">{product.price}</span>
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-xl hover:bg-secondary transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-xl hover:scale-105">
            Ver Detalles
          </button>
        </div>
      </div>

      {/* Borde decorativo */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary rounded-2xl transition-all duration-300 pointer-events-none"></div>
    </div>
  );
};

export default ProductCard;
