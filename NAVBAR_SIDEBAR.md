# 🍔 Menú Hamburguesa con Sidebar Animada

## ✅ Componente Implementado

He creado un **Navbar** moderno con menú hamburguesa y sidebar animada que incluye botones de redes sociales.

### 📁 Archivo Creado
- `src/components/Navbar.jsx` - Componente completo del navbar y sidebar

### 🎨 Características

#### 1. **Navbar Fijo**
- ✅ Posición fija en la parte superior
- ✅ Fondo blanco con efecto glassmorphism (`backdrop-blur`)
- ✅ Logo "TODO A BORDO" con gradiente de colores de marca
- ✅ Botón hamburguesa animado (3 líneas que se transforman en X)

#### 2. **Botón Hamburguesa Animado**
- ✅ Transformación suave a X cuando está abierto
- ✅ 3 líneas con animaciones independientes:
  - Línea superior: rota 45° y se mueve hacia abajo
  - Línea media: se desvanece (opacity 0)
  - Línea inferior: rota -45° y se mueve hacia arriba

#### 3. **Sidebar Deslizante**
- ✅ Aparece desde la derecha con animación GSAP
- ✅ Ancho: 320px (w-80)
- ✅ Fondo: Gradiente con colores de tu paleta
  - `from-primary` (Verde agua)
  - `via-accent` (Rosa claro)
  - `to-secondary` (Verde azulado oscuro)
- ✅ Animación suave de entrada/salida

#### 4. **Redes Sociales**
- ✅ 5 redes sociales incluidas:
  - 📘 Facebook
  - 📸 Instagram
  - 🐦 Twitter
  - 💬 WhatsApp
  - 🎵 TikTok

#### 5. **Botones de Redes**
Cada botón incluye:
- ✅ Icono SVG del color oficial de cada red
- ✅ Nombre de la red social
- ✅ Fondo semi-transparente con backdrop blur
- ✅ Efecto hover: escala 1.05 y fondo más opaco
- ✅ Animación de entrada con stagger (uno tras otro)
- ✅ Enlaces funcionales (target="_blank")

#### 6. **Información de Contacto**
- ✅ Email: info@todoabordo.com
- ✅ Teléfono: +54 11 1234-5678
- ✅ Ubicados en la parte inferior del sidebar

#### 7. **Overlay Oscuro**
- ✅ Fondo semi-transparente cuando el menú está abierto
- ✅ Click en el overlay cierra el menú
- ✅ Animación de fade in/out

### 🎭 Animaciones GSAP

#### Apertura del Menú:
1. **Overlay** aparece con fade (0.3s)
2. **Sidebar** se desliza desde la derecha (0.5s)
3. **Botones sociales** aparecen uno por uno con stagger (0.1s entre cada uno)

#### Cierre del Menú:
1. **Sidebar** se desliza hacia la derecha (0.4s)
2. **Overlay** desaparece con fade (0.3s)

### 🎨 Estilos y Colores

```css
Navbar:
- Fondo: bg-white/90 con backdrop-blur-md
- Logo: Gradiente primary → secondary

Sidebar:
- Fondo: Gradiente primary → accent → secondary
- Ancho: 320px
- Altura: 100vh

Botones Sociales:
- Fondo: white/10 con backdrop-blur
- Hover: white/20 + scale(1.05)
- Iconos: Colores oficiales de cada red
```

### 🔗 URLs de Redes Sociales

Puedes personalizar las URLs en el array `socialLinks`:

```javascript
const socialLinks = [
  {
    name: 'Facebook',
    url: 'https://facebook.com/tu-pagina',
    color: '#1877F2'
  },
  // ... más redes
];
```

### 📱 Responsive

- ✅ Funciona perfectamente en móviles
- ✅ Sidebar se adapta al tamaño de pantalla
- ✅ Botón hamburguesa siempre visible
- ✅ Touch-friendly

### 🎯 Uso

El componente ya está integrado en `App.jsx`:

```jsx
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Catalog />
    </div>
  );
}
```

### 🛠️ Personalización

#### Cambiar colores del sidebar:
```jsx
className="... bg-gradient-to-br from-primary via-accent to-secondary"
```

#### Agregar más redes sociales:
```javascript
socialLinks.push({
  name: 'YouTube',
  icon: <svg>...</svg>,
  url: 'https://youtube.com',
  color: '#FF0000'
});
```

#### Cambiar posición del sidebar:
- Derecha (actual): `right-0` y `translateX(100%)`
- Izquierda: `left-0` y `translateX(-100%)`

### ✨ Efectos Especiales

1. **Glassmorphism** en navbar y botones
2. **Backdrop blur** para efecto moderno
3. **Stagger animation** en botones sociales
4. **Scale hover** en todos los elementos interactivos
5. **Smooth transitions** en todas las animaciones

### 🎉 Resultado Final

Un menú hamburguesa profesional con:
- ✅ Animaciones suaves y modernas
- ✅ Sidebar colorida con gradiente de marca
- ✅ Botones de redes sociales interactivos
- ✅ Información de contacto
- ✅ Totalmente funcional y responsive

---

¡Tu navbar está lista para usar! 🚀
