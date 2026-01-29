# 🎮 Plantilla de Página Web para Streamer

Plantilla moderna y completamente personalizable para streamers, con diseño responsive y tonos rosados.

## 📋 Características

- ✨ **Diseño Moderno**: Interfaz atractiva con gradientes y animaciones suaves
- 📱 **Totalmente Responsive**: Se adapta perfectamente a móviles, tablets y escritorio
- 🎨 **Colores Personalizables**: Paleta de colores rosados completamente ajustable mediante variables CSS
- 🎯 **Sección de Eventos**: Sistema inteligente que muestra solo eventos futuros
- 📅 **Filtrado Automático**: Los eventos pasados se ocultan automáticamente
- 🔗 **Redes Sociales**: Enlaces a Kick, TikTok, YouTube (+ Discord e Instagram comentados)
- ⏰ **Horario de Streams**: Sección para mostrar tu calendario de transmisiones
- 🎲 **Juegos**: Muestra los juegos que transmites
- 🖼️ **Galería**: Sección para clips y momentos destacados
- 💜 **Sobre Mí**: Espacio personalizado con estadísticas
- 📊 **Totalmente Parametrizable**: Todo configurable desde JavaScript y CSS
- 📝 **Bien Documentado**: Código comentado y explicado en detalle

## 🚀 Inicio Rápido

### 1. Estructura de Archivos

```
play_ale_page/
│
├── index.html          # Archivo principal HTML
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidad JavaScript
├── README.md           # Este archivo
│
└── assets/             # Carpeta para imágenes
    ├── profile.jpg     # Imagen de perfil (180x180px recomendado)
    ├── about.jpg       # Imagen "sobre mí"
    ├── event1.jpg      # Imagen de evento 1 (250x250px)
    ├── event2.jpg      # Imagen de evento 2 (250x250px)
    ├── event3.jpg      # Imagen de evento 3 (250x250px)
    ├── clip1.jpg       # Clip destacado 1 (16:9)
    ├── clip2.jpg       # Clip destacado 2 (16:9)
    ├── clip3.jpg       # Clip destacado 3 (16:9)
    └── clip4.jpg       # Clip destacado 4 (16:9)
```

### 2. Configuración Básica

#### Paso 1: Editar Información Personal (script.js)

Abre `script.js` y modifica el objeto `CONFIG`:

```javascript
const CONFIG = {
    streamerName: "TuNombre",
    welcomeMessage: "Tu mensaje de bienvenida personalizado",
    
    socialLinks: {
        kick: "https://kick.com/tu-usuario",
        tiktok: "https://tiktok.com/@tu-usuario",
        youtube: "https://youtube.com/@tu-canal"
    }
};
```

#### Paso 2: Agregar Eventos

En el mismo archivo `script.js`, edita el array `EVENTS`:

```javascript
const EVENTS = [
    {
        id: 1,
        title: "Nombre del Evento",
        description: "Descripción del evento",
        date: "2024-12-25",  // Formato: YYYY-MM-DD
        time: "8:00 PM - 12:00 AM",
        image: "assets/event1.jpg",
        link: "#",
        dateDisplay: "25 DIC"
    }
];
```

⚠️ **IMPORTANTE**: El sistema filtra automáticamente eventos pasados. Solo se mostrarán eventos con fecha igual o posterior a hoy.

#### Paso 3: Personalizar Colores (styles.css)

Modifica las variables CSS al inicio de `styles.css`:

```css
:root {
    --color-primary: #ff69b4;          /* Rosa principal */
    --color-primary-light: #ffb3d9;    /* Rosa claro */
    --color-primary-dark: #ff1493;     /* Rosa oscuro */
}
```

### 3. Agregar Imágenes

Coloca tus imágenes en la carpeta `assets/` con los siguientes nombres y dimensiones recomendadas:

- **profile.jpg**: 180x180px (o más, será recortada en círculo)
- **about.jpg**: Libre (se ajustará automáticamente)
- **event1.jpg, event2.jpg, event3.jpg**: 250x250px cuadradas
- **clip1.jpg - clip4.jpg**: Proporción 16:9 (ej: 1920x1080px)

## 📚 Guía de Personalización Detallada

### Activar/Desactivar Redes Sociales

**En index.html**, busca las líneas comentadas:

```html
<!-- PARÁMETRO: Link de Discord (COMENTADO - Descomentar si se usa) -->
<!-- <a href="https://discord.gg/tu-servidor" target="_blank" class="social-link discord">
    <i class="fab fa-discord"></i>
    <span>Discord</span>
</a> -->
```

