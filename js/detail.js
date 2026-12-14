/* ==========================================================================
   Funeraria San Gabriel — Landing Individual del Difunto (obituario.html)
   ========================================================================== */

(function () {
  'use strict';

  var obituaries = Array.isArray(window.SG_OBITUARIES) ? window.SG_OBITUARIES : [];
  var utils = window.SGUtils;

  function findObituaryFromUrl() {
    var id = '';
    try {
      var params = new URLSearchParams(window.location.search);
      id = params.get('id') || '';
    } catch (e) {
      id = '';
    }

    var match = obituaries.find(function (item) {
      return item.id === id;
    });

    return {
      obituary: match || obituaries[0] || null,
      notFoundRequested: Boolean(id && !match)
    };
  }

  var resolved = findObituaryFromUrl();
  var obituary = resolved.obituary;

  if (!obituary) return;

  if (resolved.notFoundRequested) {
    utils.showToast('Mostrando homenaje destacado de Funeraria San Gabriel');
  }

  document.title = obituary.nombre + ' | Obituario Funeraria San Gabriel';

  var breadcrumbRegionEl = document.getElementById('breadcrumbRegion');
  var breadcrumbNameEl = document.getElementById('breadcrumbName');
  var memorialPhotoEl = document.getElementById('memorialPhoto');
  var memorialStatusEl = document.getElementById('memorialStatus');
  var memorialRegionEl = document.getElementById('memorialRegion');
  var memorialNameEl = document.getElementById('memorialName');
  var memorialDatesTextEl = document.getElementById('memorialDatesText');
  var memorialSedeEl = document.getElementById('memorialSede');
  var memorialEpitaphEl = document.getElementById('memorialEpitaph');
  var memorialBioEl = document.getElementById('memorialBio');
  var whatsappSupportBtn = document.getElementById('whatsappSupportBtn');

  var candleBtn = document.getElementById('candleBtn');
  var candleBtnLabel = document.getElementById('candleBtnLabel');
  var candleCountEl = document.getElementById('candleCount');
  var printBtn = document.getElementById('printBtn');

  var logisticsGridEl = document.getElementById('logisticsGrid');
  var condolenceCounterBadgeEl = document.getElementById('condolenceCounterBadge');
  var condolenceFormEl = document.getElementById('condolenceForm');
  var authorInputEl = document.getElementById('authorInput');
  var relationSelectEl = document.getElementById('relationSelect');
  var cityInputEl = document.getElementById('cityInput');
  var messageInputEl = document.getElementById('messageInput');
  var charCountEl = document.getElementById('charCount');
  var formErrorMsgEl = document.getElementById('formErrorMsg');
  var includeCandleCheckEl = document.getElementById('includeCandleCheck');
  var condolenceListEl = document.getElementById('condolenceList');
  var relatedGridEl = document.getElementById('relatedGrid');

  function renderHero() {
    breadcrumbRegionEl.textContent = obituary.region;
    breadcrumbRegionEl.href =
      'index.html?region=' + encodeURIComponent(obituary.region);
    breadcrumbNameEl.textContent = obituary.nombre;

    memorialPhotoEl.src = obituary.foto;
    memorialPhotoEl.alt = 'Retrato en memoria de ' + obituary.nombre;
    utils.applyImageFallback(memorialPhotoEl, obituary.nombre);

    memorialStatusEl.innerHTML =
      '<i class="fas fa-circle" style="font-size:0.55rem;" aria-hidden="true"></i> ' +
      utils.escapeHtml(obituary.estadoLabel);
    memorialRegionEl.innerHTML =
      '<i class="fas fa-map-marker-alt" aria-hidden="true"></i> ' +
      utils.escapeHtml(obituary.region + ' · ' + obituary.ciudad);

    memorialNameEl.textContent = obituary.nombre;
    memorialDatesTextEl.textContent =
      obituary.fechaNacimiento + ' — ' + obituary.fechaFallecimiento;
    memorialSedeEl.textContent = 'Sede ' + obituary.sede;
    memorialEpitaphEl.textContent = obituary.epitafio;
    memorialBioEl.textContent = obituary.biografia;

    var waText =
      'Hola Funeraria San Gabriel, deseo información de sala o arreglos florales para el homenaje de ' +
      obituary.nombre +
      ' (' +
      obituary.sede +
      ').';
    whatsappSupportBtn.href =
      'https://wa.me/573015146102?text=' + encodeURIComponent(waText);

    updateCandleUi();
  }

  function updateCandleUi() {
    var isLit = utils.isCandleLit(obituary.id);
    var count = utils.getCandleCount(obituary);
    candleCountEl.textContent = count;
    candleBtnLabel.textContent = isLit ? 'Vela encendida' : 'Encender una vela';
    if (isLit) {
      candleBtn.classList.add('is-lit');
    } else {
      candleBtn.classList.remove('is-lit');
    }
  }

  function renderLogistics() {
    logisticsGridEl.innerHTML =
      '<article class="sg-info-card">' +
      '<div class="sg-info-card-head">' +
      '<div class="sg-info-icon"><i class="fas fa-place-of-worship" aria-hidden="true"></i></div>' +
      '<h3>Velación</h3>' +
      '</div>' +
      '<p class="sg-info-line"><strong>Sala:</strong> ' +
      utils.escapeHtml(obituary.velacion.sala) +
      '</p>' +
      '<p class="sg-info-line"><strong>Lugar:</strong> ' +
      utils.escapeHtml(obituary.velacion.lugar) +
      '</p>' +
      '<p class="sg-info-line"><strong>Dirección:</strong> ' +
      utils.escapeHtml(obituary.velacion.direccion) +
      '</p>' +
      '<p class="sg-info-line"><strong>Fecha y horario:</strong> ' +
      utils.escapeHtml(obituary.velacion.fecha + ' · ' + obituary.velacion.horario) +
      '</p>' +
      '<a href="' +
      utils.escapeHtml(obituary.velacion.mapaUrl) +
      '" target="_blank" rel="noopener noreferrer" class="sg-map-link">' +
      '<i class="fas fa-map-marked-alt" aria-hidden="true"></i> Ver ubicación en Google Maps' +
      '</a>' +
      '</article>' +
      '<article class="sg-info-card">' +
      '<div class="sg-info-card-head">' +
      '<div class="sg-info-icon"><i class="fas fa-church" aria-hidden="true"></i></div>' +
      '<h3>Ceremonia / Exequias</h3>' +
      '</div>' +
      '<p class="sg-info-line"><strong>Templo o capilla:</strong> ' +
      utils.escapeHtml(obituary.exequias.lugar) +
      '</p>' +
      '<p class="sg-info-line"><strong>Dirección:</strong> ' +
      utils.escapeHtml(obituary.exequias.direccion) +
      '</p>' +
      '<p class="sg-info-line"><strong>Fecha:</strong> ' +
      utils.escapeHtml(obituary.exequias.fecha) +
      '</p>' +
      '<p class="sg-info-line"><strong>Hora de la ceremonia:</strong> ' +
      utils.escapeHtml(obituary.exequias.hora) +
      '</p>' +
      '</article>' +
      '<article class="sg-info-card">' +
      '<div class="sg-info-card-head">' +
      '<div class="sg-info-icon"><i class="fas fa-monument" aria-hidden="true"></i></div>' +
      '<h3>Destino Final</h3>' +
      '</div>' +
      '<p class="sg-info-line"><strong>Disposición:</strong> ' +
      utils.escapeHtml(obituary.destinoFinal.tipo) +
      '</p>' +
      '<p class="sg-info-line"><strong>Lugar:</strong> ' +
      utils.escapeHtml(obituary.destinoFinal.lugar) +
      '</p>' +
      '<p class="sg-info-line"><strong>Ciudad:</strong> ' +
      utils.escapeHtml(obituary.destinoFinal.ciudad) +
      '</p>' +
      '<p class="sg-info-line"><strong>Hora estimada:</strong> ' +
      utils.escapeHtml(obituary.destinoFinal.hora) +
      '</p>' +
      '</article>';
  }

  function renderCondolences() {
    var list = utils.getCondolences(obituary);
    condolenceCounterBadgeEl.textContent =
      list.length + (list.length === 1 ? ' mensaje recibido' : ' mensajes recibidos');

    condolenceListEl.innerHTML = '';

    if (list.length === 0) {
      condolenceListEl.innerHTML =
        '<p class="sg-section-subtitle">Sé la primera persona en dejar un mensaje de apoyo a la familia.</p>';
      return;
    }

    list.forEach(function (entry) {
      var card = document.createElement('article');
      card.className = 'sg-condolence-card';

      var metaLine = utils.escapeHtml(entry.relacion || 'Amigo(a)');
      if (entry.ciudad) {
        metaLine += ' · ' + utils.escapeHtml(entry.ciudad);
      }

      var candleBadge = entry.conVela
        ? '<span class="sg-condolence-candle"><i class="fas fa-fire" aria-hidden="true"></i> Vela encendida</span>'
        : '';

      card.innerHTML =
        '<div class="sg-condolence-top">' +
        '<div>' +
        '<div class="sg-condolence-author">' +
        utils.escapeHtml(entry.autor) +
        '</div>' +
        '<div class="sg-condolence-rel">' +
        metaLine +
        '</div>' +
        '</div>' +
        candleBadge +
        '</div>' +
        '<p class="sg-condolence-msg">' +
        utils.escapeHtml(entry.mensaje) +
        '</p>' +
        '<div class="sg-condolence-date">' +
        '<i class="far fa-clock" aria-hidden="true"></i> ' +
        utils.escapeHtml(entry.fecha) +
        '</div>';

      condolenceListEl.appendChild(card);
    });
  }

  function renderRelatedObituaries() {
    var sameRegion = obituaries.filter(function (item) {
      return item.id !== obituary.id && item.region === obituary.region;
    });
    var others = obituaries.filter(function (item) {
      return item.id !== obituary.id && item.region !== obituary.region;
    });

    var related = sameRegion.concat(others).slice(0, 3);
    relatedGridEl.innerHTML = '';

    related.forEach(function (item) {
      var detailUrl = 'obituario.html?id=' + encodeURIComponent(item.id);
      var card = document.createElement('article');
      card.className = 'sg-obit-card';
      card.innerHTML =
        '<a href="' +
        detailUrl +
        '" class="sg-obit-media">' +
        '<img src="' +
        utils.escapeHtml(item.foto) +
        '" alt="' +
        utils.escapeHtml(item.nombre) +
        '" loading="lazy" />' +
        '<span class="sg-region-tag">' +
        '<i class="fas fa-map-marker-alt" aria-hidden="true"></i> ' +
        utils.escapeHtml(item.region + ' · ' + item.ciudad) +
        '</span>' +
        '</a>' +
        '<div class="sg-obit-body">' +
        '<div class="sg-obit-years">' +
        utils.escapeHtml(item.anios) +
        '</div>' +
        '<h3 class="sg-obit-name"><a href="' +
        detailUrl +
        '">' +
        utils.escapeHtml(item.nombre) +
        '</a></h3>' +
        '<div class="sg-obit-meta">' +
        '<div class="sg-obit-meta-item"><i class="fas fa-place-of-worship" aria-hidden="true"></i><span>' +
        utils.escapeHtml(item.sede) +
        '</span></div>' +
        '</div>' +
        '</div>' +
        '<div class="sg-obit-actions">' +
        '<a href="' +
        detailUrl +
        '" class="sg-btn-primary">Ver homenaje</a>' +
        '</div>';

      utils.applyImageFallback(card.querySelector('img'), item.nombre);
      relatedGridEl.appendChild(card);
    });
  }

  function bindShareButtons() {
    document.getElementById('shareWaBtn').addEventListener('click', function () {
      utils.shareWhatsApp(obituary);
    });
    document.getElementById('shareFbBtn').addEventListener('click', function () {
      utils.shareFacebook(obituary);
    });
    document.getElementById('shareXBtn').addEventListener('click', function () {
      utils.shareX(obituary);
    });
    document.getElementById('shareEmailBtn').addEventListener('click', function () {
      utils.shareEmail(obituary);
    });
    document.getElementById('copyLinkBtn').addEventListener('click', function () {
      utils.copyLink(obituary);
    });

    var nativeBtn = document.getElementById('nativeShareBtn');
    if (navigator && typeof navigator.share === 'function') {
      nativeBtn.hidden = false;
      nativeBtn.addEventListener('click', function () {
        utils.nativeShare(obituary);
      });
    }
  }

  function bindInteractiveEvents() {
    candleBtn.addEventListener('click', function () {
      var res = utils.toggleCandle(obituary);
      updateCandleUi();
      utils.showToast(
        res.lit
          ? 'Has encendido una vela en memoria de ' + obituary.nombre
          : 'Vela virtual retirada'
      );
    });

    printBtn.addEventListener('click', function () {
      window.print();
    });

    messageInputEl.addEventListener('input', function () {
      charCountEl.textContent = messageInputEl.value.length;
      if (formErrorMsgEl.textContent) formErrorMsgEl.textContent = '';
    });

    var phraseChips = document.querySelectorAll('.sg-phrase-chip');
    for (var i = 0; i < phraseChips.length; i++) {
      phraseChips[i].addEventListener('click', function () {
        var phrase = this.getAttribute('data-phrase') || '';
        messageInputEl.value = phrase;
        charCountEl.textContent = messageInputEl.value.length;
        formErrorMsgEl.textContent = '';
        messageInputEl.focus();
      });
    }

    condolenceFormEl.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var autor = authorInputEl.value.trim();
      var relacion = relationSelectEl.value;
      var ciudad = cityInputEl.value.trim();
      var mensaje = messageInputEl.value.trim();
      var conVela = includeCandleCheckEl.checked;

      if (!autor) {
        formErrorMsgEl.textContent = 'Por favor escribe tu nombre.';
        authorInputEl.focus();
        return;
      }

      if (mensaje.length < 6) {
        formErrorMsgEl.textContent =
          'Por favor escribe un mensaje de condolencia de al menos 6 caracteres.';
        messageInputEl.focus();
        return;
      }

      formErrorMsgEl.textContent = '';
      utils.addCondolence(obituary.id, {
        autor: autor,
        relacion: relacion,
        ciudad: ciudad,
        mensaje: mensaje,
        conVela: conVela
      });

      condolenceFormEl.reset();
      includeCandleCheckEl.checked = true;
      charCountEl.textContent = '0';

      updateCandleUi();
      renderCondolences();
      utils.showToast('Tu mensaje de condolencia ha sido publicado');
    });
  }

  utils.initMobileMenu();
  renderHero();
  renderLogistics();
  renderCondolences();
  renderRelatedObituaries();
  bindShareButtons();
  bindInteractiveEvents();
})();
