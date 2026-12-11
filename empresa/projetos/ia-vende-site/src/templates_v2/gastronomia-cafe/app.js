'use strict';

(function () {
  var WHATSAPP_E164 = '5585900000000';
  var state = {
    item: 'Kit Café da Manhã',
    entrega: 'Retirar no balcão'
  };

  function initHeaderScroll() {
    var header = document.getElementById('site-header');
    if (!header) return;

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY >= 40);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function updateLiveStatus() {
    var statusEl = document.getElementById('live-status');
    if (!statusEl) return;

    var now = new Date();
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Fortaleza',
      weekday: 'short',
      hour: '2-digit',
      hour12: false
    }).formatToParts(now);

    var weekday = '';
    var hour = 0;
    parts.forEach(function (part) {
      if (part.type === 'weekday') weekday = part.value;
      if (part.type === 'hour') hour = parseInt(part.value, 10);
    });

    var isOpen = weekday === 'Sun' ? (hour >= 8 && hour < 13) : (hour >= 7 && hour < 19);
    var labelText = isOpen ? 'Aberto agora' : 'Fechado agora • faça seu pedido';
    statusEl.textContent = labelText;
    statusEl.classList.toggle('is-closed', !isOpen);

    var footerEl = document.getElementById('footer-status');
    if (footerEl) {
      var dot = footerEl.querySelector('.dot');
      footerEl.classList.toggle('is-closed', !isOpen);
      footerEl.textContent = '';
      if (dot) footerEl.appendChild(dot);
      footerEl.appendChild(document.createTextNode(labelText));
    }
  }

  function updateWhatsAppBuilder() {
    var nameInput = document.getElementById('client-name');
    var noteInput = document.getElementById('order-note');
    var previewEl = document.getElementById('wa-preview');
    var linkEl = document.getElementById('wa-direct-link');
    if (!previewEl || !linkEl) return;

    var name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Cliente';
    var note = noteInput && noteInput.value.trim() ? ' Obs.: ' + noteInput.value.trim() + '.' : '';
    var msg = 'Olá! Me chamo ' + name + '. Gostaria de pedir "' + state.item + '" (' + state.entrega + ').' + note;
    previewEl.textContent = msg;
    linkEl.href = 'https://wa.me/' + WHATSAPP_E164 + '?text=' + encodeURIComponent(msg);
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

  function initMenuFilter() {
    var tabs = document.querySelectorAll('.tab-btn[data-filter]');
    var cards = document.querySelectorAll('#menu-grid .menu-card');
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
          card.hidden = !(filter === 'todos' || card.getAttribute('data-category') === filter);
        });
      });
    });
  }

  function initChipsAndSelection() {
    document.querySelectorAll('.chips-row[data-chip-group]').forEach(function (groupEl) {
      var group = groupEl.getAttribute('data-chip-group');
      groupEl.querySelectorAll('.chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          groupEl.querySelectorAll('.chip').forEach(function (btn) { btn.classList.remove('is-selected'); });
          chip.classList.add('is-selected');
          state[group] = chip.getAttribute('data-value') || chip.textContent;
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
        updateWhatsAppBuilder();
        var target = document.getElementById('pedido');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initModal() {
    var modal = document.getElementById('quick-modal');
    var itemSelect = document.getElementById('modal-item');
    var form = document.getElementById('modal-form');
    if (!modal) return;

    function openModal(preset) {
      if (itemSelect && preset) {
        var has = Array.prototype.some.call(itemSelect.options, function (o) { return o.value === preset; });
        if (has) itemSelect.value = preset;
      }
      modal.hidden = false;
      document.body.classList.add('is-locked');
      var closeBtn = document.getElementById('modal-close');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
    function closeModal() {
      modal.hidden = true;
      document.body.classList.remove('is-locked');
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
      if (event.key === 'Escape' && !modal.hidden) closeModal();
    });

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var nameEl = document.getElementById('modal-name');
        var dateEl = document.getElementById('modal-date');
        var name = nameEl && nameEl.value.trim() ? nameEl.value.trim() : 'Cliente';
        var item = itemSelect ? itemSelect.value : state.item;
        var dt = dateEl && dateEl.value.trim() ? ' Data/horário: ' + dateEl.value.trim() + '.' : '';
        var text = 'Olá! Me chamo ' + name + '. Gostaria de encomendar "' + item + '".' + dt;
        window.open('https://wa.me/' + WHATSAPP_E164 + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
        closeModal();
      });
    }
  }

  function initFaq() {
    document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var panel = document.getElementById(trigger.getAttribute('aria-controls'));
        if (!panel) return;
        var expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        panel.hidden = expanded;
        var icon = trigger.querySelector('.faq-icon');
        if (icon) icon.textContent = expanded ? '+' : '−';
      });
    });
  }

  initHeaderScroll();
  updateLiveStatus();
  updateWhatsAppBuilder();
  initDrawer();
  initMenuFilter();
  initChipsAndSelection();
  initModal();
  initFaq();
})();