Para activar: Elimina `<!--` al inicio y `-->` al final.

### Mostrar/Ocultar Eventos

El sistema tiene dos modos en `index.html`:

#### MODO A: Mostrar Tarjetas de Eventos (ACTIVO)

Descomenta la sección de eventos en el HTML:

```html
<!-- Eliminar estos comentarios -->
<!--
<div class="events-grid" id="eventsGrid">
    ...
</div>
-->
```

Y comenta el mensaje "No hay eventos":

```html
<!-- Agregar estos comentarios -->
<!--
<div class="no-events" id="noEvents">
    ...
</div>
-->
```

#### MODO B: Mostrar "No hay eventos" (POR DEFECTO)

Es la configuración actual. El JavaScript determina automáticamente qué mostrar.

### Estado "EN VIVO"

En `script.js`, cambia:

```javascript
isLive: true,  // Cambiar a true cuando estés transmitiendo
```

Esto mostrará el badge "🔴 EN VIVO AHORA" con animación.

### Personalizar Juegos

En `index.html`, modifica las tarjetas de juegos:

```html
<div class="game-card">
    <div class="game-icon">🎮</div>  <!-- Cambia el emoji -->
    <h3>Nombre del Juego</h3>
    <p>Descripción</p>
</div>
```

O edita el array en `script.js` (para implementación dinámica futura).

### Modificar Horario de Streams

En `index.html`, sección `schedule-section`:

```html
<div class="schedule-item">
    <div class="day">Lunes</div>
    <div class="time">8:00 PM - 11:00 PM</div>
</div>
```

### Personalizar Estadísticas

En `index.html`, sección `about-stats`:

```html
<div class="stat">
    <div class="stat-number">5+</div>
    <div class="stat-label">Años Streaming</div>
</div>
```

### Activar Sección de Donaciones

En `index.html`, descomenta la sección:

```html
<!--
<section class="support-section">
    ...
</section>
-->
```

## 🎨 Personalización Avanzada de Estilos

### Cambiar Tamaños de Fuente

En `styles.css`:

```css
:root {
    --font-size-3xl: 2.5rem;    /* Título principal */
    --font-size-2xl: 2rem;      /* Títulos de sección */
    --font-size-xl: 1.5rem;     /* Subtítulos */
}
```

### Modificar Espaciados

```css
:root {
    --spacing-xs: 0.5rem;   /* Espaciado pequeño */
    --spacing-sm: 1rem;     /* Espaciado pequeño-mediano */
    --spacing-md: 1.5rem;   /* Espaciado mediano */
    --spacing-lg: 2rem;     /* Espaciado grande */
}
```

### Ajustar Tamaño de Imágenes de Eventos

```css
:root {
    --event-image-size: 250px;  /* Cambiar a 200px, 300px, etc. */
}
```

### Cambiar Ancho Máximo del Contenedor

```css
:root {
    --container-width: 1200px;  /* Cambiar según preferencia */
}
```

## 🔧 Funcionalidades JavaScript

### Sistema de Filtrado de Eventos

El archivo `script.js` incluye:

- **filterUpcomingEvents()**: Filtra eventos futuros automáticamente
- **renderEvents()**: Renderiza eventos o mensaje "no hay eventos"
- **getCurrentDate()**: Obtiene fecha actual sin hora
- **parseDate()**: Convierte strings a objetos Date

### Animaciones

- **Scroll Animations**: Las secciones aparecen al hacer scroll
- **Parallax**: Efecto en la sección hero
- **Float Animation**: Imagen de perfil flotante
- **Pulse Animation**: Badge de "EN VIVO"

### Botón "Volver Arriba"

Se muestra automáticamente después de hacer scroll 300px.

### Manejo de Errores de Imágenes

Si una imagen no carga, se muestra un gradiente rosado automáticamente.

## 📱 Responsive Design

El sitio se adapta a tres puntos de quiebre:

- **Desktop**: > 768px
- **Tablet**: 480px - 768px
- **Móvil**: < 480px

### Probar en Diferentes Dispositivos

1. Abre el sitio en tu navegador
2. Presiona F12 (DevTools)
3. Click en el ícono de dispositivos móviles
4. Selecciona diferentes tamaños de pantalla

## 🎯 Casos de Uso Comunes

### Caso 1: Agregar un Nuevo Evento

