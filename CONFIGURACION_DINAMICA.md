# 🔧 Sistema de Configuración Dinámica

## ✅ Implementación Completada

### 📁 Archivo de Configuración Creado

**Ubicación:** `src/config/socialMedia.js`

Este archivo centraliza toda la configuración de:
- ✅ Número de WhatsApp
- ✅ Enlaces de redes sociales
- ✅ Colores oficiales de cada red
- ✅ Iconos SVG

## 🎯 Cómo Usar

### 1. Configurar Número de WhatsApp

Edita `src/config/socialMedia.js`:

```javascript
whatsapp: {
  number: '5491112345678', // ← Cambia este número
  message: 'Hola! Estoy interesado en sus productos de Todo a Bordo'
}
```

**Formato del número:**
- Sin espacios ni guiones
- Código de país + código de área + número
- Ejemplo Argentina: `54` + `9` + `11` + `12345678`

### 2. Configurar Redes Sociales

```javascript
social: {
  instagram: {
    url: 'https://instagram.com/todoabordo', // ← Tu Instagram
    name: 'Instagram',
    color: '#E4405F'
  },
  facebook: {
    url: 'https://facebook.com/todoabordo', // ← Tu Facebook
    name: 'Facebook',
    color: '#1877F2'
  },
  twitter: {
    url: '', // ← Vacío = no se muestra
    name: 'Twitter',
    color: '#1DA1F2'
  }
}
```

**Regla importante:**
- ✅ Si una red tiene URL → Se muestra en el menú
- ❌ Si la URL está vacía → NO se muestra

## 🎨 Redes Sociales Disponibles

| Red Social | ID | Color Oficial |
|------------|-----|---------------|
| Instagram | `instagram` | #E4405F |
| Facebook | `facebook` | #1877F2 |
| Twitter | `twitter` | #1DA1F2 |
| TikTok | `tiktok` | #000000 |
| YouTube | `youtube` | #FF0000 |
| LinkedIn | `linkedin` | #0A66C2 |

## 🔄 Componentes Actualizados

### 1. **Navbar.jsx**
- ✅ Lee redes sociales desde configuración
- ✅ Solo muestra redes con URL configurada
- ✅ Iconos dinámicos según la red
- ✅ Colores oficiales de cada red
- ❌ Eliminado email y teléfono del menú

### 2. **ProductModal.jsx**
- ✅ Botón de WhatsApp usa número configurado
- ✅ Mensaje personalizado por producto
- ✅ Formato: "Hola! Estoy interesado en: [Producto] - [Precio]"

## 📝 Ejemplos de Uso

### Ejemplo 1: Solo Instagram y Facebook

```javascript
social: {
  instagram: {
    url: 'https://instagram.com/mitienda',
    name: 'Instagram',
    color: '#E4405F'
  },
  facebook: {
    url: 'https://facebook.com/mitienda',
    name: 'Facebook',
    color: '#1877F2'
  },
  twitter: {
    url: '', // No se mostrará
    name: 'Twitter',
    color: '#1DA1F2'
  }
}
```

**Resultado:** Solo aparecen Instagram y Facebook en el menú.

### Ejemplo 2: Todas las Redes

```javascript
social: {
  instagram: {
    url: 'https://instagram.com/mitienda',
    name: 'Instagram',
    color: '#E4405F'
  },
  facebook: {
    url: 'https://facebook.com/mitienda',
    name: 'Facebook',
    color: '#1877F2'
  },
  twitter: {
    url: 'https://twitter.com/mitienda',
    name: 'Twitter',
    color: '#1DA1F2'
  },
  tiktok: {
    url: 'https://tiktok.com/@mitienda',
    name: 'TikTok',
    color: '#000000'
  },
  youtube: {
    url: 'https://youtube.com/@mitienda',
    name: 'YouTube',
    color: '#FF0000'
  }
}
```

**Resultado:** Aparecen las 5 redes en el menú.

## 🚀 Funciones Helper

### `getActiveSocialMedia()`

Retorna solo las redes sociales con URL configurada.

```javascript
import { getActiveSocialMedia } from '../config/socialMedia';

const socialLinks = getActiveSocialMedia();
// Retorna: [{ id: 'instagram', url: '...', name: '...', color: '...' }, ...]
```

### `getWhatsAppUrl(productName, productPrice)`

Genera la URL de WhatsApp con mensaje personalizado.

```javascript
import { getWhatsAppUrl } from '../config/socialMedia';

const url = getWhatsAppUrl('Cartera Mimi', '$2300');
// Retorna: https://wa.me/5491112345678?text=Hola!%20Estoy%20interesado%20en%3A%20Cartera%20Mimi%20-%20%242300
```

## 🎯 Ventajas del Sistema

### ✅ Centralizado
- Un solo archivo para toda la configuración
- Fácil de mantener y actualizar

### ✅ Dinámico
- Las redes aparecen/desaparecen automáticamente
- No necesitas tocar el código de los componentes

### ✅ Flexible
- Agrega o quita redes fácilmente
- Cambia el número de WhatsApp en segundos

### ✅ Consistente
- Colores oficiales de cada red
- Iconos SVG optimizados
- Mismo estilo en toda la app

## 🔧 Cómo Agregar una Nueva Red Social

### Paso 1: Agregar Configuración

En `src/config/socialMedia.js`:

```javascript
social: {
  // ... otras redes
  pinterest: {
    url: 'https://pinterest.com/mitienda',
    name: 'Pinterest',
    color: '#E60023'
  }
}
```

### Paso 2: Agregar Icono

En el mismo archivo, en `SOCIAL_ICONS`:

```javascript
export const SOCIAL_ICONS = {
  // ... otros iconos
  pinterest: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
    </svg>
  )
}
```

### Paso 3: ¡Listo!

La nueva red aparecerá automáticamente en el menú.

## 📱 Mensaje de WhatsApp Personalizado

El sistema genera mensajes diferentes según el contexto:

### Desde el Modal del Producto:
```
Hola! Estoy interesado en: Cartera Mimi - $2300
```

### Mensaje General (si no hay producto):
```
Hola! Estoy interesado en sus productos de Todo a Bordo
```

## 🔒 Seguridad

### ✅ Buenas Prácticas Aplicadas:
- `target="_blank"` en enlaces externos
- `rel="noopener noreferrer"` para seguridad
- URLs validadas antes de usar
- Números de WhatsApp sin caracteres especiales

## 🎨 Personalización de Colores

Si quieres cambiar el color de una red:

```javascript
instagram: {
  url: 'https://instagram.com/mitienda',
  name: 'Instagram',
  color: '#FF0000' // ← Cambia a cualquier color hex
}
```

El icono circular usará ese color de fondo.

## 📋 Checklist de Configuración

- [ ] Actualizar número de WhatsApp
- [ ] Configurar URLs de redes sociales activas
- [ ] Dejar vacías las redes que no usas
- [ ] Verificar que los enlaces funcionan
- [ ] Probar el botón de WhatsApp desde un producto
- [ ] Verificar que solo aparecen las redes configuradas

---

¡Tu sistema de redes sociales ahora es completamente dinámico y fácil de mantener! 🎉
