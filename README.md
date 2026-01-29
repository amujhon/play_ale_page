# 🎮 Sitio Web para Streamer - Ale

Plantilla moderna y completamente personalizable para streamers, con diseño responsive y tonos rosados.

---

## ✨ Cambios Recientes (Última Actualización)

### 🔄 Redes Sociales Rediseñadas
- **Botones circulares**: Las redes sociales ahora son botones circulares elegantes
- **Ubicación mejorada**: Están justo debajo del mensaje "Próximo stream pronto 💜"
- **Solo íconos**: Sin texto, diseño más limpio y moderno
- **Animación al hover**: Efecto de elevación y brillo al pasar el mouse

### ⬇️ Indicador de Scroll
- **Flecha animada**: Nueva flecha en la parte inferior del hero
- **Movimiento constante**: Animación suave de rebote
- **Guía visual**: Indica claramente que hay que hacer scroll

---

## 🚀 Inicio Rápido

1. **Lee primero**: `docs/LEEME_PRIMERO.txt`
2. **Configura**: Edita `script.js` (tu información personal)
3. **Personaliza**: Cambia colores en `styles.css` (opcional)
4. **Agrega imágenes**: Coloca tus fotos en carpeta `assets/`
5. **Prueba**: Abre `index.html` en tu navegador
6. **Publica**: Sube a GitHub Pages, Netlify o Vercel

---

## 📁 Estructura del Proyecto

```
play_ale_page/
│
├── index.html                          # Página principal
├── index_WITH_EVENTS_EXAMPLE.html      # Ejemplo con eventos
├── styles.css                          # Estilos (tonos rosados)
├── script.js                           # Configuración y lógica
│
├── assets/                             # Tus imágenes aquí
│   └── README_IMAGES.txt               # Guía de imágenes
│
└── docs/                               # Documentación completa
    ├── LEEME_PRIMERO.txt               # ⭐ EMPIEZA AQUÍ
    ├── QUICK_START.md                  # Guía de 5 minutos
    ├── CONFIG_GUIDE.md                 # Configuración detallada
    ├── README.md                       # Documentación completa
    └── ESTRUCTURA.md                   # Organización del proyecto
```

---

## 🎨 Características Principales

### Diseño
- ✅ Tonos rosados personalizables
- ✅ 100% responsive (móvil, tablet, desktop)
- ✅ Animaciones suaves y modernas
- ✅ Efectos de hover y parallax

### Secciones
- ✅ Hero con foto de perfil y redes sociales circulares
- ✅ Flecha animada guía de scroll
- ✅ Juegos (Minecraft, LoL, Free Fire, "y más")
- ✅ Horario de streams
- ✅ Eventos con filtrado automático por fecha
- ✅ Sobre mí con estadísticas
- ✅ Galería de clips
- ✅ Footer

### Sistema de Eventos Inteligente
- ✅ Muestra solo eventos futuros
- ✅ Oculta eventos pasados automáticamente
- ✅ Mensaje alternativo cuando no hay eventos
- ✅ Tarjetas con imagen, descripción y botón

---

## 💻 Archivos Principales

### `index.html`
- Estructura HTML completa
- Redes sociales como botones circulares en el hero
- Flecha animada de scroll
- Comentarios detallados en español

### `styles.css`
- Variables CSS para personalización fácil
- Estilos para botones circulares de redes sociales
- Animación `bounceArrow` para la flecha
- Diseño responsive con 3 breakpoints

### `script.js`
- Objeto `CONFIG` con toda tu información
- Array `EVENTS` para gestionar eventos
- Filtrado automático de eventos pasados
- Funciones documentadas

---

## 🎯 3 Pasos Esenciales

### 1️⃣ Editar Información Personal
Abre `script.js` y cambia:
```javascript
const CONFIG = {
    streamerName: "TuNombre",           // ← CAMBIAR
    socialLinks: {
        kick: "https://kick.com/tu-usuario",     // ← CAMBIAR
        tiktok: "https://tiktok.com/@tu-usuario", // ← CAMBIAR
        youtube: "https://youtube.com/@tu-canal"  // ← CAMBIAR
    }
};
```

### 2️⃣ Agregar tu Foto
Coloca tu foto de perfil en:
```
assets/profile.jpg  (180x180px recomendado)
```

### 3️⃣ Configurar Eventos
En `script.js`:
```javascript
const EVENTS = [
    {
        title: "Mi Evento",
        date: "2025-01-20",  // Fecha futura (YYYY-MM-DD)
        // ... más detalles
    }
];

// O si no tienes eventos:
const EVENTS = [];
```

---

## 🎨 Personalización de Colores

Abre `styles.css` y cambia estas variables:

```css
:root {
    --color-primary: #ff69b4;       /* Rosa principal */
    --color-primary-light: #ffb3d9; /* Rosa claro */
    --color-primary-dark: #ff1493;  /* Rosa oscuro */
}
```

**Otras paletas populares:**
- Morado: `#9b59b6`, `#bb8fce`, `#6c3483`
- Azul: `#3498db`, `#85c1e9`, `#1a5490`
- Verde: `#1abc9c`, `#76d7c4`, `#117a65`

---

## 📱 Botones Circulares de Redes Sociales

### Ubicación
Justo debajo del mensaje "Próximo stream pronto 💜" en el hero.

