# 🧪 Prueba de Conexión con Google Sheets

## ✅ Configuración Actual

### API Key
```
AIzaSyBbSasEp6qqj7g9wxW2AbYcpUaM6LxH3G8
```

### Spreadsheet ID
```
1UJ_qm90JVLobF8Ex-bBxzwkQ_Qj4LiF9YTlG2PzYpWg
```

### URL del Sheet
```
https://docs.google.com/spreadsheets/d/1UJ_qm90JVLobF8Ex-bBxzwkQ_Qj4LiF9YTlG2PzYpWg/edit
```

## 📋 Estructura Detectada

Tu Google Sheet tiene la siguiente estructura:

| Columna | Contenido |
|---------|-----------|
| A | IMAGEN (URL) |
| B | Nombre |
| C | Color |
| D | Precio |

**Ejemplo de datos:**
```
| https://drive.google.com/... | CARTERA | Negro | $2300 |
```

## 🔧 Adaptaciones Realizadas

### 1. Hook Actualizado
El hook `useGoogleSheets.js` ahora:
- ✅ Detecta automáticamente si la columna A tiene una URL
- ✅ Lee: IMAGEN | Nombre | Color | Precio
- ✅ Genera descripción automática: "Nombre - Color"
- ✅ Compatible con formato antiguo también

### 2. Componentes Actualizados
- ✅ `ProductCard.jsx` - Muestra el color en rosa
- ✅ `ProductModal.jsx` - Muestra el color en el detalle

## 🚀 Pasos para Probar

### 1. Verificar que el Sheet sea Público

1. Abre tu Google Sheet
2. Click en **Compartir** (arriba derecha)
3. Cambiar a **"Cualquier persona con el enlace"**
4. Permiso: **"Lector"**
5. Guardar

### 2. Verificar Google Sheets API

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Proyecto: **ecommerce-450619**
3. **APIs y servicios** > **Biblioteca**
4. Busca: "Google Sheets API"
5. Debe estar **Habilitada**

### 3. Iniciar la Aplicación

```bash
npm run dev
```

### 4. Verificar en el Navegador

1. Abre la aplicación
2. Deberías ver:
   - ✅ Spinner de carga
   - ✅ Categoría: "Hoja 1" (o el nombre de tu hoja)
   - ✅ Producto: "CARTERA"
   - ✅ Color: "Negro"
   - ✅ Precio: "$2300"
   - ✅ Imagen de Google Drive

## 🐛 Solución de Problemas

### La imagen no se ve

Las URLs de Google Drive necesitan formato especial:

**URL original:**
```
https://drive.google.com/file/d/FILE_ID/view?usp=sharing
```

**URL correcta para mostrar:**
```
https://drive.google.com/uc?export=view&id=FILE_ID
```

**Cómo obtener FILE_ID:**
1. Haz clic derecho en la imagen en Drive
2. "Obtener enlace"
3. Copia el ID entre `/d/` y `/view`

### Error: "Failed to fetch"

Verifica:
1. ✅ Sheet es público
2. ✅ Google Sheets API habilitada
3. ✅ API Key correcta
4. ✅ Spreadsheet ID correcto

### No aparecen productos

Verifica en la consola del navegador (F12):
1. Ve a la pestaña **Console**
2. Busca errores en rojo
3. Verifica que la respuesta de la API tenga datos

## 📊 Formato Recomendado

Para mejores resultados, tu Google Sheet debería verse así:

**Hoja 1: "Carteras"**

| IMAGEN | Nombre | Color | Precio | Descripción | Características |
|--------|--------|-------|--------|-------------|-----------------|
| url1\|url2 | CARTERA | Negro | $2300 | Cartera elegante... | Cuero\|Cierre metálico\|30cm |

**Notas:**
- Múltiples imágenes: separa con `|`
- Características: separa con `|`
- Descripción: opcional (se genera auto si no existe)

## 🎯 URL de Prueba de la API

Puedes probar manualmente la API con esta URL:

```
https://sheets.googleapis.com/v4/spreadsheets/1UJ_qm90JVLobF8Ex-bBxzwkQ_Qj4LiF9YTlG2PzYpWg/values/Hoja 1!A2:F1000?key=AIzaSyBbSasEp6qqj7g9wxW2AbYcpUaM6LxH3G8
```

Ábrela en el navegador y deberías ver un JSON con tus datos.

## ✅ Checklist

- [ ] Google Sheet es público (solo lectura)
- [ ] Google Sheets API habilitada
- [ ] API Key configurada
- [ ] Spreadsheet ID configurado
- [ ] Servidor iniciado (`npm run dev`)
- [ ] Navegador abierto en localhost
- [ ] Consola del navegador sin errores

---

¡Si todo está bien, deberías ver tu cartera en el catálogo! 🎉
