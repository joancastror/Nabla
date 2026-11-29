document.addEventListener('DOMContentLoaded', () => {
  // Menú móvil
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Filtrado de servicios
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      serviceCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Calculadora de alcance
  const calcService = document.getElementById('calcService');
  const calcArea = document.getElementById('calcArea');
  const calcSector = document.getElementById('calcSector');
  const areaValue = document.getElementById('areaValue');
  const calcCost = document.getElementById('calcCost');
  const calcTime = document.getElementById('calcTime');
  const calcDeliverables = document.getElementById('calcDeliverables');

  const serviceRates = {
    diseno: { base: 85, minDays: 10, items: ['Memoria de cálculo y cuadros de carga', 'Planos unifilares y distribución en AutoCAD/Revit', 'Especificaciones técnicas bajo normativa NEC/CODIA'] },
    solar: { base: 140, minDays: 14, items: ['Dimensionamiento fotovoltaico y banco de respaldo', 'Simulación de generación y retorno financiero', 'Diagrama unifilar de interconexión'] },
    subestaciones: { base: 180, minDays: 18, items: ['Estudio de cortocircuito y coordinación en ETAP', 'Diseño de subestación y malla de puesta a tierra', 'Plan de seguridad eléctrica y Arc Flash'] },
    eficiencia: { base: 70, minDays: 7, items: ['Levantamiento de calidad de energía y armónicos', 'Evaluación de iluminación DIALux y motores IE4/IE5', 'Informe de ahorro energético y ROI'] }
  };

  const sectorMultipliers = {
    industrial: 1.25,
    comercial: 1.0,
    hotelero: 1.15
  };

  function updateCalculator() {
    if (!calcArea || !calcService || !calcSector) return;
    const area = Number(calcArea.value);
    const service = serviceRates[calcService.value];
    const mult = sectorMultipliers[calcSector.value];

    areaValue.textContent = area.toLocaleString('en-US');
    const low = Math.round((area * service.base * mult) / 1000) * 1000;
    const high = Math.round((low * 1.3) / 1000) * 1000;

    calcCost.textContent = `RD$ ${low.toLocaleString('en-US')} – ${high.toLocaleString('en-US')}`;
    const weeksMin = Math.max(1, Math.round(service.minDays / 7));
    const weeksMax = weeksMin + Math.max(1, Math.floor(area / 4000));
    calcTime.textContent = `Tiempo estimado: ${weeksMin} – ${weeksMax} semanas`;

    calcDeliverables.innerHTML = service.items.map((item) => `<li>${item}</li>`).join('');
  }

  [calcService, calcArea, calcSector].forEach((el) => {
    if (el) el.addEventListener('input', updateCalculator);
  });
  updateCalculator();

  // Formulario de contacto
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      formFeedback.textContent = `¡Gracias, ${name}! Tu solicitud ha sido registrada. Nuestro equipo de ingeniería se pondrá en contacto contigo pronto.`;
      contactForm.reset();
    });
  }
});
