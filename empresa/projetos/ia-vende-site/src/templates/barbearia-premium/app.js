'use strict';

(function () {
  var WHATSAPP_E164 = '5585900000000';
  var state = {
    servico: 'Combo Corte + Barba (EXEMPLO)',
    turno: 'Manhã (09h–12h)',
    unidade: 'Unidade Bairro Exemplo'
  };

  function updateLiveStatus() {
    var statusEl = document.getElementById('live-status');
    if (!statusEl) return;

    var now = new Date();
    var formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Fortaleza',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    var parts = formatter.formatToParts(now);
    var weekday = '';
    var hour = 0;

    parts.forEach(function (part) {
      if (part.type === 'weekday') weekday = part.value;
      if (part.type === 'hour') hour = parseInt(part.value, 10);
    });

    var isOpen = false;
    if (weekday === 'Sat') {
      isOpen = hour >= 8 && hour < 18;
    } else if (weekday !== 'Sun') {
      isOpen = hour >= 9 && hour < 20;
    }

    statusEl.textContent = isOpen ? 'Aberto agora (EXEMPLO)' : 'Fechado agora • Agende online';
    statusEl.classList.toggle('is-closed', !isOpen);
  }

  function updateWhatsAppBuilder() {
    var nameInput = document.getElementById('client-name');
    var previewEl = document.getElementById('wa-preview');
    var linkEl = document.getElementById('wa-direct-link');
    if (!previewEl || !linkEl) return;

    var name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Cliente';
    var message = 'Olá! Me chamo ' + name + '. Gostaria de agendar "' + state.servico + '" na ' + state.unidade + ' no turno da ' + state.turno + '. (Mensagem de EXEMPLO)';
    previewEl.textContent = message;
    linkEl.href = 'https://wa.me/' + WHATSAPP_E164 + '?text=' + encodeURIComponent(message);
  }

  function initDrawer() {
    var toggleBtn = document.getElementById('menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggleBtn.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });

    drawer.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  function initFilters() {
    var tabs = document.querySelectorAll('.tab-btn[data-filter]');
    var cards = document.querySelectorAll('#services-grid .service-card');
    if (!tabs.length || !cards.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var filter = tab.getAttribute('data-filter');
        tabs.forEach(function (btn) {
          var active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        cards.forEach(function (card) {
          var category = card.getAttribute('data-category');
          card.hidden = !(filter === 'todos' || category === filter);
        });
      });
    });
  }

  function initChipsAndSelection() {
    document.querySelectorAll('.chips-row[data-chip-group]').forEach(function (groupEl) {
      var group = groupEl.getAttribute('data-chip-group');
      groupEl.querySelectorAll('.chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          groupEl.querySelectorAll('.chip').forEach(function (btn) {
            btn.classList.remove('is-selected');
          });
          chip.classList.add('is-selected');
          state[group] = chip.getAttribute('data-value') || chip.textContent;
          updateWhatsAppBuilder();
        });
      });
    });

    var nameInput = document.getElementById('client-name');
    if (nameInput) {
      nameInput.addEventListener('input', updateWhatsAppBuilder);
    }

    document.querySelectorAll('[data-select-service]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-select-service');
        if (!selected) return;
        state.servico = selected;
        updateWhatsAppBuilder();
        var target = document.getElementById('agendamento');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initModal() {
    var modal = document.getElementById('quick-modal');
    var serviceSelect = document.getElementById('modal-service');
    var form = document.getElementById('modal-form');
    if (!modal) return;

    function openModal(presetService) {
      if (serviceSelect && presetService) {
        serviceSelect.value = presetService;
      }
      modal.hidden = false;
    }

    function closeModal() {
      modal.hidden = true;
    }

    document.querySelectorAll('[data-open-modal]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openModal(trigger.getAttribute('data-open-modal'));
      });
    });

    modal.querySelectorAll('[data-close-modal]').forEach(function (closer) {
      closer.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var nameEl = document.getElementById('modal-name');
        var turnoEl = document.getElementById('modal-turno');
        var name = nameEl && nameEl.value.trim() ? nameEl.value.trim() : 'Cliente';
        var service = serviceSelect ? serviceSelect.value : state.servico;
        var turno = turnoEl ? turnoEl.value : state.turno;
        var text = 'Olá! Me chamo ' + name + '. Quero agendar "' + service + '" no turno da ' + turno + '. (EXEMPLO)';
        window.open('https://wa.me/' + WHATSAPP_E164 + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
        closeModal();
      });
    }
  }

  function initFaq() {
    document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var panelId = trigger.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        var expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        panel.hidden = expanded;
        var icon = trigger.querySelector('.faq-icon');
        if (icon) icon.textContent = expanded ? '+' : '−';
      });
    });
  }

  updateLiveStatus();
  updateWhatsAppBuilder();
  initDrawer();
  initFilters();
  initChipsAndSelection();
  initModal();
  initFaq();
})();
