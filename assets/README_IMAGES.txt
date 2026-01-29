================================================================
  📸 GUÍA DE IMÁGENES PARA EL SITIO WEB
================================================================

Este archivo explica qué imágenes necesitas y dónde conseguirlas.

================================================================
  📋 LISTA DE IMÁGENES NECESARIAS
================================================================

1. profile.jpg
   - Tamaño: 180x180px (cuadrada) o mayor
   - Uso: Foto de perfil en la sección hero
   - Se mostrará en círculo
   - Formato: JPG, PNG o WEBP

2. about.jpg
   - Tamaño: Libre (rectangular, recomendado 800x600px)
   - Uso: Imagen en la sección "Sobre Mí"
   - Formato: JPG, PNG o WEBP

3. event1.jpg, event2.jpg, event3.jpg
   - Tamaño: 250x250px (cuadradas) o mayor
   - Uso: Imágenes de eventos
   - Las imágenes se ajustarán automáticamente
   - Formato: JPG, PNG o WEBP

4. clip1.jpg, clip2.jpg, clip3.jpg, clip4.jpg
   - Tamaño: Relación 16:9 (ej: 1920x1080px, 1280x720px)
   - Uso: Galería de clips destacados
   - Formato: JPG, PNG o WEBP

================================================================
  🌐 DÓNDE CONSEGUIR IMÁGENES TEMPORALES (PLACEHOLDER)
================================================================

Si aún no tienes tus propias imágenes, usa estas herramientas:

1. PICSUM PHOTOS (Imágenes aleatorias de calidad)
   https://picsum.photos/

   Ejemplos de URLs que puedes usar directamente en el código:
   - https://picsum.photos/180/180 (para profile.jpg)
   - https://picsum.photos/250/250 (para eventos)
   - https://picsum.photos/1920/1080 (para clips)

2. PLACEHOLDER.COM
   https://placeholder.com/

   Ejemplos:
   - https://via.placeholder.com/180x180/ff69b4/ffffff?text=Profile
   - https://via.placeholder.com/250x250/ff69b4/ffffff?text=Evento+1

3. UNSPLASH (Imágenes reales de alta calidad - GRATIS)
   https://unsplash.com/

   Busca por categoría:
   - "gaming" para imágenes de juegos
   - "streamer" para setup de streaming
   - "esports" para eventos gaming
   - "portrait" para foto de perfil

4. PEXELS (Similar a Unsplash - GRATIS)
   https://pexels.com/

================================================================
  🎨 HERRAMIENTAS PARA EDITAR IMÁGENES
================================================================

ONLINE (No requieren instalación):

1. PHOTOPEA (Alternativa gratuita a Photoshop)
   https://www.photopea.com/
   - Edita, recorta, aplica filtros
   - Soporta archivos PSD

2. CANVA (Diseño gráfico fácil)
   https://www.canva.com/
   - Plantillas pre-hechas
   - Perfecto para crear banners de eventos
   - Versión gratuita disponible

3. REMOVE.BG (Eliminar fondo de imágenes)
   https://www.remove.bg/
   - Remueve el fondo de fotos
   - Útil para foto de perfil

4. SQUOOSH (Comprimir imágenes)
   https://squoosh.app/
   - Reduce el tamaño de archivos
   - Mantiene la calidad

DESKTOP (Gratuitas):

1. GIMP (Alternativa gratuita a Photoshop)
   https://www.gimp.org/

2. PAINT.NET (Windows)
   https://www.getpaint.net/

================================================================
  ✂️ RECORTAR IMÁGENES AL TAMAÑO CORRECTO
================================================================

WINDOWS:
1. Abre la imagen en "Fotos"
2. Click en "Editar y crear" → "Editar"
3. Click en "Recortar"
4. Ajusta al tamaño deseado

MAC:
1. Abre la imagen en "Vista Previa"
2. Herramientas → Ajustar tamaño
3. Ingresa el tamaño deseado

ONLINE:
https://www.iloveimg.com/crop-image

================================================================
  💡 CONSEJOS PARA BUENAS IMÁGENES
================================================================

