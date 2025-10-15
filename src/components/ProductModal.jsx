import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { getWhatsAppUrl } from '../config/socialMedia.jsx';

const ProductModal = ({ product, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const modalRef = useRef(null);
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Bloquear scroll del body
    document.body.style.overflow = 'hidden';

    // Animación de entrada
    gsap.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3 }
    );

    gsap.fromTo(
      contentRef.current,
      { 
        opacity: 0, 
        scale: 0.8,
        y: 50
      },
      { 
        opacity: 1, 
        scale: 1,
        y: 0,
        duration: 0.4,
        ease: 'back.out(1.7)'
      }
    );

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleClose = () => {
    gsap.to(contentRef.current, {
      opacity: 0,
      scale: 0.8,
      y: 50,
      duration: 0.3,
      ease: 'power2.in'
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      onComplete: onClose
    });
  };

  const nextImage = () => {
    gsap.to(imageRef.current, {
      opacity: 0,
      x: -20,
      duration: 0.2,
      onComplete: () => {
        setCurrentImageIndex((prev) => 
          prev === product.images.length - 1 ? 0 : prev + 1
        );
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.3 }
        );
      }
    });
  };

  const prevImage = () => {
    gsap.to(imageRef.current, {
      opacity: 0,
      x: 20,
      duration: 0.2,
      onComplete: () => {
        setCurrentImageIndex((prev) => 
          prev === 0 ? product.images.length - 1 : prev - 1
        );
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.3 }
        );
      }
    });
  };

  const handleWhatsApp = () => {
    const whatsappUrl = getWhatsAppUrl(product.name, product.price);
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div ref={modalRef} className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4">
      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={handleClose}
        className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
      />

      {/* Modal Content - Responsive */}
      <div
        ref={contentRef}
        className="relative bg-white w-full h-full sm:h-auto sm:rounded-3xl shadow-2xl sm:max-w-5xl sm:max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button - Responsive */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 bg-secondary text-white rounded-full p-2 sm:p-3 shadow-2xl hover:bg-primary hover:rotate-90 transition-all duration-300"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 p-4 sm:p-8">
          {/* Carrusel de Imágenes - Responsive */}
          <div className="relative">
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl sm:rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
              {product.images && product.images.length > 0 && product.images[currentImageIndex] ? (
                <img
                  ref={imageRef}
                  src={product.images[currentImageIndex]}
                  alt={`${product.name} - ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="flex flex-col items-center justify-center h-full text-gray-400">
                        <svg class="w-24 h-24 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                        <p class="text-lg font-semibold">Imagen no disponible</p>
                        <p class="text-sm mt-2">URL: ${product.images[currentImageIndex].substring(0, 50)}...</p>
                      </div>
                    `;
                  }}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <svg className="w-24 h-24 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <p className="text-lg font-semibold">Sin imagen</p>
                  <p className="text-sm mt-2">No hay imágenes disponibles para este producto</p>
                </div>
              )}

              {/* Navegación del carrusel - Responsive */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-primary hover:text-white rounded-full p-2 sm:p-3 shadow-xl transition-all duration-300 hover:scale-110"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-primary hover:text-white rounded-full p-2 sm:p-3 shadow-xl transition-all duration-300 hover:scale-110"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Indicadores */}
            <div className="flex justify-center gap-2 mt-4">
              {product.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentImageIndex
                      ? 'w-8 bg-primary'
                      : 'w-2 bg-gray-300 hover:bg-primary hover:bg-opacity-50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Información del Producto - Responsive */}
          <div className="flex flex-col">
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="inline-block bg-accent px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold text-secondary">
                {product.category}
              </span>
              {product.brand && (
                <span className="inline-block bg-primary px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold text-white">
                  {product.brand}
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-pure-black mb-3 sm:mb-4">{product.name}</h2>
            
            {product.color && (
              <div className="mb-3 sm:mb-4">
                <span className="text-accent font-semibold text-sm sm:text-base">Color: </span>
                <span className="text-dark-text text-sm sm:text-base">{product.color}</span>
              </div>
            )}
            
            {product.stock && (
              <div className="mb-3 sm:mb-4">
                <span className="text-primary font-semibold text-sm sm:text-base">Stock disponible: </span>
                <span className="text-dark-text font-bold text-sm sm:text-base">{product.stock} unidades</span>
              </div>
            )}
            
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-4 sm:mb-6">{product.price}</div>

            <p className="text-dark-text text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed whitespace-pre-line">{product.description}</p>

            {/* Características */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-pure-black mb-3">Características:</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-dark-text">
                    <svg
                      className="w-5 h-5 text-primary mr-2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Botón de WhatsApp - Responsive */}
            <button
              onClick={handleWhatsApp}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 sm:py-4 md:py-5 px-6 sm:px-8 rounded-xl sm:rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 shadow-2xl hover:shadow-green-500/50 hover:scale-105 mt-auto text-sm sm:text-base"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              <span className="hidden xs:inline">Pedir por WhatsApp</span>
              <span className="xs:hidden">WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