### Características
- Tamaño: 60px (desktop), 55px (tablet), 50px (móvil)
- Solo íconos, sin texto
- Borde del color de la red social
- Efecto hover: Elevación + brillo + escala
- 3 activos: Kick, TikTok, YouTube
- 2 comentados: Discord, Instagram

### Activar Discord/Instagram
En `index.html`, busca y descomenta:
```html
<!-- <a href="https://discord.gg/tu-servidor" target="_blank" class="social-circle discord">
    <i class="fab fa-discord"></i>
</a> -->
```

---

## ⬇️ Flecha Animada de Scroll

### Características
- Ubicación: Parte inferior del hero
- Animación: Rebote suave constante (2s loop)
- Color: Rosa con brillo
- Responsive: Se adapta al tamaño de pantalla

### Personalización
En `styles.css`:
```css
.scroll-indicator i {
    font-size: var(--font-size-2xl);  /* Cambiar tamaño */
    color: var(--color-primary);      /* Cambiar color */
}

@keyframes bounceArrow {
    /* Modificar velocidad/distancia */
    50% {
        transform: translateX(-50%) translateY(15px);
    }
}
```

---

## 📸 Imágenes Necesarias

Coloca en carpeta `assets/`:

| Archivo | Tamaño | Uso |
|---------|--------|-----|
| `profile.jpg` | 180x180px | Foto de perfil (circular) |
| `about.jpg` | Libre | Sección "Sobre Mí" |
| `event1-3.jpg` | 250x250px | Imágenes de eventos |
| `clip1-4.jpg` | 16:9 | Galería de clips |

**Sin imágenes todavía?** Usa placeholders temporales de https://picsum.photos/

---

## 🚀 Publicar tu Sitio (GRATIS)

### GitHub Pages (Recomendado)
1. Sube los archivos a un repositorio de GitHub
2. Settings → Pages → Activa Pages
3. Tu sitio: `https://tu-usuario.github.io/nombre-repo`

### Netlify (Más rápido)
1. Ve a https://netlify.com
2. Arrastra la carpeta del proyecto
3. ¡Listo en 30 segundos!

### Vercel
1. Ve a https://vercel.com
2. Conecta GitHub o arrastra carpeta
3. ¡Publicado!

---

## ✅ Checklist Pre-Publicación

- [ ] Cambié mi nombre en `script.js`
- [ ] Actualicé todos los links de redes sociales
- [ ] Coloqué `profile.jpg` en `assets/`
- [ ] Configuré mis eventos (o dejé array vacío)
- [ ] Actualicé horario de streams
- [ ] Cambié texto "Sobre Mí"
- [ ] Probé en navegador (abre `index.html`)
- [ ] Verifiqué responsive (F12 → modo móvil)
- [ ] Enlaces funcionan correctamente

---

## 📚 Documentación Completa

Consulta la carpeta `docs/` para más información:

- **LEEME_PRIMERO.txt** - Bienvenida y resumen
- **QUICK_START.md** - Guía de 5 minutos
- **CONFIG_GUIDE.md** - Configuración paso a paso
- **README.md** - Documentación completa
- **ESTRUCTURA.md** - Organización del proyecto
- **assets/README_IMAGES.txt** - Guía de imágenes

---

## 🆘 ¿Necesitas Ayuda?

1. Revisa `docs/LEEME_PRIMERO.txt`
2. Lee `docs/QUICK_START.md`
3. Consulta `docs/CONFIG_GUIDE.md`
4. Abre consola del navegador (F12) para ver errores

---

## 💡 Características Técnicas

- **Sin frameworks**: HTML, CSS, JavaScript vanilla
- **Sin dependencias npm**: Solo Font Awesome (CDN)
- **Mobile-first**: Diseñado primero para móvil
- **Variables CSS**: Personalización centralizada
- **Código limpio**: Comentarios en español
- **Accesibilidad**: Labels ARIA en botones

---

## 🎉 Características Nuevas

### Botones Circulares
```css
.social-circle {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    /* Efecto hover con elevación */
}
```

### Flecha Animada
```css
@keyframes bounceArrow {
    /* Rebote suave en loop */
}
```

---

## 📝 Notas de Versión

**v1.1.0** - Última actualización
- ✅ Redes sociales movidas al hero como botones circulares
- ✅ Flecha animada de scroll agregada
- ✅ Eliminada sección separada de redes sociales
- ✅ Mejoras en responsive design
- ✅ Nuevas animaciones CSS

**v1.0.0** - Versión inicial
- ✅ Plantilla completa con todas las secciones
- ✅ Sistema de eventos con filtrado
- ✅ Diseño responsive
- ✅ Documentación completa

---

## 🤝 Créditos

- **Font Awesome** - Íconos
- **Google Fonts** - Tipografía (sistema)
- **Picsum Photos** - Placeholders de ejemplo

---

## 📄 Licencia

Uso libre. Personaliza y usa como desees para tu sitio de streamer.

---

## 💜 ¡Hecho con amor para streamers!

Si te gusta este proyecto, compártelo con otros streamers 🚀

---

**¿Listo para empezar?** 👉 Lee `docs/LEEME_PRIMERO.txt`

*Última actualización: Enero 2025 - v1.1.0*