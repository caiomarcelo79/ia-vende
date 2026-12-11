(() => {
  'use strict';

  const CASHBARBER_URL = 'https://www.cashbarber.com.br/ossbarbeiros';
  const WHATSAPP_NUMBER = '5585997082831';

  const SERVICES = [
    {
      code: '01',
      category: 'cortes',
      name: 'Corte Assinatura Oss',
      badge: 'Avulso ou Clube',
      desc: 'Consultoria de visagismo, corte na máquina e tesoura, lavagem e finalização com produto adequado ao seu fio.',
    },
    {
      code: '02',
      category: 'cortes',
      name: 'Corte Degradê / Fade na Régua',
      badge: 'Alta Precisão',
      desc: 'Transição limpa na navalha ou shaver com acabamento alinhado ao redor das orelhas e nuca.',
    },
    {
      code: '03',
      category: 'cortes',
      name: 'Corte Clássico na Tesoura',
      badge: 'Tesoura Integral',
      desc: 'Estrutura moldada na tesoura para caimento natural, volume equilibrado e praticidade no dia a dia.',
    },
    {
      code: '04',
      category: 'cortes',
      name: 'Corte Infantil (Pai & Filho)',
      badge: 'Ambiente Familiar',
      desc: 'Atendimento paciente e acolhedor para crianças em um ambiente pensado para receber pais e filhos.',
    },
    {
      code: '05',
      category: 'barba',
      name: 'Barboterapia com Toalha Quente',
      badge: 'Ritual Clássico',
      desc: 'Preparação com vapor de toalha quente, espuma densa, navalha alinhada e finalização refrescante.',
    },
    {
      code: '06',
      category: 'barba',
      name: 'Design & Alinhamento de Barba',
      badge: 'Avulso ou Clube',
      desc: 'Traçado simétrico das linhas da bochecha e pescoço valorizando o formato do rosto.',
    },
    {
      code: '07',
      category: 'barba',
      name: 'Hidratação de Barba & Pós-Barba',
      badge: 'Cuidado Facial',
      desc: 'Óleos e bálsamos de alta qualidade para amaciar fios grossos e evitar irritação na pele.',
    },
    {
      code: '08',
      category: 'combos',
      name: 'Combo Corte + Barboterapia',
      badge: 'Mais Pedido',
      desc: 'Sessão completa reunindo o corte sob medida com o ritual de toalha quente e acabamento na navalha.',
    },
    {
      code: '09',
      category: 'combos',
      name: 'Clube Oss Corte + Barba',
      badge: 'Assinatura Mensal',
      desc: 'Plano mensal gerenciado no CashBarber para manter cabelo e barba sempre alinhados o mês inteiro.',
    },
    {
      code: '10',
      category: 'combos',
      name: 'Acabamento Express & Sobrancelha',
      badge: 'Manutenção Rápida',
      desc: 'Ajuste rápido de contornos e limpeza sutil de sobrancelha masculina entre compromissos.',
    },
  ];

  const UNIT_HOURS = {
    Cocó: { weekdayClose: 19 * 60, satClose: 18 * 60, openLabel: '09h' },
    Meireles: { weekdayClose: 19 * 60 + 30, satClose: 18 * 60 + 30, openLabel: '09h' },
  };

  function buildWhatsAppUrl({ unit, service, period, name }) {
    const cleanName = (name || '').trim();
    const intro = cleanName
      ? `Olá, equipe Oss Barbeiros! Aqui é ${cleanName}.`
      : 'Olá, equipe Oss Barbeiros!';
    const text = `${intro} Quero agendar ${service} na unidade ${unit} (${period}). Quais horários vocês têm disponíveis?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  /* 1. Barra de progresso de leitura no topo */
  function initScrollProgress() {
    const docEl = document.documentElement;
    let ticking = false;

    function update() {
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = docEl.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      docEl.style.setProperty('--scroll-progress', progress.toFixed(4));
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true },
    );

    update();
  }

  /* 2. Menu mobile drawer */
  function initMobileDrawer() {
    const toggleBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const closeBtn = document.getElementById('drawer-close');
    if (!toggleBtn || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) closeBtn.focus();
      if (!open) toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    drawer.addEventListener('click', (event) => {
      if (event.target === drawer) setOpen(false);
    });

    drawer.querySelectorAll('a, [data-open-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        drawer.hidden = true;
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.hidden) setOpen(false);
    });
  }

  /* 3. Painel Tabela de Parede (#servicos) */
  function initServicesLedger(onBookService) {
    const tabs = Array.from(document.querySelectorAll('[data-service-filter]'));
    const ledger = document.getElementById('services-ledger');
    if (!tabs.length || !ledger) return;

    function render(filter) {
      tabs.forEach((btn) => {
        btn.setAttribute('aria-selected', String(btn.getAttribute('data-service-filter') === filter));
      });

      const list = filter === 'todos' ? SERVICES : SERVICES.filter((s) => s.category === filter);
      ledger.replaceChildren();

      list.forEach((item) => {
        const row = document.createElement('article');
        row.className = 'ledger-row';

        const codeEl = document.createElement('span');
        codeEl.className = 'ledger-row__code';
        codeEl.textContent = item.code;

        const info = document.createElement('div');
        const titleLine = document.createElement('div');
        titleLine.className = 'ledger-row__title-line';

        const nameEl = document.createElement('h3');
        nameEl.className = 'ledger-row__name';
        nameEl.textContent = item.name;

        const badgeEl = document.createElement('span');
        badgeEl.className = 'ledger-row__badge';
        badgeEl.textContent = item.badge;

        titleLine.append(nameEl, badgeEl);

        const descEl = document.createElement('p');
        descEl.className = 'ledger-row__desc';
        descEl.textContent = item.desc;

        info.append(titleLine, descEl);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn--outline btn--sm ledger-row__action';
        btn.textContent = 'Reservar ↗';
        btn.addEventListener('click', () => onBookService(item.name));

        row.append(codeEl, info, btn);
        ledger.appendChild(row);
      });
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => render(btn.getAttribute('data-service-filter')));
    });

    render('cortes');
  }

  /* 4. Status em tempo real das unidades (America/Fortaleza) */
  function initLiveUnitStatus() {
    const badges = Array.from(document.querySelectorAll('[data-live-unit]'));
    if (!badges.length) return;

    let nowFortaleza;
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Fortaleza',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(new Date());

      const map = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });
      nowFortaleza = {
        day: map.weekday,
        minutes: Number(map.hour) * 60 + Number(map.minute),
      };
    } catch {
      const d = new Date();
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      nowFortaleza = {
        day: days[d.getDay()],
        minutes: d.getHours() * 60 + d.getMinutes(),
      };
    }

    badges.forEach((badge) => {
      const unit = badge.getAttribute('data-live-unit');
      const cfg = UNIT_HOURS[unit];
      const textEl = badge.querySelector('[data-live-text]');
      if (!cfg || !textEl) return;

      const openMinutes = 9 * 60;
      let isOpen = false;
      let label = `Fechado · Abre ${cfg.openLabel}`;

      if (nowFortaleza.day === 'Sun') {
        isOpen = false;
        label = 'Fechado hoje · Seg 09h';
      } else if (nowFortaleza.day === 'Sat') {
        isOpen = nowFortaleza.minutes >= openMinutes && nowFortaleza.minutes < cfg.satClose;
        label = isOpen
          ? `Aberto agora · Até ${Math.floor(cfg.satClose / 60)}h${cfg.satClose % 60 === 30 ? '30' : ''}`
          : nowFortaleza.minutes < openMinutes
            ? 'Abre hoje às 09h'
            : 'Fechado · Seg 09h';
      } else {
        isOpen = nowFortaleza.minutes >= openMinutes && nowFortaleza.minutes < cfg.weekdayClose;
        label = isOpen
          ? `Aberto agora · Até ${Math.floor(cfg.weekdayClose / 60)}h${cfg.weekdayClose % 60 === 30 ? '30' : ''}`
          : nowFortaleza.minutes < openMinutes
            ? 'Abre hoje às 09h'
            : 'Fechado agora · Amanhã 09h';
      }

      badge.classList.toggle('is-open', isOpen);
      textEl.textContent = label;
    });
  }

  /* 5. Agendador Rápido por Chips (#agendar) + Modal Compacto */
  function initBookingExperience() {
    const state = {
      unit: 'Cocó',
      service: 'Corte Assinatura Oss',
      period: 'Manhã (09h–12h)',
      name: '',
    };

    const inlineNameInput = document.getElementById('qb-name');
    const inlinePreview = document.getElementById('qb-preview-text');
    const inlineWaBtn = document.getElementById('qb-wa-btn');

    const modal = document.getElementById('booking-modal');
    const modalCloseBtn = document.getElementById('modal-close');
    const modalNameInput = document.getElementById('modal-name');
    const modalWaBtn = document.getElementById('modal-wa-btn');
    const modalCashBtn = document.getElementById('modal-cashbarber-btn');
    const modalServiceBadge = document.getElementById('modal-selected-service');

    let lastFocus = null;

    function syncAll() {
      document.querySelectorAll('[data-chip-group="unit"]').forEach((chip) => {
        chip.setAttribute('aria-pressed', String(chip.getAttribute('data-chip-value') === state.unit));
      });
      document.querySelectorAll('[data-chip-group="service"]').forEach((chip) => {
        chip.setAttribute('aria-pressed', String(chip.getAttribute('data-chip-value') === state.service));
      });
      document.querySelectorAll('[data-chip-group="period"]').forEach((chip) => {
        chip.setAttribute('aria-pressed', String(chip.getAttribute('data-chip-value') === state.period));
      });

      const url = buildWhatsAppUrl(state);
      if (inlineWaBtn) inlineWaBtn.href = url;
      if (modalWaBtn) modalWaBtn.href = url;
      if (modalCashBtn) modalCashBtn.href = CASHBARBER_URL;

      if (inlinePreview) {
        const prefix = state.name.trim() ? `Aqui é ${state.name.trim()}. ` : '';
        inlinePreview.textContent = `"Olá, equipe Oss Barbeiros! ${prefix}Quero agendar ${state.service} na unidade ${state.unit} (${state.period}). Quais horários vocês têm disponíveis?"`;
      }

      if (modalServiceBadge) {
        modalServiceBadge.textContent = `${state.service} · Unidade ${state.unit}`;
      }
    }

    document.querySelectorAll('[data-chip-group]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const group = chip.getAttribute('data-chip-group');
        const value = chip.getAttribute('data-chip-value');
        if (group && value) {
          state[group] = value;
          syncAll();
        }
      });
    });

    [inlineNameInput, modalNameInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        state.name = input.value;
        if (inlineNameInput && inlineNameInput !== input) inlineNameInput.value = state.name;
        if (modalNameInput && modalNameInput !== input) modalNameInput.value = state.name;
        syncAll();
      });
    });

    function openModal(presetService, presetUnit) {
      if (!modal) return;
      lastFocus = document.activeElement;
      if (presetService) state.service = presetService;
      if (presetUnit) state.unit = presetUnit;
      syncAll();
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openModal(
          trigger.getAttribute('data-preset-service') || '',
          trigger.getAttribute('data-preset-unit') || '',
        );
      });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal && !modal.hidden) closeModal();
    });

    syncAll();

    return {
      openWithService: (serviceName) => openModal(serviceName, ''),
    };
  }

  /* 6. FAQ Acordeão */
  function initFaq() {
    const triggers = Array.from(document.querySelectorAll('[data-faq-trigger]'));
    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const targetId = btn.getAttribute('aria-controls');
        const panel = targetId ? document.getElementById(targetId) : null;

        triggers.forEach((other) => {
          const otherId = other.getAttribute('aria-controls');
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          other.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.hidden = true;
        });

        if (!expanded) {
          btn.setAttribute('aria-expanded', 'true');
          if (panel) panel.hidden = false;
        }
      });
    });
  }

  initScrollProgress();
  initMobileDrawer();
  const booking = initBookingExperience();
  initServicesLedger((serviceName) => booking.openWithService(serviceName));
  initLiveUnitStatus();
  initFaq();
})();
