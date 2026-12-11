'use strict';

(function () {
  var WHATSAPP_E164 = '5585981440288';

  var state = {
    item: 'Pastel salgado',
    modo: 'Comer no local'
  };

  var HOURS = {
    mon: null,
    tue: [16 * 60 + 30, 22 * 60],
    thu: [16 * 60 + 30, 22 * 60],
    fri: [16 * 60, 23 * 60],
    sun: [16 * 60, 23 * 60]
  };
  HOURS.wed = HOURS.tue;
  HOURS.sat = HOURS.fri;

  function initHeaderScroll() {
    var header = document.getElementById('site-header');
    if (!header) return;

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY >= 40);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function getFortalezaTime() {
    var now = new Date();
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Fortaleza',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);

      var weekday = '';
      var hour = 0;
      var minute = 0;

      parts.forEach(function (part) {
        if (part.type === 'weekday') weekday = part.value.toLowerCase().slice(0, 3);
        if (part.type === 'hour') hour = parseInt(part.value, 10) % 24;
        if (part.type === 'minute') minute = parseInt(part.value, 10);
      });

      return { weekday: weekday, minutes: hour * 60 + minute };
    } catch (error) {
      return {
        weekday: ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][now.getDay()],
        minutes: now.getHours() * 60 + now.getMinutes()
      };
    }
  }

  function isOpenNow() {
    var local = getFortalezaTime();
    var range = HOURS[local.weekday];
    if (!range) return false;
    return local.minutes >= range[0] && local.minutes < range[1];
  }

  function updateLiveStatus() {
    var statusEl = document.getElementById('live-status');
    var footerEl = document.getElementById('footer-status');
    var open = isOpenNow();
    var label = open ? 'Aberto agora' : 'Fechado agora';

    if (statusEl) {
      statusEl.textContent = label;
      statusEl.classList.toggle('is-closed', !open);
      var pillDot = document.createElement('span');
      pillDot.className = 'dot';
      pillDot.setAttribute('aria-hidden', 'true');
      statusEl.insertBefore(pillDot, statusEl.firstChild);
    }

    if (footerEl) {
      footerEl.classList.toggle('is-closed', !open);
      footerEl.textContent = '';
      var footerDot = document.createElement('span');
      footerDot.className = 'dot';
      footerDot.setAttribute('aria-hidden', 'true');
      footerEl.appendChild(footerDot);
      footerEl.appendChild(document.createTextNode(label));
    }
  }

  function buildMessage() {
    var nameEl = document.getElementById('client-name');
    var noteEl = document.getElementById('order-note');
    var name = nameEl && nameEl.value.trim() ? nameEl.value.trim() : 'Cliente';
    var note = noteEl && noteEl.value.trim() ? ' Obs.: ' + noteEl.value.trim() + '.' : '';
    var reserving = state.item === 'Reserva de mesa' || state.modo === 'Reserva de mesa';

    if (reserving) {
      return 'Olá! Me chamo ' + name + '. Gostaria de reservar uma mesa no Espaço Sampastel.' + note;
    }

    return 'Olá! Me chamo ' + name + '. Gostaria de pedir: ' + state.item +
      '. Preferência: ' + state.modo + '.' + note;
  }

  function updateWhatsAppBuilder() {
    var previewEl = document.getElementById('wa-preview');
    var linkEl = document.getElementById('wa-direct-link');
    if (!previewEl || !linkEl) return;

    var message = buildMessage();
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
      toggleBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.classList.toggle('is-locked', open);

      if (open) {
        var firstLink = drawer.querySelector('.drawer-panel a');
        if (firstLink) firstLink.focus({ preventScroll: true });
      } else {
        toggleBtn.focus({ preventScroll: true });
      }
    }

    toggleBtn.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });

    drawer.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  function getItemChips() {
    return Array.prototype.slice.call(
      document.querySelectorAll('.chips-row[data-chip-group="item"] .chip')
    );
  }

  function setSelectionNote(text) {
    var note = document.getElementById('selection-note');
    if (!note) return;

    if (!text) {
      note.textContent = '';
      note.hidden = true;
      return;
    }

    note.textContent = text;
    note.hidden = false;
  }

  function setChipPressed(chip, active) {
    chip.classList.toggle('is-selected', active);
    chip.setAttribute('aria-pressed', active ? 'true' : 'false');
  }

  function selectItemChip(value, flash) {
    var matched = false;

    getItemChips().forEach(function (chip) {
      var active = chip.getAttribute('data-value') === value;
      setChipPressed(chip, active);
      if (!active) return;

      matched = true;
      if (flash) {
        chip.classList.remove('is-flash');
        void chip.offsetWidth;
        chip.classList.add('is-flash');
        window.setTimeout(function () { chip.classList.remove('is-flash'); }, 1100);
      }
    });

    return matched;
  }

  function initChipsAndSelection() {
    document.querySelectorAll('.chips-row[data-chip-group]').forEach(function (groupEl) {
      var group = groupEl.getAttribute('data-chip-group');

      groupEl.querySelectorAll('.chip').forEach(function (chip) {
        chip.setAttribute('aria-pressed', chip.classList.contains('is-selected') ? 'true' : 'false');

        chip.addEventListener('click', function () {
          groupEl.querySelectorAll('.chip').forEach(function (btn) { setChipPressed(btn, false); });
          setChipPressed(chip, true);
          state[group] = chip.getAttribute('data-value') || chip.textContent;

          if (group === 'item') {
            setSelectionNote('Selecionado: ' + state.item);
          }

          updateWhatsAppBuilder();
        });
      });
    });

    var nameInput = document.getElementById('client-name');
    var noteInput = document.getElementById('order-note');
    if (nameInput) nameInput.addEventListener('input', updateWhatsAppBuilder);
    if (noteInput) noteInput.addEventListener('input', updateWhatsAppBuilder);

    document.querySelectorAll('[data-select-item]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-select-item');
        if (!selected) return;

        state.item = selected;

        var chipValue = btn.getAttribute('data-chip') || selected;
        var chipMatched = selectItemChip(chipValue, true);

        setSelectionNote(
          chipMatched
            ? 'Selecionado no cardápio: ' + selected
            : 'Selecionado: ' + selected
        );

        updateWhatsAppBuilder();
        var target = document.getElementById('pedido');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initFaq() {
    document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var panel = document.getElementById(trigger.getAttribute('aria-controls'));
        if (!panel) return;
        var expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        panel.hidden = expanded;
      });
    });
  }

  initHeaderScroll();
  updateLiveStatus();
  updateWhatsAppBuilder();
  initDrawer();
  initChipsAndSelection();
  initFaq();
})();
