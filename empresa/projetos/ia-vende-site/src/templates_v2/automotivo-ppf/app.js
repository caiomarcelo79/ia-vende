(function () {
  'use strict';

  var WHATSAPP_NUMBER = '5585900000000';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ Drawer */
  var drawer = document.getElementById('mobile-drawer');
  var menuToggle = document.getElementById('menu-toggle');
  var lastFocused = null;

  function openDrawer() {
    if (!drawer || !menuToggle) return;
    lastFocused = document.activeElement;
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
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawer) {
    drawer.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', closeDrawer);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* ------------------------------------------------ Botão flutuante */
  var floatWa = document.querySelector('.float-wa');

  function syncFloatButton() {
    if (!floatWa) return;
    floatWa.classList.toggle('is-hidden', window.scrollY < 420);
  }

  syncFloatButton();
  window.addEventListener('scroll', syncFloatButton, { passive: true });

  /* --------------------------------------------------- Telemetria/relógio */
  var clock = document.getElementById('telemetry-clock');

  function updateClock() {
    if (!clock) return;
    try {
      var formatted = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Fortaleza',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(new Date());
      clock.textContent = formatted + ' BRT';
    } catch (error) {
      clock.textContent = '--:--';
    }
  }

  updateClock();
  if (!reduceMotion) {
    window.setInterval(updateClock, 1000);
  }

  /* ------------------------------------------------------- Comparador */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.package-tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.package-panel'));

  function activatePackage(index) {
    tabs.forEach(function (tab, i) {
      var active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
      if (panels[i]) {
        panels[i].classList.toggle('is-active', active);
        if (active) {
          panels[i].removeAttribute('hidden');
        } else {
          panels[i].setAttribute('hidden', '');
        }
      }
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      activatePackage(index);
      var serviceField = document.getElementById('vehicle-service');
      if (serviceField) {
        var label = tab.querySelector('strong');
        if (label) serviceField.value = label.textContent.trim();
        updateQuote();
      }
    });

    tab.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        activatePackage(next);
        tabs[next].focus();
      }
    });
  });

  /* --------------------------------------------------------- Timeline */
  var steps = Array.prototype.slice.call(document.querySelectorAll('.timeline-step'));
  var stepCaption = document.getElementById('step-caption');
  var stepData = {
    '1': {
      title: 'Check-in técnico',
      text: 'Fotos, medição de pintura e contrato de serviço antes de o carro entrar no box.'
    },
    '2': {
      title: 'Descontaminação',
      text: 'Lavagem técnica, remoção de ferro e clay bar para deixar a superfície pronta para receber proteção.'
    },
    '3': {
      title: 'Correção / aplicação',
      text: 'Polimento em estágios controlados e aplicação de PPF ou cerâmica com registro de lote e temperatura.'
    },
    '4': {
      title: 'Cura controlada',
      text: 'Carro permanece no box com iluminação e umidade controladas durante o tempo de cura do produto.'
    },
    '5': {
      title: 'Vistoria e entrega',
      text: 'Revisão de bordas, relatório fotográfico e orientações de manutenção entregues com o veículo.'
    }
  };

  function activateStep(step) {
    var key = step.getAttribute('data-step');
    steps.forEach(function (item) {
      var active = item === step;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (stepCaption && stepData[key]) {
      stepCaption.innerHTML =
        '<span>ETAPA 0' + key + '</span>' +
        '<strong>' + stepData[key].title + '</strong>' +
        '<p>' + stepData[key].text + '</p>';
    }
  }

  steps.forEach(function (step, index) {
    step.addEventListener('click', function () {
      activateStep(step);
    });

    step.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      var next = event.key === 'ArrowDown' ? index + 1 : index - 1;
      if (next < 0) next = steps.length - 1;
      if (next >= steps.length) next = 0;
      activateStep(steps[next]);
      steps[next].focus();
    });
  });

  /* -------------------------------------------------------- Orçamento */
  var brandField = document.getElementById('vehicle-brand');
  var modelField = document.getElementById('vehicle-model');
  var sizeField = document.getElementById('vehicle-size');
  var serviceField = document.getElementById('vehicle-service');
  var preview = document.getElementById('quote-preview');
  var estimate = document.getElementById('quote-estimate');
  var quoteLink = document.getElementById('quote-link');

  var sizeLabels = {
    hatch: 'hatch',
    sedan: 'sedan',
    suv: 'SUV',
    picape: 'picape'
  };

  var serviceBase = {
    'PPF': { min: 2400, max: 5400 },
    'Vitrificação': { min: 1400, max: 2600 },
    'Polimento Técnico': { min: 800, max: 1900 }
  };

  var sizeFactor = {
    hatch: 0.9,
    sedan: 1,
    suv: 1.18,
    picape: 1.24
  };

  function formatBRL(value) {
    return 'R$ ' + Math.round(value).toLocaleString('pt-BR');
  }

  function updateQuote() {
    if (!brandField || !sizeField || !serviceField || !preview || !estimate || !quoteLink) return;

    var brand = brandField.value;
    var model = (modelField && modelField.value.trim()) || 'modelo não informado';
    var size = sizeField.value;
    var service = serviceField.value;

    var base = serviceBase[service] || serviceBase['PPF'];
    var factor = sizeFactor[size] || 1;
    var min = base.min * factor;
    var max = base.max * factor;

    var message =
      'Olá! Quero um orçamento de ' + service + '.\n' +
      'Veículo: ' + brand + ' ' + model + ' — porte ' + sizeLabels[size] + '.\n' +
      'Vi a faixa de ' + formatBRL(min) + ' a ' + formatBRL(max) + ' no site modelo.';

    preview.textContent = message;
    estimate.textContent = formatBRL(min) + ' a ' + formatBRL(max) + '';
    quoteLink.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  [brandField, modelField, sizeField, serviceField].forEach(function (field) {
    if (!field) return;
    field.addEventListener('input', updateQuote);
    field.addEventListener('change', updateQuote);
  });

  if (document.getElementById('quote-form')) {
    document.getElementById('quote-form').addEventListener('submit', function (event) {
      event.preventDefault();
      updateQuote();
      if (quoteLink) quoteLink.click();
    });
    updateQuote();
  }

  /* --------------------------------------------------------------- FAQ */
  document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      var panel = document.getElementById(trigger.getAttribute('aria-controls'));
      trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) {
        if (expanded) {
          panel.setAttribute('hidden', '');
        } else {
          panel.removeAttribute('hidden');
        }
      }
    });
  });
})();
