/* ==========================================================================
   Funeraria San Gabriel — Utilidades compartidas (Obituario)
   ========================================================================== */

(function (global) {
  'use strict';

  var CONDOLENCE_PREFIX = 'sg_condolences_';
  var CANDLE_COUNT_PREFIX = 'sg_candles_';
  var CANDLE_LIT_PREFIX = 'sg_candle_lit_';

  function icon(name, extraClass) {
    var cls = 'sg-icon' + (extraClass ? ' ' + extraClass : '');
    return (
      '<svg class="' +
      cls +
      '" aria-hidden="true" focusable="false"><use href="#sg-i-' +
      escapeHtml(name) +
      '"></use></svg>'
    );
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitials(nombre) {
    var parts = String(nombre || 'SG')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return 'SG';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getInitialsAvatarDataUri(nombre) {
    var initials = escapeHtml(getInitials(nombre));
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480" viewBox="0 0 400 480">' +
      '<defs>' +
      '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#0f2259"/>' +
      '<stop offset="100%" stop-color="#1e3a8a"/>' +
      '</linearGradient>' +
      '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#ccb737"/>' +
      '<stop offset="100%" stop-color="#a48616"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<rect width="400" height="480" fill="url(#bg)"/>' +
      '<circle cx="200" cy="215" r="76" fill="none" stroke="url(#gold)" stroke-width="3"/>' +
      '<text x="200" y="232" text-anchor="middle" font-family="Georgia, serif" font-size="48" font-weight="bold" fill="#faf6e1">' +
      initials +
      '</text>' +
      '<text x="200" y="340" text-anchor="middle" font-family="sans-serif" font-size="14" letter-spacing="3" fill="#ccb737">EN MEMORIA</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function applyImageFallback(imgElement, nombre) {
    if (!imgElement) return;
    imgElement.addEventListener('error', function onImgError() {
      imgElement.removeEventListener('error', onImgError);
      imgElement.src = getInitialsAvatarDataUri(nombre);
    });
  }

  function readStorageJson(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorageJson(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignorar si almacenamiento privado bloquea localStorage
    }
  }

  function getCondolences(obituary) {
    if (!obituary) return [];
    var saved = readStorageJson(CONDOLENCE_PREFIX + obituary.id, []);
    var initial = Array.isArray(obituary.condolenciasIniciales)
      ? obituary.condolenciasIniciales
      : [];
    return saved.concat(initial);
  }

  function formatCurrentDateTime() {
    try {
      return new Intl.DateTimeFormat('es-CO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date());
    } catch (e) {
      return 'Reciente';
    }
  }

  function addCondolence(obituaryId, entry) {
    var key = CONDOLENCE_PREFIX + obituaryId;
    var existing = readStorageJson(key, []);
    var record = {
      id: 'c_' + Date.now(),
      autor: String(entry.autor || '').trim(),
      relacion: String(entry.relacion || 'Amigo(a)').trim(),
      ciudad: String(entry.ciudad || '').trim(),
      mensaje: String(entry.mensaje || '').trim(),
      fecha: formatCurrentDateTime(),
      conVela: Boolean(entry.conVela)
    };
    existing.unshift(record);
    writeStorageJson(key, existing);

    if (record.conVela) {
      var baseCandles = getStoredCandleDelta(obituaryId);
      writeStorageJson(CANDLE_COUNT_PREFIX + obituaryId, baseCandles + 1);
    }
    return record;
  }

  function getStoredCandleDelta(obituaryId) {
    var delta = readStorageJson(CANDLE_COUNT_PREFIX + obituaryId, 0);
    return typeof delta === 'number' ? delta : 0;
  }

  function isCandleLit(obituaryId) {
    return Boolean(readStorageJson(CANDLE_LIT_PREFIX + obituaryId, false));
  }

  function getCandleCount(obituary) {
    if (!obituary) return 0;
    var initial = Number(obituary.velasIniciales || 0);
    var delta = getStoredCandleDelta(obituary.id);
    return Math.max(0, initial + delta);
  }

  function toggleCandle(obituary) {
    if (!obituary) return { lit: false, count: 0 };
    var litNow = !isCandleLit(obituary.id);
    var delta = getStoredCandleDelta(obituary.id);
    delta = litNow ? delta + 1 : Math.max(0, delta - 1);
    writeStorageJson(CANDLE_LIT_PREFIX + obituary.id, litNow);
    writeStorageJson(CANDLE_COUNT_PREFIX + obituary.id, delta);
    return {
      lit: litNow,
      count: getCandleCount(obituary)
    };
  }

  function getObituaryUrl(id) {
    try {
      var url = new URL('obituario.html', global.location.href);
      url.searchParams.set('id', id);
      return url.toString();
    } catch (e) {
      return 'obituario.html?id=' + encodeURIComponent(id);
    }
  }

  function buildShareText(obituary) {
    if (!obituary) return '';
    return (
      'En memoria de ' +
      obituary.nombre +
      ' (' +
      obituary.anios +
      '). Consulta la información de velación, exequias y deja tu mensaje de condolencia en el Obituario de Funeraria San Gabriel:'
    );
  }

  function shareWhatsApp(obituary) {
    var url = getObituaryUrl(obituary.id);
    var text = buildShareText(obituary) + ' ' + url;
    global.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  }

  function shareFacebook(obituary) {
    var url = getObituaryUrl(obituary.id);
    global.open(
      'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url),
      '_blank',
      'noopener,noreferrer'
    );
  }

  function shareX(obituary) {
    var url = getObituaryUrl(obituary.id);
    var text = 'En memoria de ' + obituary.nombre + ' — Obituario Funeraria San Gabriel';
    global.open(
      'https://twitter.com/intent/tweet?text=' +
        encodeURIComponent(text) +
        '&url=' +
        encodeURIComponent(url),
      '_blank',
      'noopener,noreferrer'
    );
  }

  function shareEmail(obituary) {
    var url = getObituaryUrl(obituary.id);
    var subject = 'Obituario: ' + obituary.nombre + ' — Funeraria San Gabriel';
    var body =
      buildShareText(obituary) +
      '\n\n' +
      url +
      '\n\nVelación: ' +
      obituary.velacion.lugar +
      ' (' +
      obituary.velacion.sala +
      ')\n' +
      obituary.velacion.direccion +
      '\nFecha: ' +
      obituary.velacion.fecha +
      ' · ' +
      obituary.velacion.horario;
    global.location.href =
      'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function copyLink(obituary) {
    var url = getObituaryUrl(obituary.id);
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      return global.navigator.clipboard
        .writeText(url)
        .then(function () {
          showToast('Enlace del obituario copiado al portapapeles');
          return true;
        })
        .catch(function () {
          return fallbackCopy(url);
        });
    }
    return Promise.resolve(fallbackCopy(url));
  }

  function fallbackCopy(text) {
    try {
      var temp = global.document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      global.document.body.appendChild(temp);
      temp.select();
      var ok = global.document.execCommand('copy');
      global.document.body.removeChild(temp);
      if (ok) {
        showToast('Enlace del obituario copiado al portapapeles');
      } else {
        showToast('No se pudo copiar automáticamente; copia la URL del navegador');
      }
      return ok;
    } catch (e) {
      showToast('No se pudo copiar automáticamente');
      return false;
    }
  }

  function nativeShare(obituary) {
    var url = getObituaryUrl(obituary.id);
    if (global.navigator && typeof global.navigator.share === 'function') {
      return global.navigator
        .share({
          title: 'Obituario: ' + obituary.nombre + ' | Funeraria San Gabriel',
          text: buildShareText(obituary),
          url: url
        })
        .catch(function () {
          return false;
        });
    }
    return copyLink(obituary);
  }

  function showToast(message) {
    var container = global.document.getElementById('sgToastContainer');
    if (!container) {
      container = global.document.createElement('div');
      container.id = 'sgToastContainer';
      container.className = 'sg-toast-container';
      container.setAttribute('aria-live', 'polite');
      global.document.body.appendChild(container);
    }

    var toast = global.document.createElement('div');
    toast.className = 'sg-toast';
    toast.innerHTML = icon('check-circle') + '<span></span>';
    toast.querySelector('span').textContent = message;
    container.appendChild(toast);

    global.setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      global.setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 260);
    }, 3200);
  }

  function initMobileMenu() {
    var openBtn = global.document.getElementById('openMenu');
    var closeBtn = global.document.getElementById('closeMenu');
    var menu = global.document.getElementById('mobileMenu');
    var backdrop = global.document.getElementById('mobileBackdrop');

    if (!openBtn || !menu) return;

    menu.inert = true;

    function open() {
      menu.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      menu.inert = false;
      menu.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      global.document.body.classList.add('sg-no-scroll');
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function close(restoreFocus) {
      if (!menu.classList.contains('is-open')) return;
      menu.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      menu.inert = true;
      openBtn.setAttribute('aria-expanded', 'false');
      global.document.body.classList.remove('sg-no-scroll');
      if (restoreFocus) {
        openBtn.focus();
      }
    }

    openBtn.addEventListener('click', open);
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        close(true);
      });
    }
    if (backdrop) {
      backdrop.addEventListener('click', function () {
        close(true);
      });
    }

    var links = menu.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        close(false);
      });
    }

    global.document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && menu.classList.contains('is-open')) {
        close(true);
      }
    });

    if (typeof global.matchMedia === 'function') {
      var desktopQuery = global.matchMedia('(min-width: 769px)');
      var onViewportChange = function (e) {
        if (e.matches) {
          close(false);
        }
      };
      if (typeof desktopQuery.addEventListener === 'function') {
        desktopQuery.addEventListener('change', onViewportChange);
      } else if (typeof desktopQuery.addListener === 'function') {
        desktopQuery.addListener(onViewportChange);
      }
    } else {
      global.addEventListener('resize', function () {
        if (global.innerWidth > 768) {
          close(false);
        }
      });
    }
  }

  global.SGUtils = {
    icon: icon,
    escapeHtml: escapeHtml,
    getInitialsAvatarDataUri: getInitialsAvatarDataUri,
    applyImageFallback: applyImageFallback,
    getCondolences: getCondolences,
    addCondolence: addCondolence,
    getCandleCount: getCandleCount,
    isCandleLit: isCandleLit,
    toggleCandle: toggleCandle,
    getObituaryUrl: getObituaryUrl,
    buildShareText: buildShareText,
    shareWhatsApp: shareWhatsApp,
    shareFacebook: shareFacebook,
    shareX: shareX,
    shareEmail: shareEmail,
    copyLink: copyLink,
    nativeShare: nativeShare,
    showToast: showToast,
    initMobileMenu: initMobileMenu
  };
})(window);
