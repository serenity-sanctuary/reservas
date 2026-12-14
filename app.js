const API_BASE = 'http://localhost:3001/api';
const STORAGE_RESERVAS_KEY = 'serenity_reservas_v1';

const HERO_SLIDES = [
  {
    imagen: 'img/arreglo-piedras-spa-velas-encendidas_23-2148268432.avif',
    kicker: 'BIENESTAR REAL Y CUIDADO INFANTIL',
    titulo: 'Serenity Spa & Guardería',
    desc: 'Disfrutá de tratamientos revitalizantes mientras los más chicos juegan y descansan en un espacio verde y seguro.'
  },
  {
    imagen: 'img/images.jfif',
    kicker: 'SALAS VERDES SIN PANTALLAS',
    titulo: 'Cuidado Infantil Acompañado',
    desc: 'Educadoras especializadas, actividades sensoriales y aviso inmediato si necesitás asistir a tu hijo/a.'
  }
];

const TIPOS_SPA = [
  {
    id: 'spa-hidro',
    categoria: 'HIDROTERAPIA',
    nombre: 'Circuito Termal Verde',
    duracion: '90 min',
    minutos: 90,
    precio: '$30.500',
    imagen: 'img/images (1).jfif'
  },
  {
    id: 'spa-masajes',
    categoria: 'MASAJES',
    nombre: 'Masaje Botánico Relax',
    duracion: '60 min',
    minutos: 60,
    precio: '$20.000',
    imagen: 'img/30min.webp'
  },
  {
    id: 'spa-facial',
    categoria: 'TERAPIAS FACIALES',
    nombre: 'Ritual Herbal Luminoso',
    duracion: '75 min',
    minutos: 75,
    precio: '$26.800',
    imagen: 'img/images (2).jfif'
  },
  {
    id: 'spa-integral',
    categoria: 'EXPERIENCIA COMPLETA',
    nombre: 'Día Serenity Integral',
    duracion: '150 min',
    minutos: 150,
    precio: '$39.000',
    imagen: 'img/istockphoto-1427546676-612x612.jpg'
  }
];

const GUIA_CUIDADOS = [
  {
    id: 'ingreso',
    tab: '1. Ingreso y Seguridad',
    titulo: 'Recepción Cuidada y Vínculo Directo',
    resumen: 'Cada niño ingresa con un registro claro de alergias, preferencias y contacto directo con tu cabina.',
    imagen: 'img/images (3).jfif',
    pasos: [
      'Identificación vinculada entre adulto y niño al momento del check-in.',
      'Revisión previa de alergias alimentarias, siestas habituales y objetos de apego.',
      'Canal directo con recepción para avisarte de inmediato si el niño lo necesita.'
    ],
    syncNote: 'El ingreso a la guardería se habilita 15 minutos antes del inicio de tu sesión de spa.'
  },
  {
    id: 'actividades',
    tab: '2. Juego y Descanso',
    titulo: 'Juego Sensorial, Arte y Calma',
    resumen: 'Propuestas lúdicas adaptadas por edad, con espacios tranquilos y sin estimulación de pantallas.',
    imagen: 'img/images (4).jfif',
    pasos: [
      'Rincones divididos por edad con materiales nobles, bloques, pintura lavable y cuentos.',
      'Zona de descanso suave con colchonetas y mantas limpias para siestas cortas.',
      'Acompañamiento constante con grupos reducidos para evitar ruidos o agobios.'
    ],
    syncNote: 'La duración del cuidado se ajusta automáticamente a los minutos de tu tratamiento elegido.'
  },
  {
    id: 'merienda',
    tab: '3. Merienda y Retiro',
    titulo: 'Hidratación, Colación y Reporte',
    resumen: 'Cuidamos su alimentación durante la estadía y te entregamos un resumen al finalizar.',
    imagen: 'img/istockphoto-2229137539-612x612.jpg',
    pasos: [
      'Agua fresca disponible en todo momento y colaciones saludables según el horario.',
      'Control estricto de restricciones alimentarias registradas en la ficha inicial.',
      'Reporte breve de cómo estuvo el niño y qué actividades disfrutó al retirarlo.'
    ],
    syncNote: 'Al cerrar tu turno de spa, recibís el aviso para el retiro coordinado en guardería.'
  }
];

let slideActual = 0;
let spaSeleccionado = TIPOS_SPA[0];
let cuidadoActivoId = GUIA_CUIDADOS[0].id;

function aplicarSlideHero() {
  const slide = HERO_SLIDES[slideActual];
  const imgEl = document.getElementById('hero-img');
  if (!imgEl) return;

  imgEl.style.display = 'block';
  imgEl.src = slide.imagen;
  imgEl.alt = slide.titulo;

  document.getElementById('hero-kicker').textContent = slide.kicker;
  document.getElementById('hero-title').textContent = slide.titulo;
  document.getElementById('hero-desc').textContent = slide.desc;
}

