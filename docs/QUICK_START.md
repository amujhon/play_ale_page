# ⚡ Guía de Inicio Rápido - Cambios Esenciales

Esta es una lista de los cambios MÁS IMPORTANTES que debes hacer antes de publicar tu sitio.

---

## 🔥 5 CAMBIOS OBLIGATORIOS (5 minutos)

### 1. Cambia tu nombre y mensaje de bienvenida

**Archivo:** `script.js` (líneas 11-14)

```javascript
streamerName: "TuNombre",                                    // ← CAMBIAR AQUÍ
profileImage: "assets/profile.jpg",
welcomeMessage: "Tu mensaje de bienvenida personalizado",   // ← CAMBIAR AQUÍ
mainTitle: "¡Hola! Soy TuNombre 🎮",                        // ← CAMBIAR AQUÍ
```

---

### 2. Actualiza TODOS tus links de redes sociales

**Archivo:** `script.js` (líneas 21-26)

```javascript
socialLinks: {
    kick: "https://kick.com/TU-USUARIO-AQUI",           // ← CAMBIAR
    tiktok: "https://tiktok.com/@TU-USUARIO-AQUI",      // ← CAMBIAR
    youtube: "https://youtube.com/@TU-CANAL-AQUI",      // ← CAMBIAR
}
```

⚠️ **IMPORTANTE:** Si no cambias estos links, llevarán a páginas que no existen.

---

### 3. Coloca tu foto de perfil

**Ubicación:** `assets/profile.jpg`

- Tamaño recomendado: 180x180px (o mayor)
- Se mostrará en círculo
- Si no tienes una foto aún, usa: https://picsum.photos/180/180

**Alternativa temporal:** Cambia la ruta en `index.html` línea 18:
```html
<img src="https://picsum.photos/180/180" alt="Tu Nombre">
```

---

### 4. Agrega tus eventos (o déjalos vacíos)

**Archivo:** `script.js` (líneas 57-88)

**OPCIÓN A - Tengo eventos:**
```javascript
const EVENTS = [
    {
        id: 1,
        title: "Mi Evento Increíble 🎉",
        description: "Descripción de lo que haremos",
        date: "2025-01-20",              // ← Fecha futura (YYYY-MM-DD)
        time: "8:00 PM - 11:00 PM",
        image: "assets/event1.jpg",
        link: "#",
        dateDisplay: "20 ENE"
    }
];
```

**OPCIÓN B - No tengo eventos todavía:**
```javascript
const EVENTS = [];  // ← Dejar vacío, se mostrará "No hay eventos"
```

---

### 5. Actualiza tu horario de streams

**Archivo:** `script.js` (líneas 37-42)

```javascript
schedule: [
    { day: "Lunes", time: "8:00 PM - 11:00 PM" },      // ← CAMBIAR
    { day: "Miércoles", time: "8:00 PM - 11:00 PM" },  // ← CAMBIAR
    { day: "Viernes", time: "9:00 PM - 12:00 AM" },    // ← CAMBIAR
    { day: "Sábado", time: "7:00 PM - 11:00 PM" }      // ← CAMBIAR
]
```

Borra las líneas de días que no transmites.

---

## 🎨 Cambios Opcionales (Personalización)

### Cambiar colores principales

**Archivo:** `styles.css` (líneas 10-14)

```css
--color-primary: #ff69b4;          /* Rosa principal - Cámbialo por tu color */
--color-primary-light: #ffb3d9;    /* Versión clara */
--color-primary-dark: #ff1493;     /* Versión oscura */
```

**Ejemplos de colores populares:**
- Morado: `#9b59b6`
- Azul: `#3498db`
- Verde: `#1abc9c`
- Rojo: `#e74c3c`
- Naranja: `#e67e22`

---

### Agregar Discord e Instagram

**Archivo:** `index.html` (líneas 68 y 73)

**Discord - Encuentra esto:**
```html
<!-- <a href="https://discord.gg/tu-servidor" target="_blank" class="social-link discord">
    <i class="fab fa-discord"></i>
    <span>Discord</span>
</a> -->
```

**Cámbialo por esto:**
```html
<a href="https://discord.gg/TU-SERVIDOR-AQUI" target="_blank" class="social-link discord">
    <i class="fab fa-discord"></i>
    <span>Discord</span>
</a>
```

(Elimina `<!--` al inicio y `-->` al final)

---

### Cambiar estadísticas

**Archivo:** `script.js` (líneas 45-49)

```javascript
stats: {
    yearsStreaming: "3+",      // ← Años haciendo streaming
    followers: "25K+",         // ← Total de seguidores
    streamsCompleted: "200+"   // ← Streams realizados
}
```

---

### Editar "Sobre Mí"

