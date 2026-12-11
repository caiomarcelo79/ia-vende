(function () {
  'use strict';

  var WHATSAPP_NUMBER = '5585900000000';

  var projects = [
    {
      title: 'Casa Luz Sul',
      category: 'Interiores',
      year: '2026',
      img: 'assets/images/hero-portfolio.jpg',
      width: 1376,
      height: 768,
      alt: 'Sala de estar ampla com sofá claro e janela generosa',
      desc: 'Reforma de 180 m² com pátio central, paleta mineral e marcenaria sob medida. Direção de interiores e visual.'
    },
    {
      title: 'Café Travertino',
      category: 'Curadoria',
      year: '2026',
      img: 'assets/images/lookbook-cafe.jpg',
      width: 1200,
      height: 896,
      alt: 'Café com balcão de pedra e luz indireta',
      desc: 'Cafeteria de 64 m² com balcão monolítico, iluminação cênica e identidade material aplicada ao espaço.'
    },
    {
      title: 'Galeria Vitrine',
      category: 'Autoral',
      year: '2025',
      img: 'assets/images/lookbook-vitrine.jpg',
      width: 1376,
      height: 768,
      alt: 'Vitrine com painéis claros e recorte de luz',
      desc: 'Instalação efêmera para lançamento de coleção, com painéis modulares e recortes de luz natural.'
    },
    {
      title: 'Varanda Mineral',
      category: 'Interiores',
      year: '2025',
      img: 'assets/images/lookbook-varanda.jpg',
      width: 1200,
      height: 896,
      alt: 'Varanda integrada com textura mineral e luz suave',
      desc: 'Apartamento de 92 m² com varanda integrada, canto de leitura e texturas minerais em tons quentes.'
    },
    {
      title: 'Ateliê Carvalho',
      category: 'Curadoria',
      year: '2025',
      img: 'assets/images/lookbook-atelie.jpg',
      width: 1376,
      height: 768,
      alt: 'Ateliê com mesas de trabalho e circulação ampla',
      desc: 'Ateliê coletivo com estações de trabalho flexíveis, acústica tratada e luz difusa em toda a planta.'
    },
    {
      title: 'Ensaio Matéria',
      category: 'Autoral',
      year: '2024',
      img: 'assets/images/lookbook-destaque.jpg',
      width: 1200,
      height: 896,
      alt: 'Cenário editorial com fundo terroso e objeto de destaque',
      desc: 'Cenário editorial em tons terrosos para ensaio de produto, com composição de volumes e sombras.'
    }
  ];

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ Drawer */
  var drawer = document.getElementById('mobile-drawer');
  var menuToggle = document.getElementById('menu-toggle');
  var lastFocusedElement = null;

  function openDrawer() {
    if (!drawer || !menuToggle) return;
    lastFocusedElement = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Fechar menu');
    document.body.classList.add('no-scroll');
    var first = drawer.querySelector('a, button');
    if (first) first.focus();
  }

  function closeDrawer() {
    if (!drawer || !menuToggle) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement && lastFocusedElement.focus) lastFocusedElement.focus();
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
  }

  if (drawer) {
    drawer.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', closeDrawer);
    });
  }

  /* ------------------------------------------------ Botão flutuante */
  var floatWa = document.querySelector('.float-wa');

  function syncFloatButton() {
    if (!floatWa) return;
    floatWa.classList.toggle('is-hidden', window.scrollY < 420);
  }

  syncFloatButton();
  window.addEventListener('scroll', syncFloatButton, { passive: true });

  /* ----------------------------------------------------------- Galeria */
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var items = Array.prototype.slice.call(document.querySelectorAll('.mosaic-item'));
  var countLabel = document.getElementById('gallery-count');
  var activeFilter = 'todos';

  function visibleItems() {
    return items.filter(function (item) {
      return !item.classList.contains('is-hidden');
    });
  }

  function updateCount() {
    var total = visibleItems().length;
    if (countLabel) {
      countLabel.textContent = total === 1 ? '1 projeto' : total + ' projetos';
    }
  }

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      activeFilter = filter.getAttribute('data-filter');
      filters.forEach(function (other) {
        var active = other === filter;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      items.forEach(function (item) {
        var match = activeFilter === 'todos' || item.getAttribute('data-category') === activeFilter;
        item.classList.toggle('is-hidden', !match);
      });
      updateCount();
    });
  });

  updateCount();

  /* ---------------------------------------------------------- Lightbox */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxTitle = document.getElementById('lightbox-title');
  var lightboxCat = document.getElementById('lightbox-cat');
  var lightboxDesc = document.getElementById('lightbox-desc');
  var lightboxIndex = document.getElementById('lightbox-index');
  var prevBtn = document.getElementById('lightbox-prev');
  var nextBtn = document.getElementById('lightbox-next');
  var lastLightboxTrigger = null;
  var currentProject = 0;

  function currentVisibleIds() {
    return visibleItems().map(function (item) {
      return parseInt(item.getAttribute('data-project'), 10);
    });
  }

  function getFocusable() {
    if (!lightbox) return [];
    return Array.prototype.slice.call(
      lightbox.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return !el.hasAttribute('disabled') && el.offsetParent !== null;
    });
  }

  function renderProject(index) {
    var project = projects[index];
    if (!project || !lightbox) return;
    currentProject = index;
    lightboxImg.src = project.img;
    lightboxImg.width = project.width;
    lightboxImg.height = project.height;
    lightboxImg.alt = project.alt;
    lightboxCat.textContent = project.category;
    lightboxTitle.textContent = project.title + ' — ' + project.year;
    lightboxDesc.textContent = project.desc;

    var ids = currentVisibleIds();
    var position = ids.indexOf(index);
    if (position < 0) position = 0;
    lightboxIndex.textContent = ('0' + (position + 1)).slice(-2) + ' / ' + ('0' + ids.length).slice(-2);
  }

  function openLightbox(index, trigger) {
    if (!lightbox) return;
    lastLightboxTrigger = trigger || null;
    renderProject(index);
    lightbox.removeAttribute('hidden');
    document.body.classList.add('no-scroll');
    var focusable = getFocusable();
    var target = document.getElementById('lightbox-prev');
    if (target) target.focus();
    else if (focusable.length) focusable[0].focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.setAttribute('hidden', '');
    document.body.classList.remove('no-scroll');
    if (lastLightboxTrigger && lastLightboxTrigger.focus) lastLightboxTrigger.focus();
  }

  function stepLightbox(direction) {
    var ids = currentVisibleIds();
    if (!ids.length) return;
    var position = ids.indexOf(currentProject);
    if (position < 0) position = 0;
    var next = (position + direction + ids.length) % ids.length;
    renderProject(ids[next]);
  }

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      var index = parseInt(item.getAttribute('data-project'), 10);
      openLightbox(index, item);
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', function () { stepLightbox(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { stepLightbox(1); });

  if (lightbox) {
    lightbox.querySelectorAll('[data-lightbox-close]').forEach(function (el) {
      el.addEventListener('click', closeLightbox);
    });

    lightbox.addEventListener('keydown', function (event) {
      if (event.key === 'Tab') {
        var focusable = getFocusable();
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (drawer && drawer.classList.contains('is-open') && event.key === 'Escape') {
      closeDrawer();
      return;
    }

    if (!lightbox || lightbox.hasAttribute('hidden')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepLightbox(1);
    }
  });

  /* ------------------------------------------------------------ Consulta */
  var typeField = document.getElementById('project-type');
  var briefField = document.getElementById('project-brief');
  var preview = document.getElementById('consult-preview');
  var consultLink = document.getElementById('consult-link');

  function updateConsult() {
    if (!typeField || !preview || !consultLink) return;
    var type = typeField.value;
    var brief = (briefField && briefField.value.trim()) || 'ainda estou definindo o escopo';
    var message =
      'Olá! Gostaria de conversar sobre um projeto de ' + type.toLowerCase() + '.\n' +
      'Contexto: ' + brief + '\n' +
      'Encontrei o estúdio pelo site.';

    preview.textContent = message;
    consultLink.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  if (typeField) typeField.addEventListener('change', updateConsult);
  if (briefField) briefField.addEventListener('input', updateConsult);

  if (document.getElementById('consult-form')) {
    document.getElementById('consult-form').addEventListener('submit', function (event) {
      event.preventDefault();
      updateConsult();
      if (consultLink) consultLink.click();
    });
    updateConsult();
  }

  /* --------------------------------------------------------------- FAQ */
  document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      var panel = document.getElementById(trigger.getAttribute('aria-controls'));
      trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) {
        if (expanded) panel.setAttribute('hidden', '');
        else panel.removeAttribute('hidden');
      }
    });
  });

  /* -------------------------------------------------- Reordenação suave */
  if (!reduceMotion) {
    var style = document.createElement('style');
    style.textContent = '.mosaic-item:not(.is-hidden){animation:mosaic-in .4s var(--ease-editorial)}@keyframes mosaic-in{from{opacity:.4}to{opacity:1}}';
    document.head.appendChild(style);
  }
})();
