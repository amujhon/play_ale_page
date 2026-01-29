/* ============================================
   CONFIGURACIÓN GLOBAL DEL SITIO
   Modifica estos valores para personalizar el contenido
   ============================================ */

const CONFIG = {
  // Información personal
  streamerName: "Ale",
  profileImage: "assets/profile.jpg",
  welcomeMessage: "Tu streamer favorita de Minecraft, League of Legends y más",
  mainTitle: "¡Hola! Soy Ale 🎮",

  // Estado de transmisión (cambiar a true cuando esté en vivo)
  isLive: false,
  liveMessage: "🔴 EN VIVO AHORA",
  offlineMessage: "Próximo stream pronto 💜",

  // Enlaces de redes sociales
  socialLinks: {
    kick: "https://kick.com/tu-usuario",
    tiktok: "https://tiktok.com/@tu-usuario",
    youtube: "https://youtube.com/@tu-canal",
    // Descomentar si se usan:
    // discord: "https://discord.gg/tu-servidor",
    // instagram: "https://instagram.com/tu-usuario"
  },

  // Juegos que juegas (puedes agregar o modificar)
  games: [
    {
      icon: "🎮",
      name: "Minecraft",
      description: "Construcción y aventuras épicas",
    },
    {
      icon: "⚔️",
      name: "League of Legends",
      description: "Ranked y diversión con viewers",
    },
    { icon: "🔫", name: "Free Fire", description: "Battle Royale intenso" },
    {
      icon: "✨",
      name: "Y más...",
      description: "Siempre probando juegos nuevos",
    },
  ],

  // Horario de streams (formato 24h)
  schedule: [
    { day: "Lunes", time: "8:00 PM - 11:00 PM" },
    { day: "Miércoles", time: "8:00 PM - 11:00 PM" },
    { day: "Viernes", time: "9:00 PM - 12:00 AM" },
    { day: "Sábado", time: "7:00 PM - 11:00 PM" },
  ],

  // Estadísticas (sobre mí)
  stats: {
    yearsStreaming: "2+",
    followers: "10K+",
    streamsCompleted: "100+",
  },
};

/* ============================================
   EVENTOS
   Agrega, modifica o elimina eventos aquí
   Formato de fecha: "YYYY-MM-DD"
   ============================================ */

const EVENTS = [
  {
    id: 1,
    title: "Stream Navideño Especial 🎄",
    description:
      "¡Únete a mi stream especial de Navidad! Habrá sorteos, juegos navideños y mucha diversión. No te lo pierdas.",
    date: "2026-12-25",
    time: "8:00 PM - 12:00 AM",
    image: "assets/event1.jpg",
    link: "#", // Enlace al que lleva el botón "Me Interesa"
    dateDisplay: "25 DIC",
  },
  {
    id: 2,
    title: "Maratón de Año Nuevo 🎉",
    description:
      "¡Celebremos juntos la llegada del año nuevo con un maratón épico! 24 horas de puro gaming y diversión.",
    date: "2024-12-31",
    time: "Todo el día",
    image: "assets/event2.jpg",
    link: "#",
    dateDisplay: "31 DIC",
  },
  {
    id: 3,
    title: "Torneo de Viewers 🏆",
    description:
      "Primer torneo del año con premios increíbles. ¡Todos están invitados a participar! Regístrate en el Discord.",
    date: "2025-01-15",
    time: "6:00 PM - 10:00 PM",
    image: "assets/event3.jpg",
    link: "#",
    dateDisplay: "15 ENE",
  },
];

/* ============================================
   FUNCIONES DE UTILIDAD
   ============================================ */

/**
 * Obtiene la fecha actual sin hora
 * @returns {Date} Fecha actual a las 00:00:00
 */
function getCurrentDate() {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now;
}

/**
 * Convierte una fecha en formato "YYYY-MM-DD" a objeto Date
 * @param {string} dateString - Fecha en formato "YYYY-MM-DD"
 * @returns {Date} Objeto Date
 */
function parseDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Filtra eventos para mostrar solo eventos futuros
 * @param {Array} events - Array de eventos
 * @returns {Array} Array de eventos futuros
 */
function filterUpcomingEvents(events) {
  const today = getCurrentDate();

  return events
    .filter((event) => {
      const eventDate = parseDate(event.date);
      return eventDate >= today;
    })
    .sort((a, b) => {
      // Ordenar por fecha ascendente
      return parseDate(a.date) - parseDate(b.date);
    });
}

/**
 * Obtiene el nombre del mes actual
 * @returns {string} Nombre del mes y año
 */
function getCurrentMonthName() {
  const months = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];
  const now = new Date();
  return `${months[now.getMonth()]} ${now.getFullYear()}`;
}

/* ============================================
   RENDERIZADO DE EVENTOS
   ============================================ */