function renderTiposSpa() {
  const grid = document.getElementById('grid-spa');
  if (!grid) return;
  grid.innerHTML = '';

  TIPOS_SPA.forEach((spa) => {
    const selected = spa.id === spaSeleccionado.id;
    const card = document.createElement('article');
    card.className = `spa-tile ${selected ? 'selected' : ''}`;
    card.innerHTML = `
      <img
        src="${spa.imagen}"
        alt="${spa.nombre}"
        class="spa-tile-img"
        onerror="this.style.display='none'"
      />
      <span class="spa-tile-badge">${spa.categoria}</span>
      ${selected ? '<span class="spa-tile-selected-tag">SELECCIONADO</span>' : ''}
      <div class="spa-tile-caption">
        <span class="spa-tile-title">${spa.nombre}</span>
        <div class="spa-tile-meta">
          <span>${spa.duracion}</span>
          <strong>${spa.precio}</strong>
        </div>
      </div>
    `;
    card.addEventListener('click', () => {
      spaSeleccionado = spa;
      actualizarCampoReserva();
      renderTiposSpa();
      renderGuiaCuidados();
    });
    grid.appendChild(card);
  });
}

function renderGuiaCuidados() {
  const tabsEl = document.getElementById('tabs-cuidados');
  const panelEl = document.getElementById('detalle-cuidado');
  if (!tabsEl || !panelEl) return;

  tabsEl.innerHTML = '';
  GUIA_CUIDADOS.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `care-tab-btn ${item.id === cuidadoActivoId ? 'active' : ''}`;
    btn.textContent = item.tab;
    btn.addEventListener('click', () => {
      cuidadoActivoId = item.id;
      renderGuiaCuidados();
    });
    tabsEl.appendChild(btn);
  });

  const actual = GUIA_CUIDADOS.find((g) => g.id === cuidadoActivoId);
  panelEl.innerHTML = `
    <div class="care-photo-box">
      <img
        src="${actual.imagen}"
        alt="${actual.titulo}"
        class="care-photo-img"
        onerror="this.style.display='none'"
      />
      <div class="care-photo-placeholder">
        <strong>Imagen demostrativa</strong><br />
        <span>Guardá tu foto en <code>${actual.imagen}</code></span>
      </div>
    </div>
    <div class="care-info">
      <h3>${actual.titulo}</h3>
      <p class="care-summary">${actual.resumen}</p>
      <ul class="care-list">
        ${actual.pasos.map((paso) => `<li>${paso}</li>`).join('')}
      </ul>
      <div class="care-sync-note">
        <strong>Sincronización (${spaSeleccionado.nombre} &mdash; ${spaSeleccionado.duracion}):</strong> ${actual.syncNote}
      </div>
    </div>
  `;
}

function actualizarCampoReserva() {
  const inputSpa = document.getElementById('spa-elegido');
  if (inputSpa) {
    inputSpa.value = `${spaSeleccionado.nombre} (${spaSeleccionado.duracion}) - ${spaSeleccionado.precio}`;
  }
}

function guardarReservaLocal(reserva) {
  const actuales = JSON.parse(localStorage.getItem(STORAGE_RESERVAS_KEY) || '[]');
  actuales.unshift(reserva);
  localStorage.setItem(STORAGE_RESERVAS_KEY, JSON.stringify(actuales));
}

function inicializarEventos() {
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  const form = document.getElementById('form-reserva-spa');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      slideActual = (slideActual - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
      aplicarSlideHero();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      slideActual = (slideActual + 1) % HERO_SLIDES.length;
      aplicarSlideHero();
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const adulto = document.getElementById('adulto-nombre').value.trim();
      const nino = document.getElementById('nino-nombre').value.trim();
      const toast = document.getElementById('confirmacion-box');

      const reserva = {
        id: Date.now(),
        adulto,
        nino,
        tratamiento: spaSeleccionado.nombre,
        duracion: spaSeleccionado.duracion,
        precio: spaSeleccionado.precio,
        estado: 'Sincronizada con Guardería'
      };

      guardarReservaLocal(reserva);

      try {
        await fetch(`${API_BASE}/bookings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reserva)
        });
      } catch (_) {
        // Si el backend no está iniciado, queda guardado en localStorage
      }

      if (toast) {
        toast.textContent = `Reserva confirmada: ${adulto} tiene asignado "${spaSeleccionado.nombre}" (${spaSeleccionado.duracion}, ${spaSeleccionado.precio}) y ${nino} cuenta con cupo sincronizado en la Guardería.`;
        toast.classList.remove('hidden');
      }

      form.reset();
      actualizarCampoReserva();
    });
  }
}

aplicarSlideHero();
renderTiposSpa();
renderGuiaCuidados();
actualizarCampoReserva();
inicializarEventos();