**Archivo:** `index.html` (líneas 258-270)

Busca:
```html
<p>
    ¡Hola! Soy Ale, una streamer apasionada...
</p>
```

Reemplaza con tu propia historia.

---

## 📸 Checklist de Imágenes

Coloca estas imágenes en la carpeta `assets/`:

- [ ] `profile.jpg` - Tu foto de perfil (180x180px)
- [ ] `about.jpg` - Foto para "Sobre Mí" (libre)
- [ ] `event1.jpg` - Imagen de evento (250x250px) *si tienes eventos*
- [ ] `event2.jpg` - Imagen de evento (250x250px) *si tienes eventos*
- [ ] `event3.jpg` - Imagen de evento (250x250px) *si tienes eventos*
- [ ] `clip1.jpg` - Clip destacado (16:9) *opcional*
- [ ] `clip2.jpg` - Clip destacado (16:9) *opcional*
- [ ] `clip3.jpg` - Clip destacado (16:9) *opcional*
- [ ] `clip4.jpg` - Clip destacado (16:9) *opcional*

**¿No tienes imágenes todavía?**
Usa placeholders temporales: https://picsum.photos/

---

## 🚀 ¿Listo para Publicar?

### Checklist Final

- [ ] Cambié mi nombre en `script.js`
- [ ] Actualicé TODOS los links de redes sociales
- [ ] Coloqué mi foto de perfil en `assets/`
- [ ] Configuré mis eventos (o dejé el array vacío)
- [ ] Actualicé mi horario de streams
- [ ] Cambié el texto "Sobre Mí"
- [ ] Probé el sitio en el navegador (abre `index.html`)
- [ ] Verifiqué que se ve bien en móvil (F12 → modo responsive)

---

## 📤 Publicar tu Sitio

### Opción 1: GitHub Pages (Recomendado - GRATIS)

1. Crea una cuenta en https://github.com
2. Crea un nuevo repositorio (puede ser privado)
3. Sube todos los archivos
4. Ve a Settings → Pages
5. Selecciona la rama "main"
6. ¡Listo! Tu sitio estará en `https://tu-usuario.github.io/nombre-repo`

### Opción 2: Netlify (Más fácil - GRATIS)

1. Ve a https://www.netlify.com/
2. Arrastra toda la carpeta del proyecto
3. ¡Listo en 30 segundos!

### Opción 3: Vercel (Moderno - GRATIS)

1. Ve a https://vercel.com/
2. Conecta tu GitHub o arrastra la carpeta
3. ¡Publicado!

---

## ❓ Preguntas Frecuentes

**P: ¿Necesito saber programar?**
R: No, solo sigue esta guía y cambia los textos indicados.

**P: ¿Los eventos se actualizan solos?**
R: Sí, los eventos pasados se ocultan automáticamente.

**P: ¿Puedo cambiar los colores?**
R: Sí, solo cambia las variables en `styles.css` (líneas 10-14).

**P: ¿Qué pasa si no tengo Discord?**
R: No pasa nada, déjalo comentado (con `<!--` y `-->`).

**P: No tengo imágenes, ¿qué hago?**
R: Usa placeholders de internet o espera a tener las tuyas.

**P: ¿Cómo sé si está funcionando?**
R: Abre `index.html` en tu navegador y revisa que todo se vea bien.

**P: ¿Es gratis publicar el sitio?**
R: Sí, GitHub Pages, Netlify y Vercel son 100% gratuitos.

---

## 🆘 ¿Problemas?

1. **Las imágenes no se ven**
   - Verifica que estén en la carpeta `assets/`
   - Revisa que los nombres sean exactos (mayúsculas/minúsculas importan)

2. **Los colores no cambian**
   - Limpia la caché: Ctrl + Shift + R (Windows) o Cmd + Shift + R (Mac)

3. **Los eventos no aparecen**
   - Verifica que la fecha sea futura: `"2025-01-20"` (formato YYYY-MM-DD)
   - Revisa que el array `EVENTS` no esté vacío

4. **Los links no funcionan**
   - Asegúrate de incluir `https://` al inicio

---

## 📚 Más Ayuda

- **Guía Completa:** Lee `README.md`
- **Configuración Detallada:** Lee `CONFIG_GUIDE.md`
- **Imágenes:** Lee `assets/README_IMAGES.txt`
- **Ejemplo con Eventos:** Abre `index_WITH_EVENTS_EXAMPLE.html`

---

## 💜 ¡Éxito!

Siguiendo estos pasos, tu sitio web estará listo en menos de 10 minutos.

**¿Ya terminaste?** ¡Comparte tu sitio en redes sociales! 🎉

---

*Creado con 💜 para streamers increíbles*
*Versión 1.0 - 2024*