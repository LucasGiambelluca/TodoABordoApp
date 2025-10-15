# 🚀 Guía Rápida de Despliegue en Vercel

## ✅ Proyecto Listo para Producción

Tu proyecto ya está completamente preparado para desplegarse en Vercel:

- ✅ Todos los `console.log` eliminados
- ✅ Archivo `vercel.json` configurado
- ✅ Build de producción verificado
- ✅ Optimizado para rendimiento

## 📋 Pasos para Desplegar

### Opción 1: Despliegue desde GitHub (Recomendado)

1. **Sube tu proyecto a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Proyecto listo para producción"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

2. **Despliega en Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Inicia sesión con tu cuenta de GitHub
   - Haz clic en "Add New Project"
   - Selecciona tu repositorio
   - Vercel detectará automáticamente la configuración
   - Haz clic en "Deploy"

3. **Configura las variables de entorno (opcional):**
   - En el panel de Vercel, ve a Settings → Environment Variables
   - Agrega:
     - `VITE_GOOGLE_SHEETS_API_KEY` = Tu API Key
     - `VITE_GOOGLE_SHEETS_SPREADSHEET_ID` = Tu Spreadsheet ID

### Opción 2: Despliegue Directo con Vercel CLI

```bash
# Instala Vercel CLI globalmente
npm install -g vercel

# Inicia sesión en Vercel
vercel login

# Despliega (modo preview)
vercel

# Despliega a producción
vercel --prod
```

## 🔧 Configuración Automática

El archivo `vercel.json` ya está configurado con:
- Redirección de rutas para SPA
- Configuración optimizada para Vite

## 📝 Variables de Entorno

Si usas Google Sheets, configura estas variables en Vercel:

```
VITE_GOOGLE_SHEETS_API_KEY=tu_api_key_aqui
VITE_GOOGLE_SHEETS_SPREADSHEET_ID=tu_spreadsheet_id_aqui
```

**Nota:** Si no configuras estas variables, el proyecto usará los datos locales por defecto.

## 🎯 Después del Despliegue

1. Vercel te dará una URL como: `https://tu-proyecto.vercel.app`
2. Puedes configurar un dominio personalizado en Settings → Domains
3. Cada push a GitHub desplegará automáticamente

## 🔄 Actualizaciones Futuras

Para actualizar tu sitio:
```bash
git add .
git commit -m "Descripción de cambios"
git push
```

Vercel desplegará automáticamente los cambios.

## 📞 Soporte

Si tienes problemas con el despliegue:
- Revisa los logs en el dashboard de Vercel
- Verifica que todas las dependencias estén en `package.json`
- Asegúrate de que el build local funcione: `npm run build`

---

¡Tu proyecto está listo para brillar en producción! 🌟