/**
 * Renderiza la sección de eventos
 * Muestra eventos futuros o mensaje de "no hay eventos"
 */
function renderEvents() {
  const eventsGrid = document.getElementById("eventsGrid");
  const noEventsDiv = document.getElementById("noEvents");

  if (!eventsGrid && !noEventsDiv) {
    console.warn("No se encontraron elementos de eventos en el DOM");
    return;
  }

  // Obtener solo eventos futuros
  const upcomingEvents = filterUpcomingEvents(EVENTS);

  if (upcomingEvents.length === 0) {
    // No hay eventos futuros - mostrar mensaje
    if (noEventsDiv) {
      noEventsDiv.style.display = "block";
    }
    if (eventsGrid) {
      eventsGrid.style.display = "none";
    }
  } else {
    // Hay eventos - mostrar tarjetas
    if (noEventsDiv) {
      noEventsDiv.style.display = "none";
    }
    if (eventsGrid) {
      eventsGrid.style.display = "grid";
      eventsGrid.innerHTML = upcomingEvents
        .map(
          (event) => `
                <div class="event-card" data-event-date="${event.date}">
                    <div class="event-image">
                        <img src="${event.image}" alt="${event.title}" onerror="this.src='assets/placeholder.jpg'">
                        <div class="event-date-badge">${event.dateDisplay}</div>
                    </div>
                    <div class="event-content">
                        <h3 class="event-title">${event.title}</h3>
                        <p class="event-description">${event.description}</p>
                        <p class="event-time">
                            <i class="fas fa-clock"></i> ${event.time}
                        </p>
                        <a href="${event.link}" class="btn-interest" onclick="handleInterestClick(event, ${event.id})">
                            <i class="fas fa-heart"></i> Me Interesa
                        </a>
                    </div>
                </div>
            `,
        )
        .join("");
    }
  }

  // Actualizar el calendario
  const currentMonth = document.getElementById("currentMonth");
  if (currentMonth) {
    currentMonth.textContent = getCurrentMonthName();
  }
}

/**
 * Maneja el clic en el botón "Me Interesa"
 * @param {Event} e - Evento del clic
 * @param {number} eventId - ID del evento
 */
function handleInterestClick(e, eventId) {
  // Si quieres prevenir la navegación y hacer algo personalizado
  // e.preventDefault();

  console.log(`Usuario interesado en evento ${eventId}`);

  // Aquí puedes agregar lógica adicional, como:
  // - Guardar en localStorage
  // - Mostrar un modal de confirmación
  // - Enviar analytics
  // - etc.
}

/* ============================================
   FUNCIONALIDAD DEL BOTÓN "VOLVER ARRIBA"
   ============================================ */

function initBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");

  if (!backToTopBtn) return;

  // Mostrar/ocultar botón según scroll
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  // Scroll suave al inicio
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* ============================================
   ANIMACIONES AL HACER SCROLL
   ============================================ */

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observar secciones
  const sections = document.querySelectorAll(
    ".games-section, .schedule-section, .events-section, .about-section, .gallery-section",
  );

  sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(section);
  });
}

/* ============================================
   ACTUALIZACIÓN DEL ESTADO EN VIVO
   ============================================ */

function updateLiveStatus() {
  const liveStatus = document.getElementById("liveStatus");

  if (!liveStatus) return;

  if (CONFIG.isLive) {
    liveStatus.innerHTML = `<span class="live-badge pulse">${CONFIG.liveMessage}</span>`;
  } else {
    liveStatus.innerHTML = `<span class="offline-badge">${CONFIG.offlineMessage}</span>`;
  }
}

/* ============================================
   EFECTO PARALLAX EN EL HERO
   ============================================ */

