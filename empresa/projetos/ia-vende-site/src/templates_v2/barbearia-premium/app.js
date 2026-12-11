'use strict';

(function () {
  var WHATSAPP_E164 = '5585900000000';
  var state = {
    servico: 'Combo Corte + Barba',
    turno: 'Manhã (09h–12h)',
    unidade: 'Unidade matriz'
  };

  function waLink(text) {
    return 'https://wa.me/' + WHATSAPP_E164 + '?text=' + encodeURIComponent(text);
  }

  function initScrollProgress() {
    var bar = document.getElementById('scroll-progress');
    if (!bar) return;
    var ticking = false;

    function paint() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + '%';
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(paint);
    }, { passive: true });
    paint();
  }

  function getFortalezaNow() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Fortaleza',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());
    var out = { weekday: '', hour: 0, minute: 0 };
    parts.forEach(function (part) {
      if (part.type === 'weekday') out.weekday = part.value;
      if (part.type === 'hour') out.hour = parseInt(part.value, 10);
      if (part.type === 'minute') out.minute = parseInt(part.value, 10);
    });
    return out;
  }

  function isOpenAt(now) {
    var minutes = now.hour * 60 + now.minute;
    if (now.weekday === 'Sun') return false;
    if (now.weekday === 'Sat') return minutes >= 8 * 60 && minutes < 18 * 60;
    return minutes >= 9 * 60 && minutes < 20 * 60;
  }

  function updateLiveStatus() {
    var now = getFortalezaNow();
    var isOpen = isOpenAt(now);
    var labelText = isOpen ? 'Aberto agora' : 'Fechado agora • agende online';
    var clock = ('0' + now.hour).slice(-2) + 'h' + ('0' + now.minute).slice(-2);

    ['live-status', 'unit-live-status'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.classList.toggle('is-closed', !isOpen);
      var lbl = el.querySelector('.live-label');
      if (lbl) lbl.textContent = labelText;
      el.title = 'Horário de Fortaleza: ' + clock;
    });
  }

  function updateWhatsAppBuilder() {
    var nameInput = document.getElementById('client-name');
    var previewEl = document.getElementById('wa-preview');
    var linkEl = document.getElementById('wa-direct-link');
    if (!previewEl || !linkEl) return;

    var name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Cliente';
    var msg = 'Olá! Me chamo ' + name + '. Quero agendar "' + state.servico + '" na ' + state.unidade + ' no turno da ' + state.turno + '.';
    previewEl.textContent = msg;
    linkEl.href = waLink(msg);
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
        var closer = drawer.querySelector('.drawer-close');
        if (closer) closer.focus({ preventScroll: true });
      }
    }

    toggleBtn.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });

    drawer.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggleBtn.focus({ preventScroll: true });
      }
    });
  }

  function initLedgerFilter() {
    var tabs = document.querySelectorAll('.tab-btn[data-filter]');
    var rows = document.querySelectorAll('#services-ledger .ledger-row');
    var statusEl = document.getElementById('filter-status');
    if (!tabs.length || !rows.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var filter = tab.getAttribute('data-filter');
        var visible = 0;

        tabs.forEach(function (btn) {
          var active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        rows.forEach(function (row) {
          var show = filter === 'todos' || row.getAttribute('data-category') === filter;
          row.hidden = !show;
          if (show) visible += 1;
        });

        if (statusEl) {
          statusEl.textContent = 'EXIBINDO 0' + visible + ' DE 0' + rows.length + ' SERVIÇOS';
        }
      });
    });
  }

  function syncChips(servico) {
    var group = document.querySelector('.chips-row[data-chip-group="servico"]');
    if (!group) return;
    group.querySelectorAll('.chip').forEach(function (chip) {
      chip.classList.toggle('is-selected', chip.getAttribute('data-value') === servico);
    });
  }

  function initChipsAndSelection() {
    document.querySelectorAll('.chips-row[data-chip-group]').forEach(function (groupEl) {
      var group = groupEl.getAttribute('data-chip-group');
      groupEl.querySelectorAll('.chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          groupEl.querySelectorAll('.chip').forEach(function (btn) { btn.classList.remove('is-selected'); });
          chip.classList.add('is-selected');
          state[group] = chip.getAttribute('data-value') || chip.textContent.trim();
          updateWhatsAppBuilder();
        });
      });
    });

    var nameInput = document.getElementById('client-name');
    if (nameInput) nameInput.addEventListener('input', updateWhatsAppBuilder);

    document.querySelectorAll('[data-select-service]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-select-service');
        if (!selected) return;
        state.servico = selected;
        syncChips(selected);
        updateWhatsAppBuilder();
        var target = document.getElementById('agendamento');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function initModal() {
    var modal = document.getElementById('quick-modal');
    var serviceSelect = document.getElementById('modal-service');
    var form = document.getElementById('modal-form');
    var closeBtn = document.getElementById('modal-close');
    if (!modal) return;

    var lastFocus = null;

    function openModal(preset) {
      if (serviceSelect && preset) {
        var has = Array.prototype.some.call(serviceSelect.options, function (o) { return o.value === preset; });
        if (has) serviceSelect.value = preset;
      }
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.classList.add('is-locked');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function closeModal() {
      modal.hidden = true;
      document.body.classList.remove('is-locked');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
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
      if (modal.hidden) return;
      if (event.key === 'Escape') closeModal();
      if (event.key === 'Tab') {
        var focusables = modal.querySelectorAll('button, input, select, a[href]');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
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
        var text = 'Olá! Me chamo ' + name + '. Quero agendar "' + service + '" no turno da ' + turno + '.';
        window.open(waLink(text), '_blank', 'noopener,noreferrer');
        closeModal();
      });
    }
  }

  function initFaq() {
    var triggers = document.querySelectorAll('.faq-trigger');
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var wasExpanded = trigger.getAttribute('aria-expanded') === 'true';
        triggers.forEach(function (other) {
          other.setAttribute('aria-expanded', 'false');
          var p = document.getElementById(other.getAttribute('aria-controls'));
          if (p) p.hidden = true;
          var ic = other.querySelector('.faq-icon');
          if (ic) ic.textContent = '+';
        });
        if (!wasExpanded) {
          trigger.setAttribute('aria-expanded', 'true');
          var panel = document.getElementById(trigger.getAttribute('aria-controls'));
          if (panel) panel.hidden = false;
          var icon = trigger.querySelector('.faq-icon');
          if (icon) icon.textContent = '−';
        }
      });
    });
  }

  initScrollProgress();
  updateLiveStatus();
  updateWhatsAppBuilder();
  initDrawer();
  initLedgerFilter();
  initChipsAndSelection();
  initModal();
  initFaq();
})();