FOTO DE PERFIL:
✓ Usa buena iluminación
✓ Fondo limpio o interesante
✓ Sonríe o muestra tu personalidad
✓ Evita imágenes pixeladas
✓ Asegúrate de que tu cara sea visible

IMÁGENES DE EVENTOS:
✓ Colores vibrantes y llamativos
✓ Texto grande y legible (si agregas texto)
✓ Relacionado con el tema del evento
✓ Alta resolución

CLIPS/GALERÍA:
✓ Momentos épicos o divertidos
✓ Capturas nítidas (no borrosas)
✓ Variedad de juegos/contenido

================================================================
  🚀 OPTIMIZACIÓN DE IMÁGENES PARA WEB
================================================================

Para que tu sitio cargue rápido:

1. FORMATO RECOMENDADO:
   - JPG: Para fotos/imágenes con muchos colores
   - PNG: Para logos/imágenes con transparencia
   - WEBP: Mejor compresión (moderno)

2. TAMAÑO DE ARCHIVO:
   - Perfil: < 200KB
   - Eventos: < 300KB cada una
   - Clips: < 500KB cada uno

3. HERRAMIENTA DE COMPRESIÓN:
   https://tinypng.com/ (Reduce hasta 70% sin perder calidad)

================================================================
  📂 CÓMO SUBIR TUS IMÁGENES
================================================================

1. Guarda tus imágenes con estos nombres EXACTOS:
   ✓ profile.jpg
   ✓ about.jpg
   ✓ event1.jpg
   ✓ event2.jpg
   ✓ event3.jpg
   ✓ clip1.jpg
   ✓ clip2.jpg
   ✓ clip3.jpg
   ✓ clip4.jpg

2. Colócalas en la carpeta "assets/"

3. Estructura final:
   play_ale_page/
   ├── index.html
   ├── styles.css
   ├── script.js
   └── assets/
       ├── profile.jpg      ← Tu foto aquí
       ├── about.jpg        ← Tu foto aquí
       ├── event1.jpg       ← Imagen de evento aquí
       ├── event2.jpg
       ├── event3.jpg
       ├── clip1.jpg        ← Clip aquí
       ├── clip2.jpg
       ├── clip3.jpg
       └── clip4.jpg

================================================================
  🔧 USAR IMÁGENES DE INTERNET TEMPORALMENTE
================================================================

Si quieres usar imágenes de internet mientras consigues las tuyas:

OPCIÓN 1: Cambiar la ruta en el código
En index.html, cambia:
<img src="assets/profile.jpg">

Por:
<img src="https://picsum.photos/180/180">

OPCIÓN 2: Descargar y guardar localmente
1. Click derecho en la imagen
2. "Guardar imagen como..."
3. Guarda con el nombre correcto en assets/

================================================================
  ⚠️ IMPORTANTE - DERECHOS DE AUTOR
================================================================

- NO uses imágenes con copyright sin permiso
- Unsplash y Pexels ofrecen imágenes de uso libre
- Si usas fan art, da crédito al artista
- Tus propias fotos/screenshots son siempre seguros

================================================================
  ✅ CHECKLIST DE IMÁGENES
================================================================

Antes de publicar tu sitio, verifica:

[ ] Tengo mi foto de perfil (profile.jpg)
[ ] Tengo foto para "Sobre Mí" (about.jpg)
[ ] Tengo imágenes para eventos (si hay eventos)
[ ] Tengo clips destacados (opcional)
[ ] Todas las imágenes están en formato web (JPG/PNG/WEBP)
[ ] Las imágenes están optimizadas (tamaño < 500KB)
[ ] Los nombres de archivo son correctos
[ ] Las imágenes están en la carpeta assets/
[ ] Probé que todas las imágenes se ven bien

================================================================
  🎉 ¡LISTO!
================================================================

Una vez que tengas tus imágenes en la carpeta assets/,
tu sitio web se verá increíble.

¿Necesitas más ayuda? Revisa:
- README.md (documentación completa)
- CONFIG_GUIDE.md (guía de configuración)

¡Éxito con tu sitio! 💜🎮
