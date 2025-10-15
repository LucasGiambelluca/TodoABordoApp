# 📊 Configuración de Google Sheets para el Catálogo

Esta guía te ayudará a configurar Google Sheets como base de datos para tu catálogo de productos.

## 🎯 Ventajas

- ✅ Actualiza productos sin tocar código
- ✅ Gestión visual y fácil
- ✅ Colaboración en tiempo real
- ✅ Cada hoja = una categoría
- ✅ Fallback automático a datos locales

## 📋 Paso 1: Crear el Google Sheet

### 1.1 Crear una nueva hoja de cálculo

1. Ve a [Google Sheets](https://sheets.google.com)
2. Crea una nueva hoja de cálculo
3. Nómbrala "Catálogo Todo a Bordo" (o el nombre que prefieras)

### 1.2 Estructura de las hojas

**IMPORTANTE:** Cada pestaña/hoja representa una categoría de productos.

Ejemplo de estructura:
```
📁 Catálogo Todo a Bordo
  📄 Mochilas
  📄 Valijas
  📄 Accesorios
  📄 Bolsos
```

### 1.3 Formato de cada hoja

**Primera fila (Headers):**
```
A1: Nombre | B1: Precio | C1: Descripción | D1: Imágenes | E1: Características
```

**Filas de datos (desde la fila 2):**

| A (Nombre) | B (Precio) | C (Descripción) | D (Imágenes) | E (Características) |
|------------|------------|-----------------|--------------|---------------------|
| Mochila Viajera | $89.99 | Mochila resistente ideal para viajes largos | url1.jpg\|url2.jpg\|url3.jpg | Resistente al agua\|30L de capacidad\|Garantía 1 año |
| Mochila Urbana | $59.99 | Perfecta para el día a día | url1.jpg\|url2.jpg | Compartimentos múltiples\|Diseño moderno |

**Notas importantes:**
- Las URLs de imágenes se separan con `|` (pipe)
- Las características se separan con `|` (pipe)
- Puedes tener hasta 3 imágenes por producto (o más)
- El precio puede tener cualquier formato: $99, USD 99, 99€, etc.

### 1.4 Ejemplo visual

```
Hoja: "Mochilas"
┌──────────────────┬──────────┬─────────────────────────┬──────────────────────────────┬────────────────────────────┐
│ Nombre           │ Precio   │ Descripción             │ Imágenes                     │ Características            │
├──────────────────┼──────────┼─────────────────────────┼──────────────────────────────┼────────────────────────────┤
│ Mochila Viajera  │ $89.99   │ Mochila resistente...   │ url1.jpg|url2.jpg|url3.jpg   │ Resistente|30L|Garantía    │
│ Mochila Urbana   │ $59.99   │ Perfecta para...        │ url1.jpg|url2.jpg            │ Múltiples bolsillos|Moderna│
└──────────────────┴──────────┴─────────────────────────┴──────────────────────────────┴────────────────────────────┘
```

## 🔑 Paso 2: Obtener API Key de Google

### 2.1 Crear proyecto en Google Cloud

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Dale un nombre como "Todo a Bordo Catalog"

### 2.2 Habilitar Google Sheets API

1. En el menú lateral, ve a **APIs y servicios** > **Biblioteca**
2. Busca "Google Sheets API"
3. Haz clic en **Habilitar**

### 2.3 Crear credenciales (API Key)

1. Ve a **APIs y servicios** > **Credenciales**
2. Haz clic en **Crear credenciales** > **Clave de API**
3. Copia la API Key generada
4. (Opcional) Restringe la API Key:
   - Restricciones de API: Solo Google Sheets API
   - Restricciones de sitio web: Agrega tu dominio

### 2.4 Hacer el Sheet público (para lectura)

1. Abre tu Google Sheet
2. Haz clic en **Compartir** (arriba a la derecha)
3. En "Obtener enlace", cambia a **"Cualquier persona con el enlace"**
4. Asegúrate de que el permiso sea **"Lector"**
5. Copia el enlace

## 🔧 Paso 3: Configurar la aplicación

### 3.1 Obtener el Spreadsheet ID

De la URL de tu Google Sheet:
```
https://docs.google.com/spreadsheets/d/1ABC123xyz456DEF789/edit
                                      ↑
                                Este es tu SPREADSHEET_ID
```

### 3.2 Crear archivo .env

1. Copia el archivo `.env.example` a `.env`:
   ```bash
   copy .env.example .env
   ```

2. Edita el archivo `.env` y completa:
   ```env
   VITE_GOOGLE_SHEETS_API_KEY=tu_api_key_aqui
   VITE_GOOGLE_SHEETS_SPREADSHEET_ID=tu_spreadsheet_id_aqui
   ```

### 3.3 Reiniciar el servidor

```bash
npm run dev
```

## ✅ Verificación

Si todo está configurado correctamente:

1. ✅ Verás un spinner de carga al inicio
2. ✅ Los productos se cargarán desde Google Sheets
3. ✅ Las categorías se generarán automáticamente desde las hojas
4. ✅ Si hay error, se usarán los datos locales automáticamente

## 🔄 Actualizar productos

Para actualizar el catálogo:

1. Abre tu Google Sheet
2. Edita, agrega o elimina productos
3. Guarda los cambios
4. Recarga la página web del catálogo

**¡Los cambios aparecerán automáticamente!** 🎉

## 🛠️ Solución de Problemas

### Error: "API Key no configurada"
- Verifica que el archivo `.env` existe
- Verifica que la variable `VITE_GOOGLE_SHEETS_API_KEY` está configurada
- Reinicia el servidor (`npm run dev`)

### Error: "Error al obtener metadata"
- Verifica que el Spreadsheet ID es correcto
- Verifica que el Sheet está compartido públicamente
- Verifica que Google Sheets API está habilitada

### Los productos no se actualizan
- Limpia la caché del navegador
- Verifica que guardaste los cambios en Google Sheets
- Recarga la página con Ctrl+F5 (forzar recarga)

### Aparecen datos locales en lugar de Google Sheets
- Esto es normal si no hay configuración
- Verifica el archivo `.env`
- Mira la consola del navegador para ver errores

## 📝 Tips y Mejores Prácticas

1. **URLs de imágenes:** Usa servicios como Imgur, Cloudinary o Google Drive para alojar imágenes
2. **Formato consistente:** Mantén el mismo formato en todas las hojas
3. **Backup:** Haz copias de seguridad de tu Google Sheet regularmente
4. **Nombres de categorías:** Usa nombres claros y sin caracteres especiales
5. **Testing:** Prueba con pocas filas primero antes de agregar todo el catálogo

## 🔐 Seguridad

- ✅ El archivo `.env` está en `.gitignore` (no se sube a GitHub)
- ✅ La API Key solo permite lectura de Google Sheets
- ✅ El Sheet debe ser público solo para lectura
- ⚠️ No compartas tu API Key públicamente

## 🎨 Ejemplo de URLs de imágenes

Puedes usar:
- **Imgur:** `https://i.imgur.com/abc123.jpg`
- **Google Drive:** Convierte el link a formato directo
- **Cloudinary:** `https://res.cloudinary.com/tu-cloud/image/upload/v123/producto.jpg`
- **Unsplash:** `https://images.unsplash.com/photo-123456?w=800`

---

¿Necesitas ayuda? Revisa la consola del navegador (F12) para ver mensajes de error detallados.
