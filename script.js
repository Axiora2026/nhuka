(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const search = document.querySelector('#location-search');
  const cards = [...document.querySelectorAll('.branch-card')];
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#no-results');
  const clear = document.querySelector('#clear-search');
  const year = document.querySelector('#year');
  const amountInput = document.querySelector('#send-amount');
  const feeValue = document.querySelector('#fee-value');
  const totalValue = document.querySelector('#total-value');

  if (year) year.textContent = String(new Date().getFullYear());

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      menuButton.setAttribute('aria-label', expanded ? 'Open menu' : 'Close menu');
      nav.classList.toggle('is-open', !expanded);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
      nav.classList.remove('is-open');
    }));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open menu');
        nav.classList.remove('is-open');
        menuButton.focus();
      }
    });
  }

  const currency = document.querySelector('#transfer-currency');
  const formatAmount = (amount) => new Intl.NumberFormat(undefined, {
    style: 'currency', currency: currency?.value || 'ZAR', currencyDisplay: 'code',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

  const updateFee = () => {
    if (!amountInput || !feeValue || !totalValue) return;
    const amount = Number(amountInput.value);
    if (!Number.isFinite(amount) || amount <= 0) {
      feeValue.textContent = '—';
      totalValue.textContent = '—';
      return;
    }
    const fee = Math.round((amount * 0.10 + Number.EPSILON) * 100) / 100;
    feeValue.textContent = formatAmount(fee);
    totalValue.textContent = formatAmount(amount + fee);
  };
  amountInput?.addEventListener('input', updateFee);
  currency?.addEventListener('change', updateFee);
  updateFee();

  const toggle = document.querySelector('#branch-toggle');
  let expanded = false;
  const filterBranches = () => {
    const query = (search?.value || '').trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const matches = !query || card.dataset.search.includes(query);
      card.hidden = !matches || (!query && !expanded && visible >= 4);
      if (matches) visible += 1;
    });
    if (toggle) { toggle.hidden = !!query || cards.length <= 4; toggle.setAttribute('aria-expanded', String(expanded)); toggle.textContent = expanded ? 'Show fewer branches ▴' : `View all ${cards.length} branches ▾`; }
    if (count) count.textContent = `${!query && !expanded ? Math.min(4, visible) + ' OF ' + visible : visible} ${visible === 1 ? 'LOCATION' : 'LOCATIONS'}`;
    if (empty) empty.hidden = visible !== 0;
  };

  toggle?.addEventListener('click', () => { expanded = !expanded; filterBranches(); });
  filterBranches();
  search?.addEventListener('input', filterBranches);
  clear?.addEventListener('click', () => {
    search.value = '';
    filterBranches();
    search.focus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      search?.focus();
    }
  });
})();
