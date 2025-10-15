import { useState, useEffect } from 'react';

/**
 * Hook personalizado para consumir datos de Google Sheets
 * @param {string} apiKey - API Key de Google
 * @param {string} spreadsheetId - ID del Google Sheet
 * @returns {Object} - { products, loading, error, categories }
 */
const useGoogleSheets = (apiKey, spreadsheetId) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSheetData = async () => {
      if (!apiKey || !spreadsheetId) {
        setError('API Key o Spreadsheet ID no configurados');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Primero obtenemos la lista de hojas (sheets) del documento
        const metadataUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?key=${apiKey}`;
        
        const metadataResponse = await fetch(metadataUrl);
        
        if (!metadataResponse.ok) {
          const errorData = await metadataResponse.json().catch(() => ({}));
          throw new Error(`Error al obtener metadata: ${errorData.error?.message || metadataResponse.statusText}`);
        }

        const metadata = await metadataResponse.json();
        const sheets = metadata.sheets || [];
        
        // Extraemos los nombres de las hojas (cada hoja es una categoría)
        const sheetNames = sheets.map(sheet => sheet.properties.title);
        setCategories(sheetNames);

        // Obtenemos los datos de todas las hojas
        const allProducts = [];
        let productId = 1;

        for (const sheetName of sheetNames) {
          const range = `${sheetName}!A1:I1000`; // A1:I1000 para incluir URLs (columnas G, H, I)
          const dataUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;
          
          const response = await fetch(dataUrl);
          
          if (!response.ok) {
            continue;
          }

          const data = await response.json();
          const rows = data.values || [];

          // Función helper para convertir URLs de Google Drive
          const convertGoogleDriveUrl = (url) => {
            if (!url) return null;
            
            let urlStr = url.toString().trim();
            
            // Si está vacío, retornar null
            if (!urlStr) return null;
            
            // Si no tiene protocolo, agregar https://
            if (!urlStr.startsWith('http://') && !urlStr.startsWith('https://')) {
              urlStr = `https://${urlStr}`;
            }
            
            // Si ya tiene el formato correcto, no hacer nada
            if (urlStr.includes('drive.google.com/uc?')) {
              return urlStr;
            }
            
            // Convertir formato /file/d/ID/view a /uc?export=view&id=ID
            const match = urlStr.match(/\/file\/d\/([^\/]+)/);
            if (match) {
              const fileId = match[1];
              const convertedUrl = `https://drive.google.com/uc?export=view&id=${fileId}`;
              return convertedUrl;
            }
            
            // Asegurar que tenga https://
            if (urlStr.startsWith('http://')) {
              urlStr = urlStr.replace('http://', 'https://');
            }
            
            return urlStr;
          };

          // Procesamos cada fila de la hoja (saltando la primera que es el header)
          rows.slice(1).forEach((row, index) => {
            // Nuevo formato: NOMBRE | MARCA | COLOR | PRECIO | DESCRIPCION | STOCK | URL1 | URL2 | URL3
            const nombre = row[0] || '';
            const marca = row[1] || '';
            const color = row[2] || '';
            const precioRaw = row[3] || '';
            const descripcionRaw = row[4] || '';
            const stock = row[5] || '';
            const url1 = row[6] || '';
            const url2 = row[7] || '';
            const url3 = row[8] || '';
            
            // Verificar stock - si está vacío o es 0, no mostrar el producto
            const hasStock = stock && stock.toString().trim() !== '' && stock.toString().trim() !== '0';
            
            if (!hasStock) {
              return; // Saltar este producto
            }
            
            // Formatear precio: agregar $ si no lo tiene
            let precio = precioRaw.toString().trim();
            if (precio && !precio.startsWith('$')) {
              precio = `$${precio}`;
            }
            
            // Formatear descripción: convertir comas en saltos de línea
            let descripcion = descripcionRaw.toString().trim();
            if (descripcion) {
              descripcion = descripcion.replace(/,/g, '\n');
            } else {
              descripcion = `${marca} ${nombre} - ${color}`;
            }
            
            // Recopilar todas las imágenes no vacías y válidas
            const urlsBeforeFilter = [url1, url2, url3];
            const urlsAfterTrim = urlsBeforeFilter.filter(url => url && url.toString().trim());
            const urlsAfterConvert = urlsAfterTrim.map(url => {
              const converted = convertGoogleDriveUrl(url.toString().trim());
              return converted;
            });
            const imageUrls = urlsAfterConvert.filter(url => url !== null);
            
            // Crear el producto con el nuevo formato
            const productData = {
              name: nombre,
              brand: marca,
              color: color,
              price: precio,
              description: descripcion,
              stock: stock,
              images: imageUrls,
              features: [] // Por ahora sin características, se pueden agregar después
            };

            if (productData.name) { // Si tiene nombre
              const product = {
                id: productId++,
                category: sheetName,
                ...productData
              };
              allProducts.push(product);
            }
          });
        }
        
        setProducts(allProducts);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchSheetData();
  }, [apiKey, spreadsheetId]);

  return { products, loading, error, categories };
};

export default useGoogleSheets;
