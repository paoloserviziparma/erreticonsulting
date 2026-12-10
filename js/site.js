/* R.T. Consulting – script unico, senza dipendenze e senza cookie */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.classList.add('js');

  /* Testi dell'hero in sequenza al caricamento */
  function markLoaded() { requestAnimationFrame(function () { doc.classList.add('loaded'); }); }
  if (document.readyState === 'complete') markLoaded(); else window.addEventListener('load', markLoaded);
  setTimeout(markLoaded, 1200);

  /* Menu mobile */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('menu');
  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    nav.classList.toggle('open', open);
    if (open && header) header.classList.remove('is-hidden');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });
  }

  /* Intestazione che sparisce scorrendo in giù e ricompare scorrendo in su */
  var lastY = window.scrollY, ticking = false;
  function onScrollHeader() {
    var y = window.scrollY;
    var menuOpen = nav && nav.classList.contains('open');
    if (header) {
      if (y < 80 || menuOpen || y < lastY - 4) header.classList.remove('is-hidden');
      else if (y > lastY + 4) header.classList.add('is-hidden');
    }
    lastY = y;
  }

  /* Parallax leggero (dimezzato su telefono) */
  var px = reduce ? [] : Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  function onScrollParallax() {
    if (!px.length) return;
    var vh = window.innerHeight, mobile = window.innerWidth < 720;
    px.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.12;
      if (mobile) speed = speed / 2;
      var center = r.top + r.height / 2 - vh / 2;
      var y = -center * speed;
      var rot = el.hasAttribute('data-rotate') ? ' rotate(' + (center * -0.02).toFixed(2) + 'deg)' : '';
      var scale = el.getAttribute('data-scale');
      el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)' + rot + (scale ? ' scale(' + scale + ')' : '');
    });
  }
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { onScrollHeader(); onScrollParallax(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', onScrollParallax);
  onScrollParallax();

  /* Titoli che salgono parola per parola */
  Array.prototype.forEach.call(document.querySelectorAll('[data-words]'), function (el) {
    if (reduce) return;
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.textContent = '';
    words.forEach(function (w, i) {
      var outer = document.createElement('span'); outer.className = 'w'; outer.setAttribute('aria-hidden', 'true');
      var inner = document.createElement('span'); inner.textContent = w;
      inner.style.transitionDelay = (i * 0.06) + 's';
      outer.appendChild(inner); el.appendChild(outer);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    el.classList.add('words');
  });

  /* Blocchi che compaiono allo scroll */
  var targets = document.querySelectorAll('.reveal, .words');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    Array.prototype.forEach.call(targets, function (t) { io.observe(t); });
  } else {
    Array.prototype.forEach.call(targets, function (t) { t.classList.add('in'); });
  }

  /* Bussola dei servizi: 3 domande e un consiglio */
  var compass = document.getElementById('bussola');
  if (compass) {
    var steps = compass.querySelectorAll('[data-step]');
    var label = compass.querySelector('.step-label');
    var back = compass.querySelector('[data-back]');
    var result = compass.querySelector('.result');
    var answers = {};
    var current = 0;
    var RESULTS = {
      iso: { pick: 'ISO 9001 – Sistema di gestione per la qualità', group: 'Sistemi di gestione e certificazioni', url: '/servizi/sistemi-di-gestione/', why: 'È la certificazione più richiesta da clienti e capitolati e permette di ridurre le garanzie negli appalti pubblici.' },
      integrato: { pick: 'Sistema integrato qualità, ambiente e sicurezza', group: 'Sistemi di gestione e certificazioni', url: '/servizi/sistemi-di-gestione/', why: 'Partendo dalla ISO 9001 già ottenuta, ISO 14001 e ISO 45001 si integrano nello stesso sistema, con un solo audit.' },
      food: { pick: 'IFS / BRC con autocontrollo HACCP', group: 'Alimentare e filiera', url: '/servizi/alimentare/', why: 'Gli standard richiesti dalla grande distribuzione per chi produce, confeziona, immagazzina o trasporta alimenti.' },
      haccp: { pick: 'Autocontrollo HACCP e sicurezza sul lavoro', group: 'Alimentare e filiera', url: '/servizi/alimentare/', why: 'Il manuale HACCP è obbligatorio nel settore alimentare; insieme verifichiamo anche gli adempimenti del D.Lgs 81/08.' },
      ce: { pick: 'Marcatura CE secondo EN 1090 ed EN ISO 3834', group: 'Prodotto, finanza e gestione', url: '/servizi/prodotto-finanza-gestione/', why: 'Il controllo della produzione in fabbrica richiesto per serramenti e strutture in acciaio, con i laboratori notificati partner.' },
      sicurezza: { pick: 'Sicurezza sul lavoro D.Lgs 81/08 e formazione', group: 'Sicurezza sul lavoro e formazione', url: '/servizi/sicurezza-sul-lavoro/', why: 'Valutazione dei rischi, DVR, formazione obbligatoria e, se serve, incarico di RSPP esterno.' },
      fondi: { pick: 'Ricerca e richiesta di finanziamenti', group: 'Prodotto, finanza e gestione', url: '/servizi/prodotto-finanza-gestione/', why: 'Cerchiamo i bandi provinciali, regionali, nazionali ed europei compatibili e seguiamo la domanda fino all’erogazione.' },
      checkup: { pick: 'Check-up gestionale e organizzativo', group: 'Prodotto, finanza e gestione', url: '/servizi/prodotto-finanza-gestione/', why: 'Analisi economica e finanziaria degli ultimi tre bilanci e strumenti per controllare l’andamento dell’azienda.' }
    };
    function decide(a) {
      if (a.esigenza === 'certificazione') {
        if (a.settore === 'alimentare') return 'food';
        if (a.settore === 'serramenti') return 'ce';
        return a.cert === 'si' ? 'integrato' : 'iso';
      }
      if (a.esigenza === 'obblighi') return a.settore === 'alimentare' ? 'haccp' : (a.settore === 'serramenti' && a.cert === 'si' ? 'ce' : 'sicurezza');
      if (a.esigenza === 'fondi') return 'fondi';
      return 'checkup';
    }
    function show(i) {
      current = i;
      Array.prototype.forEach.call(steps, function (s, k) { s.hidden = k !== i; });
      result.hidden = true;
      label.textContent = (i + 1) + ' di ' + steps.length;
      back.hidden = i === 0;
    }
    compass.addEventListener('change', function (e) {
      var inp = e.target;
      if (inp.type !== 'radio') return;
      answers[inp.name] = inp.value;
      setTimeout(function () {
        if (current < steps.length - 1) { show(current + 1); var f = steps[current].querySelector('input'); if (f) f.focus(); }
        else finish();
      }, reduce ? 0 : 220);
    });
    back.addEventListener('click', function () { if (!result.hidden) show(steps.length - 1); else if (current > 0) show(current - 1); });
    compass.querySelector('[data-restart]').addEventListener('click', function () {
      answers = {}; Array.prototype.forEach.call(compass.querySelectorAll('input[type=radio]'), function (r) { r.checked = false; }); show(0);
    });
    function finish() {
      var r = RESULTS[decide(answers)];
      Array.prototype.forEach.call(steps, function (s) { s.hidden = true; });
      label.textContent = 'Il nostro consiglio';
      result.querySelector('.pick').textContent = r.pick;
      result.querySelector('.why').textContent = r.why;
      result.querySelector('.more').href = r.url;
      result.hidden = false;
      back.hidden = false;
      result.querySelector('.pick').focus();
      result.querySelector('[data-quote]').onclick = function () {
        var form = document.getElementById('quotazione');
        if (!form) return;
        var sel = form.querySelector('[name=servizio]');
        if (sel) sel.value = r.group;
        var msg = form.querySelector('[name=commenti]');
        if (msg && !msg.value) msg.value = 'Dalla Bussola dei servizi: ' + r.pick + '.\n';
        var az = compass.querySelector('[name=b_azienda]');
        var rs = form.querySelector('[name=ragione-sociale]');
        if (az && az.value && rs && !rs.value) rs.value = az.value;
        var SETTORI = { metalmeccanica: 'Metalmeccanica e carpenteria', serramenti: 'Serramenti e strutture in acciaio', alimentare: 'Alimentare e logistica' };
        var st = form.querySelector('[name=settore]');
        if (st && !st.value && SETTORI[answers.settore]) st.value = SETTORI[answers.settore];
        var src = form.querySelector('[name=bussola]');
        if (src) src.value = r.pick;
      };
    }
    show(0);
  }

  /* Video in finestra: si carica solo al clic */
  var modal = document.getElementById('video-modal');
  Array.prototype.forEach.call(document.querySelectorAll('[data-video]'), function (btn) {
    btn.addEventListener('click', function () {
      if (!modal) return;
      var src = btn.getAttribute('data-video');
      var box = modal.querySelector('.modal-box');
      var holder = box.querySelector('.player');
      holder.innerHTML = '';
      var el;
      if (/\.mp4($|\?)/.test(src)) { el = document.createElement('video'); el.src = src; el.controls = true; el.autoplay = true; el.playsInline = true; }
      else { el = document.createElement('iframe'); el.src = src; el.allow = 'autoplay; fullscreen; picture-in-picture'; el.allowFullscreen = true; el.title = btn.getAttribute('aria-label') || 'Video'; }
      holder.appendChild(el);
      modal.hidden = false;
      modal.querySelector('.modal-close').focus();
    });
  });
  function closeModal() { if (!modal || modal.hidden) return; modal.hidden = true; modal.querySelector('.player').innerHTML = ''; }
  if (modal) {
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  }

  /* Pagina di provenienza nel modulo */
  Array.prototype.forEach.call(document.querySelectorAll('input[name=pagina]'), function (i) { i.value = location.pathname; });
})();
