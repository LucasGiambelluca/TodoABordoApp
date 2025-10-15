# 📊 Formato Recomendado para Google Sheet

## ✅ Nuevo Sistema Implementado

El código ahora:
- ✅ **Convierte automáticamente** URLs de Google Drive al formato correcto
- ✅ **Agrega https://** si falta
- ✅ **Lee las últimas 3 columnas** como imágenes
- ✅ **Soporta múltiples formatos** para máxima flexibilidad

## 🎯 Formato Recomendado (Más Fácil)

### Estructura de Columnas:

| A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|
| **Nombre** | **Color** | **Precio** | **Descripción** | **Características** | **IMG 1** | **IMG 2** | **IMG 3** |

### Ejemplo Real:

| Nombre | Color | Precio | Descripción | Características | IMG 1 | IMG 2 | IMG 3 |
|--------|-------|--------|-------------|-----------------|-------|-------|-------|
| CARTERA EJECUTIVA | Negro | $2300 | Cartera elegante para profesionales | Cuero\|Cierre metálico\|30cm | https://drive.google.com/file/d/ABC123/view | https://drive.google.com/file/d/DEF456/view | https://drive.google.com/file/d/GHI789/view |
| BOLSO CASUAL | Marrón | $1800 | Perfecto para el día a día | Cuero sintético\|Liviana\|25cm | https://drive.google.com/file/d/JKL012/view | | |

## 🔄 Conversión Automática de URLs

### ❌ URLs que NO funcionan (pero el código las convierte):
```
https://drive.google.com/file/d/1Ks0cMZNkKBZNZQJCPJGq1BdcGgpOGLqJI/view?usp=sharing
http://ejemplo.com/imagen.jpg
ejemplo.com/imagen.jpg
```

### ✅ El código las convierte automáticamente a:
```
https://drive.google.com/uc?export=view&id=1Ks0cMZNkKBZNZQJCPJGq1BdcGgpOGLqJI
https://ejemplo.com/imagen.jpg
https://ejemplo.com/imagen.jpg
```

## 📝 Cómo Configurar tu Google Sheet

### Paso 1: Estructura Básica

1. Abre tu Google Sheet: "Todo a bordo"
2. En cada hoja (Carteras, Bolsos, Mochilas, etc.)
3. Configura las columnas así:

```
A: Nombre
B: Color
C: Precio
D: Descripción (opcional)
E: Características (opcional, separadas por |)
F: Imagen 1
G: Imagen 2 (opcional)
H: Imagen 3 (opcional)
```

### Paso 2: Agregar Productos

**Ejemplo para la hoja "Carteras":**

**Fila 1:**
```
CARTERA EJECUTIVA | Negro | $2300 | Cartera elegante | Cuero|Cierre|30cm | [URL1] | [URL2] | [URL3]
```

**Fila 2:**
```
CARTERA CASUAL | Marrón | $1800 | Para el día a día | Sintético|Liviana | [URL1] | | 
```

### Paso 3: Obtener URLs de Google Drive

1. **Sube las imágenes a Google Drive**
2. **Haz clic derecho** en la imagen
3. **"Obtener enlace"** o **"Get link"**
4. **Copia el enlace** (cualquier formato funciona)
5. **Pégalo en la columna** correspondiente (F, G o H)

**No te preocupes por el formato**, el código lo convierte automáticamente.

## 🎨 Formatos Soportados

El código ahora soporta **3 formatos diferentes**:

### Formato 1: Últimas 3 columnas (RECOMENDADO)
```
| Nombre | Color | Precio | Desc | Caract | IMG1 | IMG2 | IMG3 |
```

### Formato 2: Imagen en columna A
```
| IMG | Nombre | Color | Precio | Desc | Caract |
```

### Formato 3: Formato antiguo
```
| Nombre | Precio | Desc | IMG | Caract |
```

## 📋 Plantilla para Copiar y Pegar

Copia esto en tu Google Sheet:

```
Nombre	Color	Precio	Descripción	Características	Imagen 1	Imagen 2	Imagen 3
CARTERA EJECUTIVA	Negro	$2300	Cartera elegante para profesionales	Cuero|Cierre metálico|30cm			
BOLSO CASUAL	Marrón	$1800	Perfecto para el día a día	Cuero sintético|Liviana|25cm			
MOCHILA VIAJERA	Azul	$3500	Ideal para viajes largos	Resistente|40L|Impermeable			
```

**Nota:** Usa TAB para separar las columnas al pegar.

## 🖼️ Consejos para las Imágenes

### Tamaño Recomendado:
- **Ancho:** 800-1200px
- **Alto:** 800-1200px
- **Formato:** JPG o PNG
- **Peso:** Menos de 500KB

### Hacer Imágenes Públicas:

1. Selecciona todas las imágenes en Drive
2. Clic derecho → **"Compartir"**
3. Cambiar a **"Cualquier persona con el enlace"**
4. Permiso: **"Lector"**

## ✅ Checklist de Configuración

- [ ] Hoja con nombre de categoría (ej: "Carteras")
- [ ] Columnas A-E: Nombre, Color, Precio, Descripción, Características
- [ ] Columnas F-H: URLs de imágenes
- [ ] Imágenes públicas en Google Drive
- [ ] Al menos 1 imagen por producto
- [ ] Características separadas por `|`
- [ ] Precios con formato (ej: $2300)

## 🔍 Verificar que Funciona

1. **Guarda los cambios** en Google Sheet
2. **Recarga la página** del catálogo (F5)
3. **Abre la consola** (F12)
4. **Busca estos mensajes:**
   ```
   📊 Filas encontradas en "Carteras": X
   🖼️ Imágenes encontradas: [...]
   ✅ Formato detectado: Imágenes en últimas 3 columnas
   📦 Producto procesado: {...}
   ✅ Producto agregado: "CARTERA"
   ```

## 🎉 Ventajas del Nuevo Sistema

- ✅ **No necesitas convertir URLs manualmente**
- ✅ **Hasta 3 imágenes por producto**
- ✅ **Formato flexible y fácil de usar**
- ✅ **Agrega https:// automáticamente**
- ✅ **Compatible con múltiples formatos**

---

¡Ahora solo pega las URLs de Google Drive y el sistema hace el resto! 🚀
