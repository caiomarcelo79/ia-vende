'use strict';

(function () {
  var WHATSAPP_E164 = '5585900000000';
  var state = {
    especialidade: 'Avaliação Completa 360° (EXEMPLO)',
    turno: 'Manhã (08h–12h)'
  };

  function updateLiveStatus() {
    var statusEl = document.getElementById('live-status');
    if (!statusEl) return;

    var now = new Date();
    var formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Fortaleza',
      weekday: 'short',
      hour: '2-digit',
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
      isOpen = hour >= 8 && hour < 13;
    } else if (weekday !== 'Sun') {
      isOpen = hour >= 8 && hour < 19;
    }

    statusEl.textContent = isOpen ? 'Atendendo agora (EXEMPLO)' : 'Fora do expediente • Solicite retorno';
    statusEl.classList.toggle('is-closed', !isOpen);
  }

  function updateWhatsAppBuilder() {
    var nameInput = document.getElementById('client-name');
    var previewEl = document.getElementById('wa-preview');
    var linkEl = document.getElementById('wa-direct-link');
    if (!previewEl || !linkEl) return;

    var name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Cliente';
    var message = 'Olá! Me chamo ' + name + '. Tenho interesse em "' + state.especialidade + '" e prefiro contato no turno da ' + state.turno + '. (Mensagem de EXEMPLO)';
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
    var cards = document.querySelectorAll('#specialties-grid .spec-card');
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

    document.querySelectorAll('[data-select-spec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-select-spec');
        if (!selected) return;
        state.especialidade = selected;
        updateWhatsAppBuilder();
        var target = document.getElementById('agendamento');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initModal() {
    var modal = document.getElementById('quick-modal');
    var specSelect = document.getElementById('modal-spec');
    var form = document.getElementById('modal-form');
    if (!modal) return;

    function openModal(presetSpec) {
      if (specSelect && presetSpec) {
        specSelect.value = presetSpec;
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
        var spec = specSelect ? specSelect.value : state.especialidade;
        var turno = turnoEl ? turnoEl.value : state.turno;
        var text = 'Olá! Me chamo ' + name + '. Gostaria de solicitar avaliação para "' + spec + '" no turno da ' + turno + '. (EXEMPLO)';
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
