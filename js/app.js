/* ==========================================================================
   Funeraria San Gabriel — Lógica del Directorio de Obituarios (index.html)
   ========================================================================== */

(function () {
  'use strict';

  var obituaries = Array.isArray(window.SG_OBITUARIES) ? window.SG_OBITUARIES : [];
  var regions = Array.isArray(window.SG_REGIONS) ? window.SG_REGIONS : ['Todas'];
  var antioquiaSedes = Array.isArray(window.SG_ANTIOQUIA_SEDES)
    ? window.SG_ANTIOQUIA_SEDES
    : [];
  var utils = window.SGUtils;

  var state = {
    region: 'Todas',
    sede: 'Todas',
    status: 'todos',
    query: ''
  };

  var regionTabsEl = document.getElementById('regionTabs');
  var sedeFilterWrap = document.getElementById('sedeFilterWrap');
  var sedeChipsEl = document.getElementById('sedeChips');
  var statusSelectEl = document.getElementById('statusSelect');
  var searchFormEl = document.getElementById('searchForm');
  var searchInputEl = document.getElementById('searchInput');
  var searchClearEl = document.getElementById('searchClear');
  var obituaryGridEl = document.getElementById('obituaryGrid');
  var emptyStateEl = document.getElementById('emptyState');
  var resultsCountEl = document.getElementById('resultsCount');
  var resetFiltersBtn = document.getElementById('resetFiltersBtn');
  var emptyResetBtn = document.getElementById('emptyResetBtn');

  var shareModalEl = document.getElementById('shareModal');
  var shareModalCloseEl = document.getElementById('shareModalClose');
  var shareModalSubtitleEl = document.getElementById('shareModalSubtitle');
  var activeShareObituary = null;
  var shareTriggerEl = null;
  var pendingRenderTimer = null;

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function readRegionFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var reqRegion = params.get('region');
      if (reqRegion && regions.indexOf(reqRegion) !== -1) {
        state.region = reqRegion;
      }
    } catch (e) {
      // Ignorar URLSearchParams no soportado
    }
  }

  function syncRegionToUrl() {
    try {
      var url = new URL(window.location.href);
      if (state.region === 'Todas') {
        url.searchParams.delete('region');
      } else {
        url.searchParams.set('region', state.region);
      }
      window.history.replaceState({}, '', url.toString());
    } catch (e) {
      // Ignorar en entornos file:// restringidos
    }
  }

  function getRegionCount(regionName) {
    if (regionName === 'Todas') return obituaries.length;
    return obituaries.filter(function (item) {
      return item.region === regionName;
    }).length;
  }

  function centerActiveFilterButton(container, btn) {
    if (!container || !btn) return;
    if (container.scrollWidth <= container.clientWidth) return;
    var containerRect = container.getBoundingClientRect();
    var btnRect = btn.getBoundingClientRect();
    var targetLeft =
      container.scrollLeft +
      (btnRect.left - containerRect.left) -
      (containerRect.width - btnRect.width) / 2;
    targetLeft = Math.max(
      0,
      Math.min(targetLeft, container.scrollWidth - container.clientWidth)
    );
    if (typeof container.scrollTo === 'function') {
      try {
        container.scrollTo({ left: targetLeft, behavior: 'smooth' });
        return;
      } catch (e) {
        // Fallback below
      }
    }
    container.scrollLeft = targetLeft;
  }

  function renderRegionTabs(shouldCenterActive, preserveScroll) {
    var prevScroll = preserveScroll ? regionTabsEl.scrollLeft : 0;
    regionTabsEl.innerHTML = '';
    var frag = document.createDocumentFragment();
    var activeBtn = null;

    regions.forEach(function (region) {
      var btn = document.createElement('button');
      btn.type = 'button';
      var isActive = state.region === region;
      btn.className = 'sg-pill' + (isActive ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');

      if (isActive) activeBtn = btn;

      var count = getRegionCount(region);
      btn.innerHTML =
        '<span>' +
        utils.escapeHtml(region) +
        '</span><span class="sg-pill-count">' +
        count +
        '</span>';

      btn.addEventListener('click', function () {
        state.region = region;
        if (region !== 'Antioquia') {
          state.sede = 'Todas';
        }
        syncRegionToUrl();
        renderAll({ centerRegion: true, preserveScroll: true });
      });

      frag.appendChild(btn);
    });

    regionTabsEl.appendChild(frag);
    if (preserveScroll && prevScroll) {
      regionTabsEl.scrollLeft = prevScroll;
    }
    if (shouldCenterActive && activeBtn) {
      centerActiveFilterButton(regionTabsEl, activeBtn);
    }
  }

  function renderSedeChips(shouldCenterActive, preserveScroll) {
    if (state.region !== 'Antioquia') {
      sedeFilterWrap.hidden = true;
      return;
    }

    sedeFilterWrap.hidden = false;
    var prevScroll = preserveScroll ? sedeChipsEl.scrollLeft : 0;
    sedeChipsEl.innerHTML = '';
    var frag = document.createDocumentFragment();
    var activeChip = null;

    var sedeOptions = ['Todas'].concat(
      antioquiaSedes.map(function (s) {
        return s.nombre;
      })
    );

    sedeOptions.forEach(function (sedeName) {
      var chip = document.createElement('button');
      chip.type = 'button';
      var isActive = state.sede === sedeName;
      chip.className = 'sg-sede-chip' + (isActive ? ' is-active' : '');
      chip.textContent = sedeName === 'Todas' ? 'Todas las sedes' : sedeName;

      if (isActive) activeChip = chip;

      chip.addEventListener('click', function () {
        state.sede = sedeName;
        renderAll({ centerSede: true, preserveScroll: true });
      });

      frag.appendChild(chip);
    });

    sedeChipsEl.appendChild(frag);
    if (preserveScroll && prevScroll) {
      sedeChipsEl.scrollLeft = prevScroll;
    }
    if (shouldCenterActive && activeChip) {
      centerActiveFilterButton(sedeChipsEl, activeChip);
    }
  }

  function getFilteredObituaries() {
    var normQuery = normalizeText(state.query);

    return obituaries.filter(function (item) {
      if (state.region !== 'Todas' && item.region !== state.region) {
        return false;
      }

      if (
        state.region === 'Antioquia' &&
        state.sede !== 'Todas' &&
        item.sede !== state.sede
      ) {
        return false;
      }

      if (state.status !== 'todos' && item.estado !== state.status) {
        return false;
      }

      if (normQuery) {
        var haystack = normalizeText(
          [
            item.nombre,
            item.ciudad,
            item.region,
            item.sede,
            item.velacion.sala,
            item.velacion.lugar,
            item.exequias.lugar
          ].join(' ')
        );
        if (haystack.indexOf(normQuery) === -1) {
          return false;
        }
      }

      return true;
    });
  }

  function buildStatusBadgeHtml(item) {
    var dot =
      item.estado === 'en-velacion'
        ? '<span class="sg-pulse-dot" aria-hidden="true"></span>'
        : utils.icon('dove');

    return (
      '<span class="sg-status-badge sg-status-badge--' +
      utils.escapeHtml(item.estado) +
      '">' +
      dot +
      '<span>' +
      utils.escapeHtml(item.estadoLabel) +
      '</span></span>'
    );
  }

  function createObituaryCard(item) {
    var card = document.createElement('article');
    card.className = 'sg-obit-card';

    var detailUrl = 'obituario.html?id=' + encodeURIComponent(item.id);
    var condolencesCount = utils.getCondolences(item).length;
    var candlesCount = utils.getCandleCount(item);

    card.innerHTML =
      '<a href="' +
      detailUrl +
      '" class="sg-obit-media">' +
      '<img src="' +
      utils.escapeHtml(item.foto) +
      '" alt="Fotografía en memoria de ' +
      utils.escapeHtml(item.nombre) +
      '" width="480" height="576" loading="lazy" decoding="async" />' +
      buildStatusBadgeHtml(item) +
      '<span class="sg-region-tag">' +
      utils.icon('map-marker') +
      '<span>' +
      utils.escapeHtml(item.region) +
      ' · ' +
      utils.escapeHtml(item.ciudad) +
      '</span></span>' +
      '</a>' +
      '<div class="sg-obit-body">' +
      '<div class="sg-obit-years">' +
      utils.escapeHtml(item.anios) +
      '</div>' +
      '<h2 class="sg-obit-name"><a href="' +
      detailUrl +
      '">' +
      utils.escapeHtml(item.nombre) +
      '</a></h2>' +
      '<div class="sg-obit-meta">' +
      '<div class="sg-obit-meta-item">' +
      utils.icon('chapel') +
      '<span><strong>Sede / Sala:</strong> ' +
      utils.escapeHtml(item.sede) +
      ' — ' +
      utils.escapeHtml(item.velacion.sala) +
      '</span>' +
      '</div>' +
      '<div class="sg-obit-meta-item">' +
      utils.icon('calendar') +
      '<span><strong>Exequias:</strong> ' +
      utils.escapeHtml(item.exequias.fecha) +
      ' · ' +
      utils.escapeHtml(item.exequias.hora) +
      '</span>' +
      '</div>' +
      '</div>' +
      '<div class="sg-obit-stats">' +
      '<span>' +
      utils.icon('comment') +
      ' ' +
      condolencesCount +
      (condolencesCount === 1 ? ' condolencia' : ' condolencias') +
      '</span>' +
      '<span>' +
      utils.icon('fire') +
      ' ' +
      candlesCount +
      ' velas</span>' +
      '</div>' +
      '</div>' +
      '<div class="sg-obit-actions">' +
      '<a href="' +
      detailUrl +
      '" class="sg-btn-primary">' +
      utils.icon('book-open') +
      ' Ver homenaje' +
      '</a>' +
      '<button type="button" class="sg-btn-outline sg-card-share-btn" aria-label="Compartir obituario de ' +
      utils.escapeHtml(item.nombre) +
      '">' +
      utils.icon('share') +
      ' Compartir' +
      '</button>' +
      '</div>';

    var img = card.querySelector('img');
    utils.applyImageFallback(img, item.nombre);

    var shareBtn = card.querySelector('.sg-card-share-btn');
    shareBtn.addEventListener('click', function () {
      openShareModal(item, shareBtn);
    });

    return card;
  }

  function renderGrid(deferRemaining) {
    if (pendingRenderTimer) {
      window.clearTimeout(pendingRenderTimer);
      pendingRenderTimer = null;
    }

    var filtered = getFilteredObituaries();
    obituaryGridEl.innerHTML = '';

    var hasActiveFilter =
      state.region !== 'Todas' ||
      state.sede !== 'Todas' ||
      state.status !== 'todos' ||
      state.query.trim() !== '';

    resetFiltersBtn.hidden = !hasActiveFilter;

    if (filtered.length === 0) {
      obituaryGridEl.hidden = true;
      emptyStateEl.hidden = false;
      resultsCountEl.innerHTML = 'Mostrando <strong>0</strong> obituarios';
      return;
    }

    obituaryGridEl.hidden = false;
    emptyStateEl.hidden = true;
    resultsCountEl.innerHTML =
      'Mostrando <strong>' +
      filtered.length +
      '</strong> ' +
      (filtered.length === 1 ? 'homenaje' : 'homenajes') +
      (state.region !== 'Todas'
        ? ' en <strong>' + utils.escapeHtml(state.region) + '</strong>'
        : ' a nivel nacional');

    var initialBatch =
      deferRemaining && filtered.length > 3 ? filtered.slice(0, 3) : filtered;
    var restBatch =
      deferRemaining && filtered.length > 3 ? filtered.slice(3) : [];

    var frag = document.createDocumentFragment();
    initialBatch.forEach(function (item) {
      frag.appendChild(createObituaryCard(item));
    });
    obituaryGridEl.appendChild(frag);

    if (restBatch.length > 0) {
      pendingRenderTimer = window.setTimeout(function () {
        pendingRenderTimer = null;
        var restFrag = document.createDocumentFragment();
        restBatch.forEach(function (item) {
          restFrag.appendChild(createObituaryCard(item));
        });
        obituaryGridEl.appendChild(restFrag);
      }, 0);
    }
  }

  function resetAllFilters() {
    state.region = 'Todas';
    state.sede = 'Todas';
    state.status = 'todos';
    state.query = '';
    searchInputEl.value = '';
    searchClearEl.hidden = true;
    statusSelectEl.value = 'todos';
    syncRegionToUrl();
    renderAll({ preserveScroll: true });
  }

  function openShareModal(obituary, triggerEl) {
    activeShareObituary = obituary;
    shareTriggerEl = triggerEl || document.activeElement;
    shareModalSubtitleEl.textContent =
      'Comparte el homenaje y los horarios de velación de ' +
      obituary.nombre +
      ' (' +
      obituary.ciudad +
      ').';
    shareModalEl.hidden = false;
    document.body.classList.add('sg-no-scroll');
    shareModalCloseEl.focus();
  }

  function closeShareModal() {
    shareModalEl.hidden = true;
    activeShareObituary = null;
    document.body.classList.remove('sg-no-scroll');
    if (shareTriggerEl && typeof shareTriggerEl.focus === 'function') {
      shareTriggerEl.focus();
    }
    shareTriggerEl = null;
  }

  function bindEvents() {
    searchFormEl.addEventListener('submit', function (ev) {
      ev.preventDefault();
      state.query = searchInputEl.value;
      renderGrid();
    });

    searchInputEl.addEventListener('input', function () {
      state.query = searchInputEl.value;
      searchClearEl.hidden = state.query.length === 0;
      renderGrid();
    });

    searchClearEl.addEventListener('click', function () {
      state.query = '';
      searchInputEl.value = '';
      searchClearEl.hidden = true;
      searchInputEl.focus();
      renderGrid();
    });

    statusSelectEl.addEventListener('change', function () {
      state.status = statusSelectEl.value;
      renderGrid();
    });

    resetFiltersBtn.addEventListener('click', resetAllFilters);
    emptyResetBtn.addEventListener('click', resetAllFilters);

    shareModalCloseEl.addEventListener('click', closeShareModal);
    shareModalEl.addEventListener('click', function (ev) {
      if (ev.target === shareModalEl) {
        closeShareModal();
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !shareModalEl.hidden) {
        closeShareModal();
      }
    });

    var modalButtons = shareModalEl.querySelectorAll('[data-share]');
    for (var i = 0; i < modalButtons.length; i++) {
      modalButtons[i].addEventListener('click', function () {
        if (!activeShareObituary) return;
        var channel = this.getAttribute('data-share');
        if (channel === 'whatsapp') utils.shareWhatsApp(activeShareObituary);
        else if (channel === 'facebook') utils.shareFacebook(activeShareObituary);
        else if (channel === 'x') utils.shareX(activeShareObituary);
        else if (channel === 'email') utils.shareEmail(activeShareObituary);
        else if (channel === 'copy') utils.copyLink(activeShareObituary);
      });
    }
  }

  function renderAll(options) {
    var opts = options || {};
    var preserveScroll = Boolean(opts.preserveScroll);
    renderRegionTabs(Boolean(opts.centerRegion), preserveScroll);
    renderSedeChips(Boolean(opts.centerSede), preserveScroll);
    renderGrid(Boolean(opts.initial));
  }

  utils.initMobileMenu();
  readRegionFromUrl();
  bindEvents();
  renderAll({ initial: true });
})();