function initParallax() {
  const hero = document.querySelector(".hero");
  const heroContent = document.querySelector(".hero-content");

  if (!hero || !heroContent) return;

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;

    if (scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${rate}px)`;
      heroContent.style.opacity = 1 - scrolled / 700;
    }
  });
}

/* ============================================
   CONTADOR DE TIEMPO PARA PRÓXIMO EVENTO
   ============================================ */

/**
 * Calcula el tiempo restante hasta un evento
 * @param {string} dateString - Fecha del evento en formato "YYYY-MM-DD"
 * @returns {Object} Objeto con días, horas, minutos y segundos
 */
function getTimeUntilEvent(dateString) {
  const eventDate = parseDate(dateString);
  eventDate.setHours(20, 0, 0, 0); // Asumir 8:00 PM por defecto

  const now = new Date();
  const difference = eventDate - now;

  if (difference <= 0) {
    return null;
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

/* ============================================
   MANEJO DE IMÁGENES CON ERROR
   ============================================ */

function initImageErrorHandling() {
  // Manejar imágenes que no cargan
  document.addEventListener(
    "error",
    (e) => {
      if (e.target.tagName === "IMG") {
        e.target.style.background =
          "linear-gradient(135deg, #ff69b4 0%, #ff1493 100%)";
        e.target.style.display = "flex";
        e.target.style.alignItems = "center";
        e.target.style.justifyContent = "center";
        e.target.alt = "🎮";
      }
    },
    true,
  );
}

/* ============================================
   EASTER EGGS Y DETALLES DIVERTIDOS
   ============================================ */

function initEasterEggs() {
  // Mensaje en consola
  console.log(
    "%c¡Hola! 👋",
    "color: #ff69b4; font-size: 24px; font-weight: bold;",
  );
  console.log(
    "%c¿Te gusta el sitio? ¡Sígueme en mis redes! 💜",
    "color: #ffb3d9; font-size: 16px;",
  );

  // Efecto de confeti al hacer clic en el perfil (opcional)
  const profileImage = document.querySelector(".profile-image");
  if (profileImage) {
    let clickCount = 0;
    profileImage.addEventListener("click", () => {
      clickCount++;
      if (clickCount >= 5) {
        console.log("🎉 ¡Encontraste el easter egg! 🎉");
        // Aquí podrías agregar un efecto de confeti o algo divertido
        clickCount = 0;
      }
    });
  }
}

/* ============================================
   COPIAR ENLACES AL PORTAPAPELES
   ============================================ */

function initCopyToClipboard() {
  const socialLinks = document.querySelectorAll(".social-link");

  socialLinks.forEach((link) => {
    // Agregar opción de copiar con clic derecho (opcional)
    link.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      const url = link.getAttribute("href");

      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
          // Mostrar feedback visual
          const originalText = link.querySelector("span").textContent;
          link.querySelector("span").textContent = "¡Copiado!";

          setTimeout(() => {
            link.querySelector("span").textContent = originalText;
          }, 1500);
        });
      }
    });
  });
}

/* ============================================
   MODO OSCURO/CLARO (OPCIONAL - COMENTADO)
   ============================================ */

/*
function initThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.className = 'theme-toggle';
    themeToggle.setAttribute('aria-label', 'Cambiar tema');

    document.body.appendChild(themeToggle);

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const icon = themeToggle.querySelector('i');
        icon.className = document.body.classList.contains('light-theme')
            ? 'fas fa-sun'
            : 'fas fa-moon';
    });
}
*/

/* ============================================
   ESTADÍSTICAS EN TIEMPO REAL (OPCIONAL)
   ============================================ */

/**
 * Anima números incrementalmente
 * @param {HTMLElement} element - Elemento que contiene el número
 * @param {number} target - Número objetivo
 * @param {number} duration - Duración de la animación en ms
 */
function animateNumber(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

/* ============================================
   INICIALIZACIÓN
   Todas las funciones se ejecutan cuando el DOM está listo
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  console.log("🎮 Sitio web cargado correctamente");

  // Funciones principales
  renderEvents();
  updateLiveStatus();
  initBackToTop();
  initScrollAnimations();
  initParallax();
  initImageErrorHandling();
  initEasterEggs();
  initCopyToClipboard();

  // Actualizar eventos cada hora por si cambia la fecha
  setInterval(renderEvents, 3600000); // 1 hora

  console.log(`📅 Eventos próximos: ${filterUpcomingEvents(EVENTS).length}`);
});

/* ============================================
   EXPORTAR FUNCIONES (para uso en HTML si es necesario)
   ============================================ */

// Hacer algunas funciones globales si se necesitan en el HTML
window.renderEvents = renderEvents;
window.handleInterestClick = handleInterestClick;
window.filterUpcomingEvents = filterUpcomingEvents;

/* ============================================
   NOTAS DE DESARROLLO
   ============================================

   CÓMO USAR ESTE ARCHIVO:

   1. CONFIGURAR INFORMACIÓN:
      - Edita el objeto CONFIG al inicio del archivo
      - Cambia nombres, enlaces, estadísticas, etc.

   2. AGREGAR/MODIFICAR EVENTOS:
      - Edita el array EVENTS
      - Formato de fecha: "YYYY-MM-DD"
      - El sistema filtrará automáticamente eventos pasados

   3. MOSTRAR/OCULTAR EVENTOS EN HTML:
      - Si EVENTS está vacío o no hay eventos futuros:
        Se muestra automáticamente el mensaje "No hay eventos"
      - Si hay eventos futuros:
        Se muestran las tarjetas automáticamente

   4. PERSONALIZAR COMPORTAMIENTO:
      - Función handleInterestClick: Agregar lógica al hacer clic
      - Función renderEvents: Modificar cómo se muestran los eventos
      - Añadir más funciones según necesidades

   5. OPTIMIZACIONES FUTURAS:
      - Conectar con API para eventos dinámicos
      - Agregar sistema de notificaciones
      - Integrar con plataformas de streaming
      - Sistema de registro para torneos

   ============================================ */
