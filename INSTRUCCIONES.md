# 🚀 Instrucciones de Inicio Rápido

## Paso 1: Instalar Dependencias

Abre una terminal en esta carpeta y ejecuta:

```bash
npm install
```

Esto instalará todas las dependencias necesarias:
- React 18
- Tailwind CSS
- GSAP (GreenSock Animation Platform)
- Vite
- Y todas las herramientas de desarrollo

## Paso 2: Iniciar el Servidor de Desarrollo

Una vez instaladas las dependencias, ejecuta:

```bash
npm run dev
```

La aplicación se abrirá automáticamente en tu navegador en `http://localhost:3000`

## Paso 3: Personalizar (Opcional)

### Agregar tu número de WhatsApp

1. Abre el archivo `src/components/ProductModal.jsx`
2. Busca la línea 103 (función `handleWhatsApp`)
3. Reemplaza:
   ```javascript
   const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
   ```
   
   Por:
   ```javascript
   const whatsappUrl = `https://wa.me/TUNUMERO?text=${encodeURIComponent(message)}`;
   ```
   
   Donde `TUNUMERO` es tu número en formato internacional (ej: 5491123456789)

### Modificar los Productos

Edita el archivo `src/data/products.js` para cambiar:
- Nombres de productos
- Precios
- Descripciones
- Imágenes (usa URLs de imágenes)
- Características

### Colores Aplicados

Los colores de la marca "Todo a Bordo" ya están aplicados:
- **Verde agua/turquesa** (#4AB69C) - Color principal
- **Verde azulado oscuro** (#004A4F) - Color secundario
- **Rosa claro** (#FFACAE) - Color de acento
- **Negro grisáceo** (#292929) - Detalles oscuros
- **Gris oscuro** (#333333) - Textos
- **Negro puro** (#000000) - Elementos principales

Para modificarlos, edita `tailwind.config.js` en la sección `colors`.

## 🎯 Características Principales

✅ **Catálogo Responsive** - Se adapta a móviles, tablets y desktop
✅ **Animaciones GSAP** - Efectos suaves y profesionales
✅ **Modal Interactivo** - Con carrusel de imágenes
✅ **Filtros por Categoría** - Navegación fácil
✅ **Botón WhatsApp** - Contacto directo con un click

## 📱 Probado en:

- Chrome, Firefox, Safari, Edge
- Dispositivos móviles iOS y Android
- Tablets
- Desktop

## ⚡ Comandos Útiles

- `npm run dev` - Modo desarrollo
- `npm run build` - Crear versión de producción
- `npm run preview` - Ver la versión de producción

## 🆘 Problemas Comunes

**Error al instalar dependencias:**
- Asegúrate de tener Node.js instalado (versión 16 o superior)
- Ejecuta `npm cache clean --force` y vuelve a intentar

**El puerto 3000 está ocupado:**
- Vite automáticamente usará el siguiente puerto disponible (3001, 3002, etc.)

**Las imágenes no cargan:**
- Verifica que las URLs en `products.js` sean válidas
- Puedes usar imágenes locales guardándolas en la carpeta `public/`

---

¡Disfruta tu nuevo catálogo! 🎉