```javascript
// En script.js, agregar al array EVENTS:
{
    id: 4,
    title: "Maratón 24 Horas 🎮",
    description: "Stream ininterrumpido de 24 horas",
    date: "2024-12-30",
    time: "12:00 PM - 12:00 PM (siguiente día)",
    image: "assets/event4.jpg",
    link: "https://discord.gg/evento",
    dateDisplay: "30 DIC"
}
```

### Caso 2: Cambiar Toda la Paleta de Colores

```css
/* Para tema azul, cambiar en styles.css: */
:root {
    --color-primary: #4a90e2;
    --color-primary-light: #90c9ff;
    --color-primary-dark: #1e5fa8;
}
```

### Caso 3: Agregar Más Clips/Galería

En `index.html`, duplica:

```html
<div class="gallery-item">
    <img src="assets/clip5.jpg" alt="Momento destacado 5">
    <div class="gallery-overlay">
        <i class="fas fa-play-circle"></i>
    </div>
</div>
```

## 🐛 Solución de Problemas

### Los eventos no se muestran

1. Verifica que la fecha esté en formato correcto: `"YYYY-MM-DD"`
2. Asegúrate de que la fecha sea futura
3. Revisa la consola del navegador (F12) para errores

### Las imágenes no cargan

1. Verifica que las rutas sean correctas: `assets/nombrearchivo.jpg`
2. Asegúrate de que las imágenes existan en la carpeta
3. Comprueba que los nombres coincidan (sensible a mayúsculas/minúsculas)

### Los colores no cambian

1. Verifica que estés editando el archivo `styles.css` correcto
2. Limpia la caché del navegador (Ctrl + Shift + R)
3. Asegúrate de que las variables CSS tengan el formato correcto

### El sitio no es responsive

1. Verifica que tengas la etiqueta viewport en el HTML:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```

## 🚀 Despliegue

### Opción 1: GitHub Pages (Gratis)

1. Sube los archivos a un repositorio de GitHub
2. Ve a Settings → Pages
3. Selecciona la rama main
4. Tu sitio estará en: `https://tu-usuario.github.io/nombre-repo`

### Opción 2: Netlify (Gratis)

1. Arrastra toda la carpeta a netlify.com/drop
2. Tu sitio estará listo en segundos

### Opción 3: Vercel (Gratis)

1. Instala Vercel CLI: `npm i -g vercel`
2. En la carpeta del proyecto: `vercel`
3. Sigue las instrucciones

## 📝 Lista de Verificación Pre-Despliegue

- [ ] Todas las imágenes están en la carpeta `assets/`
- [ ] URLs de redes sociales actualizadas en `script.js`
- [ ] Información personal actualizada (nombre, bio, etc.)
- [ ] Eventos con fechas correctas agregados
- [ ] Horario de streams actualizado
- [ ] Estadísticas actualizadas
- [ ] Colores personalizados (opcional)
- [ ] Probado en móvil, tablet y desktop
- [ ] Enlaces de "Me Interesa" funcionando

## 🎓 Recursos Adicionales

### Íconos

Este proyecto usa Font Awesome 6.4.0. Busca íconos en:
- https://fontawesome.com/icons

### Colores

Generadores de paletas:
- https://coolors.co
- https://paletton.com

### Imágenes Placeholder

Si necesitas imágenes temporales:
- https://placeholder.com
- https://picsum.photos

## 🤝 Contribuciones

Siéntete libre de:
- Reportar bugs
- Sugerir mejoras
- Agregar funcionalidades
- Compartir tu versión personalizada

## 📄 Licencia

Este proyecto es de uso libre. Personalízalo y úsalo como desees.

## 💡 Ideas para Expansión Futura

- [ ] Sistema de calendario interactivo completo
- [ ] Integración con API de Twitch/Kick para estado en vivo
- [ ] Sistema de suscripción a newsletter
- [ ] Modo oscuro/claro toggle
- [ ] Múltiples idiomas (i18n)
- [ ] Blog/noticias
- [ ] Sistema de comentarios
- [ ] Integración con Discord API
- [ ] Contador de espectadores en vivo
- [ ] Sistema de notificaciones push
- [ ] Galería con lightbox
- [ ] Videos embebidos automáticos desde YouTube

## 📞 Soporte

Si tienes preguntas o problemas:
1. Revisa esta documentación
2. Revisa los comentarios en el código
3. Busca en la consola del navegador errores específicos

---

**¡Hecho con 💜 para streamers increíbles!**

*Versión 1.0.0 - Diciembre 2024*