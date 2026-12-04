/* ============================================================================
   BUKUMBA LUXURY CLUB — logica del sito (vanilla JS)
   Legge tutto da window.BUKUMBA (js/data.js). Non contiene testi di contenuto.
   ========================================================================== */
(function () {
  "use strict";
  var D = window.BUKUMBA;
  var B = D.business;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  /* ---------- helper contatti ---------- */
  function telHref() { return "tel:" + B.telefono.replace(/[^+\d]/g, ""); }
  function waHref(msg) {
    var base = "https://wa.me/" + B.whatsapp.replace(/[^\d]/g, "");
    return msg ? base + "?text=" + encodeURIComponent(msg) : base;
  }

  /* ---------- INDICATORE UFFICIO APERTO / SU APPUNTAMENTO ---------- */
  var GIORNI = ["dom", "lun", "mar", "mer", "gio", "ven", "sab"];
  function statoUfficio() {
    var now = new Date();
    var orari = B.orariUfficio[GIORNI[now.getDay()]];
    if (!orari || orari.length < 2) return { aperto: false };
    var cur = now.getHours() * 60 + now.getMinutes();
    function m(t) { var p = t.split(":"); return (+p[0]) * 60 + (+p[1]); }
    return { aperto: cur >= m(orari[0]) && cur < m(orari[1]), chiusura: orari[1] };
  }
  function renderStato() {
    var s = statoUfficio();
    document.querySelectorAll("[data-stato]").forEach(function (node) {
      node.classList.toggle("is-open", s.aperto);
      node.classList.toggle("is-closed", !s.aperto);
      var dot = '<span class="stato__dot" aria-hidden="true"></span>';
      node.innerHTML = s.aperto
        ? dot + "Ufficio eventi aperto ora"
        : dot + "Ufficio chiuso · scrivici su WhatsApp";
    });
  }

  /* ---------- SALE ---------- */
  function renderSale() {
    var wrap = $("#sale-grid");
    D.sale.forEach(function (s) {
      var card = el("article", "sala reveal");
      card.innerHTML =
        '<div class="sala__media"><img src="' + s.img + '" alt="' + s.alt +
        '" width="498" height="398" loading="lazy" decoding="async"></div>' +
        '<div class="sala__body"><span class="tagline">' + s.tag + '</span>' +
        '<h3>' + s.nome + '</h3><p>' + s.descrizione + '</p></div>';
      wrap.appendChild(card);
    });
  }

  /* ---------- 18ESIMO ---------- */
  var ICONS = {
    entrata: '<path d="M4 20V5a1 1 0 0 1 1-1h8v16M9 12h.01M14 9l6-2v15l-6-2"/>',
    show:    '<path d="M12 2l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 20l-5 2.9 1.2-5.6L4 13.8l5.6-.6z"/>',
    dj:      '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>',
    allestimento: '<path d="M4 7h16M6 7v13h12V7M9 7V4h6v3"/>'
  };
  function renderDiciottesimo() {
    var wrap = $("#diciottesimo-grid");
    D.diciottesimo.elementi.forEach(function (it) {
      var card = el("div", "feature reveal");
      card.innerHTML =
        '<svg class="feature__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        (ICONS[it.icona] || "") + '</svg>' +
        '<h3>' + it.titolo + '</h3><p>' + it.testo + '</p>';
      wrap.appendChild(card);
    });
  }

  /* ---------- EVENTI ---------- */
  function renderEventi() {
    var wrap = $("#eventi-grid");
    D.eventi.forEach(function (e, i) {
      var card = el("div", "evento reveal");
      card.innerHTML = '<span class="evento__num">0' + (i + 1) + '</span>' +
        '<h3>' + e.titolo + '</h3><p>' + e.testo + '</p>';
      wrap.appendChild(card);
    });
  }

  /* ---------- GALLERY ---------- */
  function renderGallery() {
    var wrap = $("#gallery-grid");
    D.gallery.forEach(function (g) {
      var fig = el("figure", "shot reveal");
      fig.innerHTML = '<img src="' + g.img + '" alt="' + g.alt +
        '" width="498" height="398" loading="lazy" decoding="async">';
      wrap.appendChild(fig);
    });
  }

  /* ---------- FORM CONSULENZA ---------- */
  function renderTipi() {
    var sel = $("#f-tipo");
    D.tipiEvento.forEach(function (t) {
      var o = el("option"); o.value = t; o.textContent = t; sel.appendChild(o);
    });
  }
  function err(id, msg) {
    var e = $("#err-" + id);
    if (e) e.textContent = msg || "";
    var field = $("#f-" + id);
    if (field) field.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  function validaForm(v) {
    var ok = true;
    if (!v.nome || v.nome.trim().length < 2) { err("nome", "Inserisci il tuo nome."); ok = false; } else err("nome");
    if (!v.tipo) { err("tipo", "Scegli il tipo di evento."); ok = false; } else err("tipo");
    var n = parseInt(v.invitati, 10);
    if (!n || n < 1 || n > 1000) { err("invitati", "Inserisci un numero di invitati valido (1–1000)."); ok = false; } else err("invitati");
    if (!v.data) { err("data", "Scegli una data orientativa."); ok = false; }
    else {
      var today = new Date(); today.setHours(0, 0, 0, 0);
      if (new Date(v.data) < today) { err("data", "La data non può essere nel passato."); ok = false; } else err("data");
    }
    if (v.telefono && !/^[+\d][\d\s().-]{5,}$/.test(v.telefono)) { err("tel", "Numero non valido."); ok = false; } else err("tel");
    return ok;
  }
  function formatData(iso) {
    var p = iso.split("-"); return p[2] + "/" + p[1] + "/" + p[0];
  }
  function initForm() {
    var form = $("#form-consulenza");
    if (!form) return;
    var dateInput = $("#f-data");
    var today = new Date();
    dateInput.min = today.toISOString().split("T")[0]; // niente date passate

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = {
        nome: $("#f-nome").value,
        tipo: $("#f-tipo").value,
        invitati: $("#f-invitati").value,
        data: $("#f-data").value,
        telefono: $("#f-tel").value,
        note: $("#f-note").value
      };
      if (!validaForm(v)) {
        var firstErr = form.querySelector('[aria-invalid="true"]');
        if (firstErr) firstErr.focus();
        return;
      }
      var msg = "Ciao Bukumba, vorrei richiedere una consulenza per il mio evento." +
        "\n\nNome: " + v.nome +
        "\nTipo di evento: " + v.tipo +
        "\nInvitati: " + v.invitati +
        "\nData orientativa: " + formatData(v.data) +
        (v.telefono ? "\nTelefono: " + v.telefono : "") +
        (v.note ? "\nNote: " + v.note : "");
      var conferma = $("#form-conferma");
      conferma.hidden = false;
      conferma.scrollIntoView({ behavior: "smooth", block: "center" });
      window.open(waHref(msg), "_blank", "noopener");
    });
  }

  /* ---------- LINK CONTATTI / CTA WHATSAPP e TELEFONO ---------- */
  function wireContatti() {
    var waMsgGen = "Ciao Bukumba, vorrei qualche informazione per organizzare una festa.";
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = waHref(a.getAttribute("data-wa-msg") || waMsgGen);
    });
    document.querySelectorAll("[data-tel]").forEach(function (a) { a.href = telHref(); });
    document.querySelectorAll("[data-tel-text]").forEach(function (n) { n.textContent = B.telefono; });

    var ig = $("#link-ig"), fb = $("#link-fb");
    if (ig) { if (B.social.instagram) ig.href = B.social.instagram; else ig.remove(); }
    if (fb) { if (B.social.facebook) fb.href = B.social.facebook; else fb.remove(); }

    var mapFrame = $("#map-frame");
    if (mapFrame) mapFrame.src = B.indirizzo.mapsEmbed;
    document.querySelectorAll("[data-map-link]").forEach(function (a) { a.href = B.indirizzo.mapsLink; });
  }

  /* ---------- TESTI DINAMICI ---------- */
  function fillText() {
    var map = {
      "[data-hero-occhiello]": D.hero.occhiello,
      "[data-hero-titolo]": D.hero.titolo,
      "[data-hero-sottotitolo]": D.hero.sottotitolo,
      "[data-cta-primaria]": D.hero.ctaPrimaria,
      "[data-cta-secondaria]": D.hero.ctaSecondaria,
      "[data-about-titolo]": D.about.titolo,
      "[data-dic-occhiello]": D.diciottesimo.occhiello,
      "[data-dic-titolo]": D.diciottesimo.titolo,
      "[data-dic-sottotitolo]": D.diciottesimo.sottotitolo
    };
    Object.keys(map).forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (n) { n.textContent = map[sel]; });
    });
    var ap = $("#about-paragrafi");
    if (ap) D.about.paragrafi.forEach(function (p) { ap.appendChild(el("p", null, p)); });
    var an = $("#about-numeri");
    if (an) D.about.numeri.forEach(function (x) {
      an.appendChild(el("div", "stat", '<span class="stat__v">' + x.valore + '</span><span class="stat__l">' + x.etichetta + '</span>'));
    });

    // indirizzo e contatti testuali
    var ind = $("#contatti-indirizzo");
    if (ind) ind.innerHTML = B.indirizzo.via + "<br>" + B.indirizzo.cap + " " + B.indirizzo.citta + " (" + B.indirizzo.provincia + ")";
    document.querySelectorAll("[data-citta]").forEach(function (n) { n.textContent = B.citta + " (" + B.provincia + ")"; });
    document.querySelectorAll("[data-email]").forEach(function (n) { n.textContent = B.email; n.href = "mailto:" + B.email; });
    document.querySelectorAll("[data-anno]").forEach(function (n) { n.textContent = new Date().getFullYear(); });

    // orari ufficio
    var og = $("#orari-grid");
    if (og) {
      var labels = { lun: "Lunedì", mar: "Martedì", mer: "Mercoledì", gio: "Giovedì", ven: "Venerdì", sab: "Sabato", dom: "Domenica" };
      ["lun", "mar", "mer", "gio", "ven", "sab", "dom"].forEach(function (g) {
        var o = B.orariUfficio[g];
        var txt = (o && o.length === 2) ? o[0] + " – " + o[1] : "Su appuntamento";
        og.appendChild(el("div", "orario", '<span>' + labels[g] + '</span><span>' + txt + '</span>'));
      });
    }
  }

  /* ---------- NAV MOBILE ---------- */
  function initNav() {
    var toggle = $("#nav-toggle"), menu = $("#nav-menu");
    if (toggle) toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll("#nav-menu a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      });
    });
    // header ombra allo scroll
    var header = $("#site-header");
    window.addEventListener("scroll", function () {
      if (header) header.classList.toggle("scrolled", window.scrollY > 40);
    }, { passive: true });
  }

  /* ---------- REVEAL ON SCROLL ---------- */
  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    // osserva anche gli elementi aggiunti dinamicamente -> richiamato dopo i render
    window.__observeReveal = function () {
      document.querySelectorAll(".reveal:not(.in)").forEach(function (n) { io.observe(n); });
    };
    window.__observeReveal();
  }

  /* ---------- AVVIO ---------- */
  function init() {
    fillText();
    renderSale();
    renderDiciottesimo();
    renderEventi();
    renderGallery();
    renderTipi();
    wireContatti();
    initForm();
    renderStato();
    initNav();
    initReveal();
    if (window.__observeReveal) window.__observeReveal();
    setInterval(renderStato, 60000); // aggiorna lo stato ufficio ogni minuto
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
