# ⚡ Configuración Rápida de Google Sheets

## ✅ API Key Configurada

Tu API Key ya está configurada en el sistema:
```
AIzaSyBbSasEp6qqj7g9wxW2AbYcpUaM6LxH3G8
```

## 📋 Próximos Pasos

### 1. Crear tu Google Sheet

1. Ve a [Google Sheets](https://sheets.google.com)
2. Crea una nueva hoja de cálculo
3. Nómbrala "Catálogo Todo a Bordo"

### 2. Configurar las Hojas (Categorías)

Crea una hoja/pestaña por cada categoría. Por ejemplo:
- Mochilas
- Valijas
- Accesorios
- Bolsos

### 3. Formato de cada Hoja

**Primera fila (Headers):**
```
A1: Nombre | B1: Precio | C1: Descripción | D1: Imágenes | E1: Características
```

**Ejemplo de datos (fila 2):**
```
| Mochila Viajera | $89.99 | Mochila resistente... | url1.jpg|url2.jpg|url3.jpg | Resistente|30L|Garantía |
```

### 4. Hacer el Sheet Público

1. Click en **Compartir** (arriba a la derecha)
2. Cambiar a **"Cualquier persona con el enlace"**
3. Permiso: **"Lector"**
4. Copiar el enlace

### 5. Obtener el Spreadsheet ID

De la URL de tu Google Sheet:
```
https://docs.google.com/spreadsheets/d/1ABC123xyz456DEF789/edit
                                      ↑
                                Este es tu SPREADSHEET_ID
```

### 6. Configurar el Spreadsheet ID

Edita el archivo: `src/config/googleSheets.js`

Busca esta línea:
```javascript
SPREADSHEET_ID: import.meta.env.VITE_GOOGLE_SHEETS_SPREADSHEET_ID || '',
```

Y reemplázala con:
```javascript
SPREADSHEET_ID: import.meta.env.VITE_GOOGLE_SHEETS_SPREADSHEET_ID || 'TU_SPREADSHEET_ID_AQUI',
```

### 7. Verificar que Google Sheets API esté Habilitada

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Selecciona tu proyecto: **ecommerce-450619**
3. Ve a **APIs y servicios** > **Biblioteca**
4. Busca "Google Sheets API"
5. Si no está habilitada, haz click en **Habilitar**

## 🎯 Verificación

Una vez configurado:

1. Reinicia el servidor:
   ```bash
   npm run dev
   ```

2. Abre la aplicación en el navegador

3. Deberías ver:
   - Spinner de carga al inicio
   - Productos cargados desde Google Sheets
   - Categorías generadas automáticamente

## 🔒 Seguridad

✅ El archivo `apikey.txt` está en `.gitignore`
✅ El archivo `client_secret_*.json` está en `.gitignore`
✅ No se subirán a GitHub

## 🐛 Solución de Problemas

### Error: "API Key no configurada"
- Verifica que `apikey.txt` existe
- Verifica que la API Key está en `googleSheets.js`

### Error: "Error al obtener metadata"
- Verifica que el Spreadsheet ID es correcto
- Verifica que el Sheet está compartido públicamente
- Verifica que Google Sheets API está habilitada

### No se cargan productos
- Abre la consola del navegador (F12)
- Revisa los errores en la pestaña Console
- Verifica que el formato de las hojas es correcto

## 📝 Ejemplo de Spreadsheet ID

Si tu URL es:
```
https://docs.google.com/spreadsheets/d/1a2b3c4d5e6f7g8h9i0j/edit
```

Tu Spreadsheet ID es:
```
1a2b3c4d5e6f7g8h9i0j
```

## ✨ Una vez configurado

Los cambios en Google Sheets se reflejarán automáticamente:
1. Edita productos en Google Sheets
2. Guarda los cambios
3. Recarga la página web
4. ¡Los cambios aparecen! 🎉

---

**Nota:** Si prefieres usar variables de entorno, crea un archivo `.env` con:
```
VITE_GOOGLE_SHEETS_API_KEY=AIzaSyBbSasEp6qqj7g9wxW2AbYcpUaM6LxH3G8
VITE_GOOGLE_SHEETS_SPREADSHEET_ID=tu_spreadsheet_id
```
