# 🎯 Guía Rápida de Configuración

Esta guía te mostrará paso a paso cómo configurar tu sitio web de streamer.

## 📌 Configuración en 5 Minutos

### 1️⃣ Información Personal (script.js - Líneas 6-49)

```javascript
const CONFIG = {
    // 👤 Tu información básica
    streamerName: "Ale",                    // ← CAMBIAR: Tu nombre o nick
    profileImage: "assets/profile.jpg",      // ← Ruta de tu foto de perfil
    welcomeMessage: "Tu streamer favorita...", // ← CAMBIAR: Tu mensaje de bienvenida
    mainTitle: "¡Hola! Soy Ale 🎮",         // ← CAMBIAR: Título principal

    // 🔴 Estado de transmisión
    isLive: false,                           // ← CAMBIAR a true cuando estés en vivo
    liveMessage: "🔴 EN VIVO AHORA",
    offlineMessage: "Próximo stream pronto 💜",

    // 🔗 Tus redes sociales (IMPORTANTE: Cambiar todos los enlaces)
    socialLinks: {
        kick: "https://kick.com/tu-usuario",              // ← CAMBIAR
        tiktok: "https://tiktok.com/@tu-usuario",         // ← CAMBIAR
        youtube: "https://youtube.com/@tu-canal",         // ← CAMBIAR
        // Descomentar si usas:
        // discord: "https://discord.gg/tu-servidor",
        // instagram: "https://instagram.com/tu-usuario"
    },

    // 🎮 Juegos que juegas (opcional - se puede editar en HTML directamente)
    games: [
        { icon: "🎮", name: "Minecraft", description: "Construcción y aventuras épicas" },
        { icon: "⚔️", name: "League of Legends", description: "Ranked y diversión" },
        { icon: "🔫", name: "Free Fire", description: "Battle Royale intenso" },
        { icon: "✨", name: "Y más...", description: "Siempre probando juegos nuevos" }
    ],

    // ⏰ Tu horario de streams
    schedule: [
        { day: "Lunes", time: "8:00 PM - 11:00 PM" },      // ← CAMBIAR
        { day: "Miércoles", time: "8:00 PM - 11:00 PM" },  // ← CAMBIAR
        { day: "Viernes", time: "9:00 PM - 12:00 AM" },    // ← CAMBIAR
        { day: "Sábado", time: "7:00 PM - 11:00 PM" }      // ← CAMBIAR
    ],

    // 📊 Tus estadísticas
    stats: {
        yearsStreaming: "2+",      // ← CAMBIAR: Años haciendo streaming
        followers: "10K+",         // ← CAMBIAR: Total de seguidores
        streamsCompleted: "100+"   // ← CAMBIAR: Streams realizados
    }
};
```

---

### 2️⃣ Eventos (script.js - Líneas 57-88)

```javascript
const EVENTS = [
    {
        id: 1,                                    // ID único del evento
        title: "Stream Navideño Especial 🎄",   // ← CAMBIAR: Título del evento
        description: "¡Únete a mi stream...",    // ← CAMBIAR: Descripción
        date: "2024-12-25",                      // ← CAMBIAR: Fecha (YYYY-MM-DD)
        time: "8:00 PM - 12:00 AM",             // ← CAMBIAR: Hora
        image: "assets/event1.jpg",              // ← Imagen del evento (250x250px)
        link: "#",                               // ← CAMBIAR: Link del botón "Me Interesa"
        dateDisplay: "25 DIC"                    // ← CAMBIAR: Fecha corta para mostrar
    },
    // Agrega más eventos copiando este formato:
    {
        id: 2,
        title: "Tu Segundo Evento",
        description: "Descripción del segundo evento",
        date: "2024-12-31",
        time: "10:00 PM - 2:00 AM",
        image: "assets/event2.jpg",
        link: "#",
        dateDisplay: "31 DIC"
    }
    // Puedes agregar tantos eventos como quieras
];
```

**⚠️ IMPORTANTE sobre eventos:**
- La fecha debe estar en formato `YYYY-MM-DD` (Año-Mes-Día)
- Solo se mostrarán eventos con fecha igual o posterior a HOY
- Los eventos pasados se ocultan automáticamente
- Si no hay eventos futuros, aparece el mensaje "No hay eventos próximos"

---

### 3️⃣ Colores (styles.css - Líneas 6-31)

