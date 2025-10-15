import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './Hero';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import { products as localProducts } from '../data/products';
import useGoogleSheets from '../hooks/useGoogleSheets';
import { GOOGLE_SHEETS_CONFIG } from '../config/googleSheets';

gsap.registerPlugin(ScrollTrigger);

const Catalog = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const filterRef = useRef(null);

  // Hook de Google Sheets
  const { 
    products: sheetProducts, 
    loading, 
    error, 
    categories: sheetCategories 
  } = useGoogleSheets(
    GOOGLE_SHEETS_CONFIG.API_KEY,
    GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID
  );

  // Usar datos de Google Sheets si están disponibles, sino usar datos locales
  const products = (sheetProducts.length > 0) ? sheetProducts : localProducts;
  const availableCategories = (sheetCategories.length > 0) ? sheetCategories : [...new Set(localProducts.map(p => p.category))];
  const categories = ['Todos', ...availableCategories];

  useEffect(() => {
    // Animación de los filtros
    if (filterRef.current && filterRef.current.children.length > 0) {
      gsap.fromTo(
        filterRef.current.children,
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.5, 
          stagger: 0.1,
          ease: 'power2.out'
        }
      );
    }
  }, []);

  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Products Section */}
      <div id="products" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Indicador de carga */}
          {loading && (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent"></div>
              <p className="text-dark-text mt-6 text-lg font-medium">Cargando productos...</p>
            </div>
          )}

          {/* Mensaje de error */}
          {error && GOOGLE_SHEETS_CONFIG.API_KEY && (
            <div className="bg-accent bg-opacity-10 border-2 border-accent rounded-2xl p-6 mb-12 max-w-2xl mx-auto">
              <p className="text-secondary font-bold text-lg">Error al cargar desde Google Sheets</p>
              <p className="text-dark-text text-sm mt-2">Usando datos locales. Error: {error}</p>
            </div>
          )}

          {/* Filtros */}
          <div ref={filterRef} className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 text-base ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-2xl scale-110 ring-4 ring-primary ring-opacity-30'
                    : 'bg-white text-dark-text hover:bg-gradient-to-r hover:from-accent hover:to-accent/80 hover:text-secondary shadow-lg hover:shadow-xl hover:scale-105'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid de Productos */}
          {!loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={setSelectedProduct}
                />
              ))}
            </div>
          )}

          {/* Mensaje si no hay productos */}
          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-32">
              <div className="text-6xl mb-6">📦</div>
              <p className="text-3xl font-bold text-gray-400 mb-2">
                No hay productos en esta categoría
              </p>
              <p className="text-gray-500">Intenta con otra categoría</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
};

export default Catalog;
