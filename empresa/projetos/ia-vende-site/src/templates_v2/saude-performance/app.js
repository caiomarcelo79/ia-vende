'use strict';

(function () {
  var WHATSAPP_E164 = '5585900000000';
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = {
    especialidade: 'Avaliação Funcional 360°',
    turno: 'Manhã (08h–12h)'
  };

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

    var isOpen = weekday === 'Sat' ? (hour >= 8 && hour < 13) : (weekday !== 'Sun' && hour >= 8 && hour < 19);
    var labelText = isOpen ? 'Atendendo agora' : 'Fora do expediente • deixe sua mensagem';
    [statusEl, document.getElementById('drawer-status')].forEach(function (el) {
      if (!el) return;
      var dot = el.querySelector('.dot');
      el.classList.toggle('is-closed', !isOpen);
      el.textContent = '';
      if (dot) el.appendChild(dot);
      el.appendChild(document.createTextNode(labelText));
    });
  }

  function initHeaderScroll() {
    var header = document.getElementById('site-header');
    if (!header) return;
    function onScroll() { header.classList.toggle('is-scrolled', window.scrollY >= 40); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initHeroAndReveals() {
    var staggers = document.querySelectorAll('.hero-stagger');
    var reveals = document.querySelectorAll('[data-reveal]');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      staggers.forEach(function (el) { el.classList.add('is-visible'); });
      reveals.forEach(function (el) { el.classList.add('is-revealed'); });
      return;
    }

    staggers.forEach(function (el) { el.classList.add('is-visible'); });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    reveals.forEach(function (el) { observer.observe(el); });
  }

  function initCounters() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    function setFinal(el) {
      var target = el.getAttribute('data-count') || '0';
      var suffix = el.getAttribute('data-suffix') || '';
      el.textContent = target + suffix;
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      counters.forEach(setFinal);
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        obs.unobserve(el);
        var endVal = parseInt(el.getAttribute('data-count') || '0', 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var start = null;
        var duration = 650;

        function step(ts) {
          if (!start) start = ts;
          var progress = Math.min(1, (ts - start) / duration);
          el.textContent = Math.round(progress * endVal) + suffix;
          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            el.textContent = endVal + suffix;
          }
        }
        window.requestAnimationFrame(step);
      });
    }, { threshold: 0.3 });

    counters.forEach(function (el) { obs.observe(el); });
  }

  function initParallax() {
    if (prefersReducedMotion) return;
    var imgs = document.querySelectorAll('[data-parallax]');
    if (!imgs.length) return;
    var ticking = false;

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var vh = window.innerHeight || 800;
        imgs.forEach(function (img) {
          var rect = img.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > vh) return;
          var offset = ((rect.top + rect.height * 0.5) / vh - 0.5) * -16;
          img.style.transform = 'translateY(' + offset.toFixed(1) + 'px) scale(1.03)';
        });
        ticking = false;
      });
    }, { passive: true });
  }

  function updateWhatsAppBuilder() {
    var nameInput = document.getElementById('client-name');
    var previewEl = document.getElementById('wa-preview');
    var linkEl = document.getElementById('wa-direct-link');
    if (!previewEl || !linkEl) return;

    var name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Cliente';
    var msg = 'Olá! Me chamo ' + name + '. Tenho interesse em "' + state.especialidade + '" e prefiro atendimento no turno da ' + state.turno + '.';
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

  function initFilter() {
    var tabs = document.querySelectorAll('.tab-btn[data-filter]');
    var cards = document.querySelectorAll('#specs-grid .spec-card');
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

  function syncChips(spec) {
    var group = document.querySelector('.chips-row[data-chip-group="especialidade"]');
    if (!group) return;
    group.querySelectorAll('.chip').forEach(function (chip) {
      chip.classList.toggle('is-selected', chip.getAttribute('data-value') === spec);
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
    if (nameInput) nameInput.addEventListener('input', updateWhatsAppBuilder);

    document.querySelectorAll('[data-select-spec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-select-spec');
        if (!selected) return;
        state.especialidade = selected;
        syncChips(selected);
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

    function openModal(preset) {
      if (specSelect && preset) {
        var has = Array.prototype.some.call(specSelect.options, function (o) { return o.value === preset; });
        if (has) specSelect.value = preset;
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
        var turnoEl = document.getElementById('modal-turno');
        var name = nameEl && nameEl.value.trim() ? nameEl.value.trim() : 'Cliente';
        var spec = specSelect ? specSelect.value : state.especialidade;
        var turno = turnoEl ? turnoEl.value : state.turno;
        var text = 'Olá! Me chamo ' + name + '. Gostaria de agendar "' + spec + '" no turno da ' + turno + '.';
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

  updateLiveStatus();
  initHeaderScroll();
  initHeroAndReveals();
  initCounters();
  initParallax();
  updateWhatsAppBuilder();
  initDrawer();
  initFilter();
  initChipsAndSelection();
  initModal();
  initFaq();
})();