```css
:root {
    /* 🎨 COLORES PRINCIPALES - Cambia estos para cambiar todo el sitio */
    --color-primary: #ff69b4;          /* ← Rosa brillante principal */
    --color-primary-light: #ffb3d9;    /* ← Rosa claro */
    --color-primary-dark: #ff1493;     /* ← Rosa oscuro/fucsia */
    --color-secondary: #ffc0e3;        /* ← Rosa pastel */
    --color-accent: #ff85c0;           /* ← Rosa acento */

    /* 🌑 FONDOS */
    --color-bg-primary: #1a0d1a;       /* ← Fondo oscuro principal */
    --color-bg-secondary: #2d1b2e;     /* ← Fondo oscuro secundario */
    --color-bg-card: #3d2a3e;          /* ← Fondo de tarjetas */

    /* 📏 TAMAÑOS (puedes ajustar) */
    --event-image-size: 250px;         /* ← Tamaño de imágenes de eventos */
}
```

**💡 Ejemplos de otras paletas:**

**Paleta Morada:**
```css
--color-primary: #9b59b6;
--color-primary-light: #bb8fce;
--color-primary-dark: #6c3483;
```

**Paleta Azul:**
```css
--color-primary: #3498db;
--color-primary-light: #85c1e9;
--color-primary-dark: #1a5490;
```

**Paleta Verde:**
```css
--color-primary: #1abc9c;
--color-primary-light: #76d7c4;
--color-primary-dark: #117a65;
```

---

### 4️⃣ Imágenes (Carpeta assets/)

Coloca estas imágenes en la carpeta `assets/`:

| Archivo | Tamaño Recomendado | Uso |
|---------|-------------------|-----|
| `profile.jpg` | 180x180px (cuadrada) | Tu foto de perfil |
| `about.jpg` | Libre (rectangular) | Foto para "Sobre Mí" |
| `event1.jpg` | 250x250px (cuadrada) | Imagen de evento 1 |
| `event2.jpg` | 250x250px (cuadrada) | Imagen de evento 2 |
| `event3.jpg` | 250x250px (cuadrada) | Imagen de evento 3 |
| `clip1.jpg` | 1920x1080px (16:9) | Clip destacado 1 |
| `clip2.jpg` | 1920x1080px (16:9) | Clip destacado 2 |
| `clip3.jpg` | 1920x1080px (16:9) | Clip destacado 3 |
| `clip4.jpg` | 1920x1080px (16:9) | Clip destacado 4 |

**💡 Tip:** Si no tienes una imagen, el sitio mostrará un gradiente rosado automáticamente.

---

## 🔧 Configuraciones Opcionales

### Activar Discord (index.html - Línea 68)

**ANTES (comentado):**
```html
<!-- <a href="https://discord.gg/tu-servidor" target="_blank" class="social-link discord">
    <i class="fab fa-discord"></i>
    <span>Discord</span>
</a> -->
```

**DESPUÉS (activado):**
```html
<a href="https://discord.gg/tu-servidor" target="_blank" class="social-link discord">
    <i class="fab fa-discord"></i>
    <span>Discord</span>
</a>
```

### Activar Instagram (index.html - Línea 73)

**ANTES (comentado):**
```html
<!-- <a href="https://instagram.com/tu-usuario" target="_blank" class="social-link instagram">
    <i class="fab fa-instagram"></i>
    <span>Instagram</span>
</a> -->
```

**DESPUÉS (activado):**
```html
<a href="https://instagram.com/tu-usuario" target="_blank" class="social-link instagram">
    <i class="fab fa-instagram"></i>
    <span>Instagram</span>
</a>
```

### Activar Sección de Donaciones (index.html - Línea 349)

**ANTES (comentado):**
```html
<!--
<section class="support-section">
    <div class="container">
        <h2 class="section-title">Apóyame</h2>
        ...
    </div>
</section>
-->
```

**DESPUÉS (activado):**
```html
<section class="support-section">
    <div class="container">
        <h2 class="section-title">Apóyame</h2>
        ...
    </div>
</section>
```

---

## 🎮 Personalización de Juegos (index.html - Líneas 86-116)

```html
<!-- Puedes cambiar el emoji, nombre y descripción -->
<div class="game-card">
    <div class="game-icon">🎮</div>           <!-- ← CAMBIAR: Emoji del juego -->
    <h3>Minecraft</h3>                        <!-- ← CAMBIAR: Nombre del juego -->
    <p>Construcción y aventuras épicas</p>    <!-- ← CAMBIAR: Descripción -->
</div>

<!-- Puedes agregar más juegos copiando este bloque -->
<div class="game-card">
    <div class="game-icon">🎯</div>
    <h3>Valorant</h3>
    <p>Tactical FPS competitivo</p>
</div>
```

