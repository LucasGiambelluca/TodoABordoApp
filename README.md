# 🧳 Todo a Bordo - Catálogo de Artículos de Viajes

Catálogo web moderno y elegante para "Todo a Bordo" con animaciones fluidas, diseñado con React, Tailwind CSS y GSAP. Incluye la identidad visual completa de la marca con su logo y paleta de colores personalizada.

## ✨ Características

- **React 18** - Framework moderno de JavaScript
- **Tailwind CSS** - Estilos utility-first para un diseño responsive
- **GSAP (GreenSock)** - Animaciones profesionales y fluidas
- **Vite** - Build tool ultra rápido
- **Modal con Carrusel** - Visualización detallada de productos
- **Integración WhatsApp** - Botón directo para consultas
- **Diseño Responsive** - Adaptable a todos los dispositivos
- **Filtros por Categoría** - Navegación intuitiva
- **Logo Animado** - Logo de la marca con animación de entrada
- **Paleta de Colores Personalizada** - Colores de la identidad de "Todo a Bordo"
- **Integración con Google Sheets** - Gestiona productos desde una hoja de cálculo
- **Actualización en Tiempo Real** - Cambia productos sin tocar código

## 🚀 Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. (Opcional) Configura Google Sheets:
```bash
copy .env.example .env
# Edita .env con tu API Key y Spreadsheet ID
```
Ver guía completa en [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md)

4. Abre tu navegador en `http://localhost:3000`

## 📦 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Crea la versión de producción
- `npm run preview` - Previsualiza la build de producción

## 🌐 Despliegue en Vercel

### Opción 1: Desde la interfaz web de Vercel

1. Sube tu proyecto a GitHub (si aún no lo has hecho)
2. Ve a [vercel.com](https://vercel.com) e inicia sesión
3. Haz clic en "Add New Project"
4. Importa tu repositorio de GitHub
5. Vercel detectará automáticamente que es un proyecto Vite
6. Configura las variables de entorno (opcional):
   - `VITE_GOOGLE_SHEETS_API_KEY` - Tu API Key de Google Sheets
   - `VITE_GOOGLE_SHEETS_SPREADSHEET_ID` - ID de tu hoja de cálculo
7. Haz clic en "Deploy"

### Opción 2: Desde la línea de comandos

```bash
# Instala Vercel CLI
npm install -g vercel

# Despliega el proyecto
vercel

# Para producción
vercel --prod
```

### Configuración

El archivo `vercel.json` ya está configurado para manejar correctamente las rutas de la aplicación SPA.

**Nota**: Si usas Google Sheets, asegúrate de configurar las variables de entorno en el panel de Vercel en: Settings → Environment Variables

## 🎨 Características del Diseño

### Tarjetas de Producto
- Animación de entrada con GSAP
- Efecto hover con elevación
- Zoom en imagen al pasar el mouse
- Información clara y concisa

### Modal Interactivo
- Carrusel de imágenes con navegación
- Animaciones de entrada/salida suaves
- Información detallada del producto
- Lista de características
- Botón de WhatsApp integrado

### Filtros
- Filtrado por categorías
- Animaciones en la selección
- Interfaz intuitiva

## 📱 Integración WhatsApp

El botón de WhatsApp genera automáticamente un mensaje con:
- Nombre del producto
- Precio
- Listo para enviar a cualquier contacto

## 🎯 Personalización

### Modificar Productos

Edita el archivo `src/data/products.js` para agregar, eliminar o modificar productos:

```javascript
{
  id: 1,
  name: "Nombre del Producto",
  price: "$299.99",
  category: "Categoría",
  description: "Descripción detallada...",
  images: ["url1", "url2", "url3"],
  features: ["Característica 1", "Característica 2"]
}
```

### Colores de la Marca

Los colores están configurados según la identidad de "Todo a Bordo":

```javascript
colors: {
  primary: '#4AB69C',        // Verde agua / turquesa
  secondary: '#004A4F',      // Verde azulado oscuro
  accent: '#FFACAE',         // Rosa claro
  dark: '#292929',           // Negro grisáceo
  'dark-text': '#333333',    // Gris oscuro
  'pure-black': '#000000',   // Negro puro
}
```

Para modificarlos, edita `tailwind.config.js`.

### Número de WhatsApp

En `src/components/ProductModal.jsx`, modifica la función `handleWhatsApp`:

```javascript
const whatsappUrl = `https://wa.me/TUNUMERO?text=${encodeURIComponent(message)}`;
```

Reemplaza `TUNUMERO` con tu número en formato internacional (ej: 5491123456789)

## 🛠️ Tecnologías Utilizadas

- React 18.2.0
- Tailwind CSS 3.3.2
- GSAP 3.12.2
- Vite 4.3.9

## 📄 Estructura del Proyecto

```
├── src/
│   ├── components/
│   │   ├── Catalog.jsx        # Componente principal del catálogo
│   │   ├── ProductCard.jsx    # Tarjeta de producto
│   │   └── ProductModal.jsx   # Modal con carrusel
│   ├── data/
│   │   └── products.js        # Datos de productos
│   ├── App.jsx                # Componente raíz
│   ├── main.jsx              # Punto de entrada
│   └── index.css             # Estilos globales
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 💡 Tips de Uso

1. **Imágenes**: Usa URLs de alta calidad para mejores resultados
2. **Categorías**: Se generan automáticamente desde los productos
3. **Animaciones**: Ajusta las duraciones en los componentes según prefieras
4. **Responsive**: Probado en móviles, tablets y desktop

## 🎨 Capturas de Pantalla

El catálogo incluye:
- Vista de grid responsive (1, 2 o 3 columnas según el dispositivo)
- Filtros interactivos por categoría
- Tarjetas con hover effects
- Modal fullscreen con carrusel
- Botón de WhatsApp destacado

## 📞 Soporte

Para cualquier consulta o sugerencia, no dudes en contactar.

---

Desarrollado con ❤️ usando React, Tailwind CSS y GSAP
