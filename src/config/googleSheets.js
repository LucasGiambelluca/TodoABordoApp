/**
 * Configuración de Google Sheets API
 * 
 * IMPORTANTE: 
 * 1. Obtén tu API Key en: https://console.cloud.google.com/apis/credentials
 * 2. Habilita la Google Sheets API en tu proyecto
 * 3. El Spreadsheet ID está en la URL de tu Google Sheet:
 *    https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
 */

export const GOOGLE_SHEETS_CONFIG = {
  // API Key de Google (configurada desde apikey.txt)
  API_KEY: import.meta.env.VITE_GOOGLE_SHEETS_API_KEY || 'AIzaSyBbSasEp6qqj7g9wxW2AbYcpUaM6LxH3G8',
  
  // ID de tu Google Sheet - Todo a Bordo
  SPREADSHEET_ID: import.meta.env.VITE_GOOGLE_SHEETS_SPREADSHEET_ID || '1UJ_qm90JVLobF8Ex-bBxzwkQ_Qj4LiF9YTlG2PzYpWg',
  
  // Si prefieres usar datos locales cuando no hay configuración
  USE_LOCAL_DATA: true
};

/**
 * Estructura esperada del Google Sheet:
 * 
 * - Cada HOJA (sheet/pestaña) representa una CATEGORÍA
 * - Nombre de la hoja = Nombre de la categoría
 * 
 * Columnas en cada hoja:
 * A: Nombre del producto
 * B: Precio (ej: $299.99)
 * C: Descripción
 * D: URLs de imágenes (separadas por |)
 * E: Características (separadas por |)
 * 
 * Ejemplo de fila:
 * | Producto 1 | $199.99 | Descripción aquí | url1.jpg|url2.jpg|url3.jpg | Garantía|Envío gratis|Calidad premium |
 */