**Emojis sugeridos para juegos populares:**
- 🎮 - Gaming general
- ⚔️ - League of Legends, MOBA
- 🔫 - FPS (Valorant, CS:GO, etc.)
- 🏰 - Minecraft
- 🎯 - Juegos de puntería
- 🃏 - Juegos de cartas
- 🏁 - Racing games
- ⚽ - Juegos deportivos
- 👻 - Terror/Horror
- 🧩 - Puzzles

---

## 📝 Editar Texto "Sobre Mí" (index.html - Líneas 258-270)

```html
<div class="about-text">
    <p>
        <!-- ← CAMBIAR: Tu historia personal -->
        ¡Hola! Soy Ale, una streamer apasionada por los videojuegos...
    </p>
    <p>
        <!-- ← CAMBIAR: Tu mensaje para la comunidad -->
        Mi objetivo es crear un espacio donde todos se sientan bienvenidos...
    </p>
</div>
```

---

## ⚡ Cambios Rápidos Comunes

### Cambiar el título de la página (index.html - Línea 6)
```html
<title>Ale - Streamer Oficial</title>  <!-- ← CAMBIAR -->
```

### Cambiar el año en el footer (index.html - Línea 367)
```html
<p>&copy; 2024 Ale Streamer. Hecho con 💜</p>  <!-- ← CAMBIAR año y nombre -->
```

### Cambiar tamaño de fuentes (styles.css - Líneas 43-48)
```css
--font-size-3xl: 2.5rem;    /* Título principal (más grande = más grande) */
--font-size-2xl: 2rem;      /* Títulos de sección */
--font-size-xl: 1.5rem;     /* Subtítulos */
```

### Cambiar espaciados (styles.css - Líneas 34-39)
```css
--spacing-sm: 1rem;     /* Espaciado pequeño */
--spacing-md: 1.5rem;   /* Espaciado mediano */
--spacing-lg: 2rem;     /* Espaciado grande */
```

---

## 🚨 Errores Comunes y Soluciones

### ❌ "Los eventos no aparecen"
**Causas posibles:**
1. La fecha del evento ya pasó (el sistema solo muestra eventos futuros)
2. Formato de fecha incorrecto (debe ser `YYYY-MM-DD`)
3. El HTML tiene comentados los eventos

**Solución:**
- Verifica que `date: "2024-12-25"` sea una fecha futura
- Asegúrate de que en HTML el `<div class="events-grid">` esté descomentado

### ❌ "Las imágenes no se ven"
**Causas posibles:**
1. Nombre de archivo incorrecto
2. Imagen no está en la carpeta `assets/`
3. Mayúsculas/minúsculas incorrectas

**Solución:**
- Verifica: `assets/profile.jpg` (todo en minúsculas)
- Asegúrate de que la imagen exista en la carpeta

### ❌ "Los colores no cambian"
**Causas posibles:**
1. Caché del navegador

**Solución:**
- Presiona Ctrl + Shift + R (Windows) o Cmd + Shift + R (Mac)
- O abre en modo incógnito

---

## ✅ Checklist de Configuración

Marca cada item cuando lo completes:

- [ ] Cambié mi nombre en `CONFIG.streamerName`
- [ ] Actualicé todos los links de redes sociales
- [ ] Coloqué mi foto de perfil en `assets/profile.jpg`
- [ ] Agregué mis eventos (o dejé vacío si no hay)
- [ ] Actualicé mi horario de streams
- [ ] Cambié las estadísticas (seguidores, años, etc.)
- [ ] Personalicé los juegos que juego
- [ ] Edité el texto "Sobre Mí"
- [ ] Cambié los colores (opcional)
- [ ] Probé el sitio en móvil
- [ ] Verifiqué que todos los enlaces funcionan

---

## 🆘 ¿Necesitas Ayuda?

1. **Revisa el archivo README.md** - Tiene documentación completa
2. **Mira los comentarios en el código** - Todo está explicado
3. **Abre la consola del navegador** (F12) - Verás errores específicos
4. **Compara con el código original** - Quizás algo se borró por error

---

## 🎉 ¡Listo para Publicar!

Una vez que hayas configurado todo:

1. Sube todos los archivos a GitHub
2. Activa GitHub Pages en Settings → Pages
3. ¡Tu sitio estará en línea!

O usa Netlify:
1. Arrastra la carpeta completa a netlify.com/drop
2. ¡Listo en segundos!

---

**¡Éxito con tu nuevo sitio web! 🚀💜**