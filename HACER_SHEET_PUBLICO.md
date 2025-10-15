# 🔓 Cómo Hacer tu Google Sheet Público

## ⚠️ Error Actual

```
Error al obtener metadata del Google Sheet
```

Este error significa que la API no puede acceder a tu Google Sheet porque **no es público**.

## ✅ Solución: Hacer el Sheet Público

### Paso 1: Abrir tu Google Sheet

Abre este enlace:
```
https://docs.google.com/spreadsheets/d/1UJ_qm90JVLobF8Ex-bBxzwkQ_Qj4LiF9YTlG2PzYpWg/edit
```

### Paso 2: Compartir el Sheet

1. **Click en el botón "Compartir"** (arriba a la derecha, esquina superior)
   - Es un botón azul o verde que dice "Compartir"

2. **En la ventana que se abre:**
   - Busca la sección "Acceso general" o "General access"
   - Click en el menú desplegable que dice "Restringido" o "Restricted"

3. **Cambiar a "Cualquier persona con el enlace"**
   - Selecciona: **"Cualquier persona con el enlace"** o **"Anyone with the link"**

4. **Verificar el permiso:**
   - Debe decir: **"Lector"** o **"Viewer"**
   - NO debe ser "Editor" (por seguridad)

5. **Click en "Listo"** o **"Done"**

### Paso 3: Verificar que es Público

El enlace debería verse así:
```
🔓 Cualquier persona con el enlace puede ver
```

## 🧪 Probar la Conexión Manualmente

Abre esta URL en tu navegador:

```
https://sheets.googleapis.com/v4/spreadsheets/1UJ_qm90JVLobF8Ex-bBxzwkQ_Qj4LiF9YTlG2PzYpWg?key=AIzaSyBbSasEp6qqj7g9wxW2AbYcpUaM6LxH3G8
```

**Si funciona:**
- ✅ Verás un JSON con información del spreadsheet
- ✅ Deberías ver: `"title": "Todo a bordo"` o similar

**Si NO funciona:**
- ❌ Verás un error 403 (Forbidden) → El sheet no es público
- ❌ Verás un error 400 → La API Key no es válida
- ❌ Verás un error 404 → El Spreadsheet ID es incorrecto

## 🔍 Verificar Google Sheets API

### Paso 1: Ir a Google Cloud Console

1. Abre: https://console.cloud.google.com/
2. Inicia sesión con tu cuenta de Google

### Paso 2: Seleccionar el Proyecto

1. En la parte superior, verifica que estés en el proyecto: **ecommerce-450619**
2. Si no, haz click en el nombre del proyecto y selecciónalo

### Paso 3: Habilitar Google Sheets API

1. En el menú lateral (☰), ve a: **APIs y servicios** > **Biblioteca**
2. En el buscador, escribe: **Google Sheets API**
3. Haz click en **Google Sheets API**
4. Si dice **"Habilitar"**, haz click en ese botón
5. Si dice **"Administrar"** o **"Gestionar"**, ya está habilitada ✅

## 🔄 Reiniciar la Aplicación

Después de hacer el sheet público:

1. Detén el servidor (Ctrl+C en la terminal)
2. Reinicia:
   ```bash
   npm run dev
   ```
3. Recarga la página en el navegador (Ctrl+R o F5)

## 📊 Verificar en la Consola del Navegador

1. Abre la aplicación en el navegador
2. Presiona **F12** para abrir las herramientas de desarrollo
3. Ve a la pestaña **Console**
4. Deberías ver:
   ```
   🔍 Intentando conectar con Google Sheets...
   📋 Spreadsheet ID: 1UJ_qm90JVLobF8Ex-bBxzwkQ_Qj4LiF9YTlG2PzYpWg
   🔑 API Key: Configurada ✓
   ✅ Conexión exitosa con Google Sheets
   ```

## ❌ Errores Comunes

### Error 403: "The caller does not have permission"

**Causa:** El Google Sheet no es público

**Solución:**
1. Compartir el sheet
2. "Cualquier persona con el enlace"
3. Permiso: "Lector"

### Error 403: "Google Sheets API has not been used"

**Causa:** La API no está habilitada en el proyecto

**Solución:**
1. Google Cloud Console
2. APIs y servicios > Biblioteca
3. Buscar "Google Sheets API"
4. Habilitar

### Error 400: "API key not valid"

**Causa:** La API Key es incorrecta o está restringida

**Solución:**
1. Verificar que la API Key en `apikey.txt` es correcta
2. En Google Cloud Console > Credenciales
3. Verificar restricciones de la API Key
4. Debe permitir "Google Sheets API"

### Error 404: "Requested entity was not found"

**Causa:** El Spreadsheet ID es incorrecto

**Solución:**
1. Verificar la URL del Google Sheet
2. Copiar el ID correcto entre `/d/` y `/edit`
3. Actualizar en `src/config/googleSheets.js`

## 🎯 Checklist Final

- [ ] Google Sheet compartido como "Cualquier persona con el enlace"
- [ ] Permiso configurado como "Lector"
- [ ] Google Sheets API habilitada en el proyecto
- [ ] API Key correcta en `apikey.txt`
- [ ] Spreadsheet ID correcto en la configuración
- [ ] Servidor reiniciado
- [ ] Navegador recargado
- [ ] Consola del navegador sin errores

---

Una vez que el sheet sea público, ¡todo debería funcionar! 🚀
