/* ═══════════════════════════════════════════════════════════════
   LA CABAÑA DEL TATA – JARDÍN DE EVENTOS
   Scripts principales
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ─────────── CONFIGURACIÓN ───────────
  // Reemplaza con tu número de WhatsApp real (con código de país, sin +)
  const WHATSAPP_NUMBER = '5215512345678';

  // Fechas reservadas (formato: "YYYY-MM-DD")
  // Actualiza este array cada vez que una fecha se reserve
  const BOOKED_DATES = [
    '2026-04-18', '2026-04-25',
    '2026-05-02', '2026-05-09', '2026-05-16', '2026-05-23',
    '2026-06-06', '2026-06-20', '2026-06-27',
    '2026-07-04', '2026-07-11', '2026-07-25',
    '2026-08-01', '2026-08-15', '2026-08-29',
    '2026-09-05', '2026-09-19',
    '2026-10-03', '2026-10-17', '2026-10-31',
    '2026-11-07', '2026-11-21',
    '2026-12-05', '2026-12-19', '2026-12-24', '2026-12-31'
  ];

  // Fechas con pocos lugares (sábados casi llenos)
  const FEW_LEFT_DATES = [
    '2026-05-30', '2026-06-13', '2026-07-18',
    '2026-08-22', '2026-09-12', '2026-10-10'
  ];

  // ═══════════════════ NAVBAR ═══════════════════
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  function handleScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Cerrar menú al hacer clic en un link
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // ═══════════════════ GALERÍA: FILTROS ═══════════════════
  const galleryFilters = document.querySelectorAll('.gallery-filter');
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      galleryFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ═══════════════════ CALENDARIO ═══════════════════
  const calGrid = document.getElementById('calGrid');
  const calMonth = document.getElementById('calMonth');
  const calPrev = document.getElementById('calPrev');
  const calNext = document.getElementById('calNext');

  const MONTHS_ES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  const DAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  let currentDate = new Date();
  let viewYear = currentDate.getFullYear();
  let viewMonth = currentDate.getMonth();

  function renderCalendar() {
    calGrid.innerHTML = '';

    calMonth.textContent = `${MONTHS_ES[viewMonth]} ${viewYear}`;

    // Headers
    DAYS_ES.forEach(day => {
      const el = document.createElement('div');
      el.className = 'cal-header';
      el.textContent = day;
      calGrid.appendChild(el);
    });

    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
      const el = document.createElement('div');
      el.className = 'cal-day empty';
      calGrid.appendChild(el);
    }

    // Day cells
    for (let d = 1; d <= daysInMonth; d++) {
      const el = document.createElement('div');
      el.className = 'cal-day';
      el.textContent = d;

      const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dateObj = new Date(viewYear, viewMonth, d);

      if (dateObj < today) {
        el.classList.add('past');
      } else if (BOOKED_DATES.includes(dateStr)) {
        el.classList.add('booked');
        el.title = 'Fecha reservada';
      } else if (FEW_LEFT_DATES.includes(dateStr)) {
        el.classList.add('few');
        el.title = 'Últimos lugares disponibles';
        el.addEventListener('click', () => openDateModal(dateStr));
      } else if (dateObj >= today) {
        el.classList.add('available');
        el.addEventListener('click', () => openDateModal(dateStr));
      }

      // Mark today
      if (dateObj.getTime() === today.getTime()) {
        el.classList.add('today');
      }

      calGrid.appendChild(el);
    }
  }

  calPrev.addEventListener('click', () => {
    viewMonth--;
    if (viewMonth < 0) { viewMonth = 11; viewYear--; }
    renderCalendar();
  });

  calNext.addEventListener('click', () => {
    viewMonth++;
    if (viewMonth > 11) { viewMonth = 0; viewYear++; }
    renderCalendar();
  });

  renderCalendar();

  // ═══════════════════ MODAL FECHA ═══════════════════
  const dateModal = document.getElementById('dateModal');
  const modalClose = document.getElementById('modalClose');
  const modalDate = document.getElementById('modalDate');
  const modalReserve = document.getElementById('modalReserve');
  const modalWhatsApp = document.getElementById('modalWhatsApp');

  function formatDateEs(dateStr) {
    const parts = dateStr.split('-');
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('es-MX', options);
  }

  function openDateModal(dateStr) {
    modalDate.textContent = formatDateEs(dateStr);
    const msg = encodeURIComponent(`¡Hola! Me interesa reservar para el ${formatDateEs(dateStr)}. ¿Está disponible?`);
    modalWhatsApp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;

    // Set date in booking form
    const bookDate = document.getElementById('bookDate');
    if (bookDate) bookDate.value = dateStr;

    modalReserve.addEventListener('click', () => {
      dateModal.classList.remove('active');
    });

    dateModal.classList.add('active');
  }

  modalClose.addEventListener('click', () => dateModal.classList.remove('active'));
  dateModal.addEventListener('click', (e) => {
    if (e.target === dateModal) dateModal.classList.remove('active');
  });

  // ═══════════════════ FAQ ACCORDION ═══════════════════
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');

      // Close all items in the same category
      item.closest('.faq-category').querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
      });

      // Toggle clicked one
      if (!wasOpen) {
        item.classList.add('open');
      }
    });
  });

  // ═══════════════════ BOOKING FORM ═══════════════════
  const bookingForm = document.getElementById('bookingForm');
  const formToast = document.getElementById('formToast');

  if (bookingForm) {
    // Set minimum date to today
    const bookDate = document.getElementById('bookDate');
    if (bookDate) {
      const today = new Date();
      const minDate = today.toISOString().split('T')[0];
      bookDate.setAttribute('min', minDate);
    }

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      let valid = true;
      bookingForm.querySelectorAll('[required]').forEach(field => {
        if (field.type === 'checkbox') {
          if (!field.checked) {
            valid = false;
            field.closest('.form-group')?.classList.add('error');
          }
        } else if (!field.value.trim()) {
          valid = false;
          field.classList.add('error');
        } else {
          field.classList.remove('error');
        }
      });

      if (!valid) return;

      // Gather form data
      const formData = new FormData(bookingForm);
      const data = Object.fromEntries(formData.entries());

      // Track conversion (if analytics available)
      if (typeof fbq === 'function') {
        fbq('track', 'Lead', {
          content_name: 'Booking Form',
          content_category: data.evento,
          value: data.paquete
        });
      }
      if (typeof gtag === 'function') {
        gtag('event', 'generate_lead', {
          event_category: 'booking',
          event_label: data.evento
        });
      }

      // Show success toast
      formToast.classList.add('show');
      setTimeout(() => formToast.classList.remove('show'), 5000);

      // Reset form
      bookingForm.reset();

      // In production, send data to your backend/API
      console.log('Booking data:', data);
    });

    // Remove error class on input
    bookingForm.querySelectorAll('input, select').forEach(field => {
      field.addEventListener('input', () => field.classList.remove('error'));
    });
  }

  // ═══════════════════ WHATSAPP BOOKING BUTTON ═══════════════════
  const whatsappBooking = document.getElementById('whatsappBooking');
  if (whatsappBooking) {
    whatsappBooking.addEventListener('click', (e) => {
      e.preventDefault();

      const name = document.getElementById('bookName')?.value || '';
      const date = document.getElementById('bookDate')?.value || '';
      const guests = document.getElementById('bookGuests')?.value || '';
      const event = document.getElementById('bookEvent')?.value || '';
      const pkg = document.getElementById('bookPackage')?.value || '';

      let msg = '¡Hola! Me interesa reservar un evento.';
      if (name) msg += `\n👤 Nombre: ${name}`;
      if (date) msg += `\n📅 Fecha: ${formatDateEs(date)}`;
      if (guests) msg += `\n👥 Invitados: ${guests}`;
      if (event) msg += `\n🎉 Evento: ${event}`;
      if (pkg) msg += `\n📦 Paquete: ${pkg}`;
      msg += '\n\n¿Podrían enviarme una cotización?';

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }

  // ═══════════════════ LEAD MAGNET FORM ═══════════════════
  const leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(leadForm);
      const data = Object.fromEntries(formData.entries());

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!data.nombre || !emailRegex.test(data.email)) {
        return;
      }

      // Track conversion
      if (typeof fbq === 'function') {
        fbq('track', 'Lead', { content_name: 'Event Guide Download' });
      }

      // Show confirmation
      formToast.querySelector('strong').textContent = '¡Guía enviada!';
      formToast.querySelector('p').textContent = 'Revisa tu correo electrónico en unos minutos.';
      formToast.classList.add('show');
      setTimeout(() => formToast.classList.remove('show'), 5000);

      leadForm.reset();

      // In production: send data to email service / CRM
      console.log('Lead data:', data);
    });
  }

  // ═══════════════════ SMOOTH SCROLL FOR ANCHORS ═══════════════════
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ═══════════════════ INTERSECTION OBSERVER (ANIMATIONS) ═══════════════════
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.space-card, .package-card, .review-card, .gallery-item, .faq-category, .sidebar-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    observer.observe(el);
  });

  // ═══════════════════ WHATSAPP FLOAT AUTO TOOLTIP ═══════════════════
  const waFloat = document.getElementById('whatsappFloat');
  if (waFloat) {
    // Show tooltip after 5 seconds
    setTimeout(() => {
      const tooltip = waFloat.querySelector('.whatsapp-tooltip');
      if (tooltip) {
        tooltip.style.opacity = '1';
        setTimeout(() => { tooltip.style.opacity = '0'; }, 4000);
      }
    }, 5000);
  }

  // ═══════════════════ ESCAPE KEY CLOSE MODAL ═══════════════════
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dateModal.classList.remove('active');
    }
  });
});
