# 📊 Formato Final de Google Sheet

## ✅ Nuevo Sistema Implementado

### 🎯 Estructura de Columnas

| A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|
| **NOMBRE** | **MARCA** | **COLOR** | **PRECIO** | **DESCRIPCION** | **STOCK** | **URL1** | **URL2** | **URL3** |

## 📝 Descripción de Columnas

| Columna | Descripción | Ejemplo | Requerido |
|---------|-------------|---------|-----------|
| A - NOMBRE | Nombre del producto | "Cartera Mimi" | ✅ Sí |
| B - MARCA | Marca del producto | "Prüne" | ⚠️ Opcional |
| C - COLOR | Color del producto | "Negro" | ⚠️ Opcional |
| D - PRECIO | Precio con formato | "$2300" | ✅ Sí |
| E - DESCRIPCION | Descripción detallada | "Cartera eco con Metallic..." | ⚠️ Opcional |
| F - STOCK | Cantidad disponible | "5" o vacío | ✅ Sí |
| G - URL1 | Primera imagen | URL de Google Drive | ✅ Sí |
| H - URL2 | Segunda imagen | URL de Google Drive | ⚠️ Opcional |
| I - URL3 | Tercera imagen | URL de Google Drive | ⚠️ Opcional |

## ⚠️ Regla Importante: STOCK

**Si el STOCK está vacío o es 0, el producto NO se mostrará en el catálogo.**

### Ejemplos:

✅ **Se muestra:**
```
Stock: 5
Stock: 1
Stock: 10
```

❌ **NO se muestra:**
```
Stock: (vacío)
Stock: 0
```

## 📋 Ejemplo Completo

**Hoja: "Carteras"**

| NOMBRE | MARCA | COLOR | PRECIO | DESCRIPCION | STOCK | URL1 | URL2 | URL3 |
|--------|-------|-------|--------|-------------|-------|------|------|------|
| Cartera Mimi | Prüne | Negro | $2300 | Cartera eco con Metallic... | 5 | https://drive.google.com/file/d/ABC123/view | https://drive.google.com/file/d/DEF456/view | https://drive.google.com/file/d/GHI789/view |
| Bolso Casual | Prüne | Marrón | $1800 | Bolso espacioso para el día | 3 | https://drive.google.com/file/d/JKL012/view | | |
| Mochila Sport | Nike | Azul | $3500 | Ideal para deportes | 0 | https://... | | |

**Resultado:**
- ✅ "Cartera Mimi" se muestra (Stock: 5)
- ✅ "Bolso Casual" se muestra (Stock: 3)
- ❌ "Mochila Sport" NO se muestra (Stock: 0)

## 🖼️ URLs de Imágenes

### Formatos Aceptados:

El sistema convierte automáticamente cualquier formato:

**Formato 1 (Google Drive - compartir):**
```
https://drive.google.com/file/d/1Ks0cMZNkKBZNZQJCPJGq1BdcGgpOGLqJI/view?usp=sharing
```

**Formato 2 (Google Drive - directo):**
```
https://drive.google.com/uc?export=view&id=1Ks0cMZNkKBZNZQJCPJGq1BdcGgpOGLqJI
```

**Formato 3 (URL externa):**
```
https://ejemplo.com/imagen.jpg
```

**Todos se convierten automáticamente al formato correcto.**

## 🎨 Cómo se Muestra en el Catálogo

### Tarjeta de Producto:
```
┌─────────────────────────┐
│      [IMAGEN]           │
│                         │
│  PRÜNE                  │ ← Marca (en verde)
│  Cartera Mimi           │ ← Nombre
│  Color: Negro           │ ← Color (en rosa)
│  Cartera eco con...     │ ← Descripción
│                         │
│  $2300    [Ver Detalles]│
└─────────────────────────┘
```

### Modal de Detalle:
```
┌─────────────────────────────────────┐
│  [Carrusel de 3 imágenes]           │
│                                     │
│  [Carteras] [PRÜNE]                 │ ← Badges
│                                     │
│  Cartera Mimi                       │ ← Nombre
│  Color: Negro                       │
│  Stock disponible: 5 unidades       │ ← Stock
│  $2300                              │
│                                     │
│  Cartera eco con Metallic...        │
│                                     │
│  [Pedir por WhatsApp]               │
└─────────────────────────────────────┘
```

## 🔄 Proceso de Carga

1. **Lee la hoja** de Google Sheets
2. **Por cada fila:**
   - ✅ Verifica que tenga NOMBRE
   - ✅ Verifica que tenga STOCK > 0
   - ✅ Convierte las URLs automáticamente
   - ✅ Crea el producto
3. **Muestra** solo productos con stock

## 📊 Logs en la Consola

Al cargar, verás:

```
🔍 Procesando fila 2: ["Cartera Mimi", "Prüne", "Negro", "$2300", ...]
✅ Stock disponible: 5
🖼️ Imágenes encontradas: [3 URLs convertidas]
📦 Producto procesado: {...}
✅ Producto agregado: "Cartera Mimi" (Stock: 5)
```

Si no hay stock:
```
🔍 Procesando fila 3: ["Mochila Sport", "Nike", "Azul", "$3500", ...]
⚠️ Producto "Mochila Sport" ignorado: sin stock
```

## ✅ Checklist de Configuración

- [ ] Fila 1: Headers (NOMBRE, MARCA, COLOR, etc.)
- [ ] Fila 2+: Productos con datos
- [ ] Columna F (STOCK): Número > 0 para productos disponibles
- [ ] Columnas G-I: URLs de imágenes de Google Drive
- [ ] Imágenes públicas en Google Drive
- [ ] Sheet público (solo lectura)

## 🎯 Tips

### Para Ocultar un Producto Temporalmente:
- Pon el STOCK en 0 o déjalo vacío

### Para Agregar un Nuevo Producto:
1. Agrega una nueva fila
2. Completa: NOMBRE, MARCA, COLOR, PRECIO, DESCRIPCION
3. Pon el STOCK (ej: 5)
4. Agrega al menos 1 URL de imagen
5. Guarda y recarga el catálogo

### Para Actualizar Stock:
1. Cambia el número en la columna STOCK
2. Guarda
3. Recarga el catálogo (F5)

## 🚀 Ventajas del Sistema

- ✅ **Control de stock** automático
- ✅ **Conversión de URLs** automática
- ✅ **Hasta 3 imágenes** por producto
- ✅ **Marca visible** en el catálogo
- ✅ **Descripción automática** si no se especifica
- ✅ **Fácil de actualizar** desde Google Sheets

---

¡Ahora tu catálogo está completamente integrado con Google Sheets! 🎉
