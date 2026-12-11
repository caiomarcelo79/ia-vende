(function () {
  'use strict';

  var WHATSAPP_NUMBER = '5585900000000';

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
    if (lastFocused && lastFocused.focus) lastFocused.focus();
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

  /* ------------------------------------------------------ Abas universos */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.universe-tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.universe-panel'));

  function activateTab(index, focusTab) {
    tabs.forEach(function (tab, i) {
      var active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
      if (panels[i]) {
        panels[i].classList.toggle('is-active', active);
        if (active) panels[i].removeAttribute('hidden');
        else panels[i].setAttribute('hidden', '');
      }
    });
    if (focusTab && tabs[index]) tabs[index].focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      activateTab(index, false);
    });

    tab.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        activateTab(next, true);
      }
    });
  });

  /* -------------------------------------------------- Seletor em cascata */
  var serviceField = document.getElementById('pet-service');
  var preview = document.getElementById('pet-preview');
  var link = document.getElementById('pet-link');

  var sizeLabels = {
    pequeno: 'pequeno (até 8 kg)',
    medio: 'médio (8 a 18 kg)',
    grande: 'grande (18 a 35 kg)',
    gigante: 'gigante (acima de 35 kg)'
  };

  var bathPrice = {
    pequeno: 'R$ 70 a 90',
    medio: 'R$ 90 a 120',
    grande: 'R$ 130 a 170',
    gigante: 'R$ 170 a 220'
  };

  var daycarePrice = {
    'Daycare — meio período': 'R$ 420/mês',
    'Daycare — dia completo': 'R$ 690/mês',
    'Daycare — semana cheia': 'R$ 840/mês'
  };

  function getSize() {
    var checked = document.querySelector('input[name="pet-size"]:checked');
    return checked ? checked.value : 'pequeno';
  }

  function estimateFor(size, service) {
    if (service === 'Banho e tosa') return bathPrice[size] || 'sob avaliação';
    if (service === 'Consulta veterinária') return 'R$ 180';
    if (daycarePrice[service]) return daycarePrice[service] + '';
    return 'sob avaliação';
  }

  function updatePreview() {
    if (!serviceField || !preview || !link) return;
    var size = getSize();
    var service = serviceField.value;

    var message =
      'Olá! Quero agendar ' + service + ' para o meu pet.\n' +
      'Porte: ' + sizeLabels[size] + '.\n' +
      'Previsão no site modelo: ' + estimateFor(size, service).replace('', '') + '.\n' +
      'Pode me passar os horários disponíveis?';

    preview.textContent = message;
    link.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  document.querySelectorAll('input[name="pet-size"]').forEach(function (radio) {
    radio.addEventListener('change', updatePreview);
  });

  if (serviceField) {
    serviceField.addEventListener('change', updatePreview);
    updatePreview();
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
})();
