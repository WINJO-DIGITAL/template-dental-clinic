/*!
 * app.js — renders the page from window.SITE_CONFIG and powers the
 * treatment explorer, booking wizard, FAQ accordion and mobile menu.
 * You shouldn't need to edit this file to rebrand the site.
 */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function setText(sel, val) { if (val == null) return; $$(sel).forEach(function (el) { el.textContent = val; }); }

  var ICONS = {
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    tooth: '<path d="M7 4c-2.5 0-4 2-4 4.5 0 2 .8 3.3 1.3 5 .6 2.2.6 6.5 2.4 6.5 1.6 0 1.4-4 3.3-4s1.7 4 3.3 4c1.8 0 1.8-4.3 2.4-6.5.5-1.7 1.3-3 1.3-5C20 6 18.5 4 16 4c-1.6 0-2.6.8-4 .8S8.6 4 7 4z"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
    alert: '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4.5M12 17.5v.2"/>',
    leaf: '<path d="M5 19c0-8 5-14 14-14 0 9-5 14-14 14z"/><path d="M5 19c3-4 6-7 10-9"/>',
    shield: '<path d="M12 3l7 3v5c0 5-3.3 8.3-7 10-3.7-1.7-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    badge: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 14.5h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };
  function icon(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.check) + "</svg>"; }

  var brand = C.brand || {};
  var contact = C.contact || {};
  var features = C.features || {};
  var booking = C.booking || {};

  /* ---------- Theme ---------- */
  (function theme() {
    var t = C.theme || {};
    var map = { primary: "--primary", primaryDark: "--primary-dark", background: "--bg", surface: "--surface",
      accent: "--accent", accentSoft: "--accent-soft", text: "--text", muted: "--muted",
      fontHeading: "--font-heading", fontBody: "--font-body", radius: "--radius" };
    Object.keys(map).forEach(function (k) { if (t[k]) document.documentElement.style.setProperty(map[k], t[k]); });
  })();

  /* ---------- Section switches ---------- */
  Object.keys(features).forEach(function (k) {
    if (features[k] === false) $$('[data-section="' + k + '"], [data-feature="' + k + '"]').forEach(function (el) { el.remove(); });
  });
  // Hide nav links whose section is switched off
  $$(".nav a").forEach(function (a) { var id = a.getAttribute("href"); if (id && id.charAt(0) === "#" && !$(id)) a.remove(); });

  /* ---------- Preview banner ---------- */
  var tpl = C.template || {};
  var banner = $("#preview-banner");
  if (banner && tpl.isPreview && tpl.showPreviewBanner !== false) {
    banner.textContent = tpl.previewLabel || "Template Preview — example data.";
    banner.hidden = false;
  }

  /* ---------- Brand & contact ---------- */
  setText("[data-brand-name]", brand.name);
  setText("[data-brand-short]", brand.shortName || brand.name);
  setText("[data-brand-tag]", brand.tagline);
  $$("[data-brand-mark]").forEach(function (el) {
    if (brand.logoUrl) el.innerHTML = '<img src="' + esc(brand.logoUrl) + '" alt="">';
    else if (brand.logoMark) el.textContent = brand.logoMark;
  });
  setText("[data-phone-text]", contact.phoneDisplay);
  $$("[data-phone-link]").forEach(function (a) { if (contact.phoneTel) a.href = "tel:" + contact.phoneTel; });
  setText("[data-whatsapp-text]", contact.whatsappDisplay);
  var waBase = "https://wa.me/" + (contact.whatsappIntl || "");
  function waLink(msg) { return waBase + (msg ? "?text=" + encodeURIComponent(msg) : ""); }
  $$("[data-whatsapp-link]").forEach(function (a) {
    a.href = waLink("Hello " + (brand.name || "") + ", I'd like to book an appointment.");
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- Hero ---------- */
  var hero = C.hero || {};
  ["eyebrow", "title", "titleAccent", "subtitle", "primaryCta", "secondaryCta"].forEach(function (k) { setText('[data-hero="' + k + '"]', hero[k]); });
  var rl = $("#hero-reassurances");
  if (rl) rl.innerHTML = (hero.reassurances || []).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");
  var hs = $("#hero-stats");
  if (hs) hs.innerHTML = (hero.stats || []).map(function (s) { return "<div><dt>" + esc(s.value) + "</dt><dd>" + esc(s.label) + "</dd></div>"; }).join("");

  /* ---------- Trust bar ---------- */
  var tg = $("#trust-grid");
  if (tg) tg.innerHTML = (C.trustBar || []).map(function (t) {
    return '<div class="trust-item"><span class="trust-icon">' + icon(t.icon) + '</span><div><strong>' + esc(t.title) + "</strong><span>" + esc(t.text) + "</span></div></div>";
  }).join("");

  /* ---------- Photography ---------- */
  var imgs = C.images || {};
  var heroImg = $("#hero-image");
  if (heroImg && imgs.hero && imgs.hero.src) {
    heroImg.src = imgs.hero.src;
    if (imgs.hero.alt) heroImg.alt = imgs.hero.alt;
  }
  var gal = C.gallery || {};
  ["eyebrow", "title", "intro"].forEach(function (k) { setText('[data-gallery="' + k + '"]', gal[k]); });
  setText("#gallery-note", gal.note);
  var gg = $("#gallery-grid");
  if (gg) gg.innerHTML = ((imgs.gallery) || []).map(function (g) {
    return '<figure class="gallery-item"><img src="' + esc(g.src) + '" alt="' + esc(g.alt || "") + '" loading="lazy" decoding="async">' +
      (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</figure>";
  }).join("");

  /* ---------- Nervous patients ---------- */
  var np = C.nervousPatients || {};
  ["eyebrow", "title", "text"].forEach(function (k) { setText('[data-nervous="' + k + '"]', np[k]); });
  var npl = $("#nervous-points");
  if (npl) npl.innerHTML = (np.points || []).map(function (p) { return "<li><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p></li>"; }).join("");

  /* ---------- Booking wizard state ---------- */
  var state = { treatment: "", treatmentName: "", patient: "", nervous: false, time: "" };
  var treatments = C.treatments || [];
  var cats = C.treatmentCategories || [];

  function choice(name, value, label, extraClass, small) {
    return '<label class="choice ' + (extraClass || "") + '"><input type="radio" name="' + name + '" value="' + esc(value) + '"><span class="dot" aria-hidden="true"></span><span>' + esc(label) + (small ? "<small>" + esc(small) + "</small>" : "") + "</span></label>";
  }

  var wiz;
  function buildWizard() {
    var wt = $("#wiz-treatments");
    if (!wt) return;
    var html = "";
    cats.forEach(function (c) {
      treatments.filter(function (t) { return t.category === c.id; }).forEach(function (t) {
        html += choice("treatment", t.id, t.name, "", c.label);
      });
    });
    if (booking.emergencyOption) html += choice("treatment", "emergency-pain", booking.emergencyOption, "emergency", "We'll prioritise your call");
    html += choice("treatment", "unsure", "Not sure yet — I'd like advice");
    wt.innerHTML = html;
    var wp = $("#wiz-patient");
    if (wp) wp.innerHTML = (booking.patientTypes || ["New patient", "Existing patient"]).map(function (p) { return choice("patient", p, p); }).join("");
    var wtm = $("#wiz-times");
    if (wtm) wtm.innerHTML = (booking.times || []).map(function (p) { return choice("time", p, p); }).join("");
    setText("#wiz-nervous-label", booking.nervousLabel);
    setText("#wiz-submit", booking.submitLabel);
    ["eyebrow", "title", "intro", "privacyNote", "successTitle", "successText"].forEach(function (k) { setText('[data-booking="' + k + '"]', booking[k]); });
    setText("[data-emergency-note]", contact.emergencyNote);
  }

  function selectTreatment(id) {
    state.treatment = id;
    $$('#wiz-treatments input').forEach(function (i) { i.checked = i.value === id; });
  }

  function treatmentLabel(id) {
    if (id === "emergency-pain") return booking.emergencyOption || "Emergency";
    if (id === "unsure") return "Not sure yet";
    var t = treatments.filter(function (x) { return x.id === id; })[0];
    return t ? t.name : "";
  }

  /* ---------- Treatment explorer ---------- */
  var tabsEl = $("#treatment-tabs");
  var gridEl = $("#treatment-grid");
  function renderTreatments(catId) {
    if (!gridEl) return;
    var list = treatments.filter(function (t) { return t.category === catId; });
    gridEl.classList.toggle("cols-3", list.length % 3 === 0 && list.length % 4 !== 0);
    gridEl.setAttribute("aria-labelledby", "tab-" + catId);
    gridEl.innerHTML = list.map(function (t) {
      return '<article class="t-card">' +
        '<span class="t-icon">' + icon(t.icon) + "</span>" +
        "<h3>" + esc(t.name) + "</h3>" +
        '<p class="t-summary">' + esc(t.summary) + "</p>" +
        '<ul class="t-meta">' +
          (t.duration ? "<li><b>Time</b><span>" + esc(t.duration) + "</span></li>" : "") +
          (t.comfort ? "<li><b>Comfort</b><span>" + esc(t.comfort) + "</span></li>" : "") +
          (t.priceFrom ? '<li><b>Guide</b><span class="t-price">' + esc(t.priceFrom) + " (example)</span></li>" : "") +
        "</ul>" +
        '<button type="button" class="btn btn-outline" data-enquire="' + esc(t.id) + '">Enquire About This Treatment</button>' +
      "</article>";
    }).join("");
  }
  if (tabsEl && cats.length) {
    tabsEl.innerHTML = cats.map(function (c, i) {
      return '<button type="button" class="tab" role="tab" id="tab-' + c.id + '" data-cat="' + esc(c.id) + '" aria-selected="' + (i === 0) + '" aria-controls="treatment-grid" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(c.label) + "</button>";
    }).join("");
    function activate(btn) {
      $$(".tab", tabsEl).forEach(function (b) { b.setAttribute("aria-selected", "false"); b.tabIndex = -1; });
      btn.setAttribute("aria-selected", "true"); btn.tabIndex = 0;
      renderTreatments(btn.dataset.cat);
    }
    tabsEl.addEventListener("click", function (e) { var b = e.target.closest(".tab"); if (b) activate(b); });
    tabsEl.addEventListener("keydown", function (e) {
      var tabs = $$(".tab", tabsEl); var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
      if (n === null) return;
      e.preventDefault(); n = (n + tabs.length) % tabs.length; activate(tabs[n]); tabs[n].focus();
    });
    renderTreatments(cats[0].id);
  }

  /* ---------- How it works ---------- */
  var hw = $("#how-steps");
  if (hw) hw.innerHTML = (C.howItWorks || []).map(function (s) { return "<li><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></li>"; }).join("");

  /* ---------- Clinicians ---------- */
  var team = $("#team-grid");
  if (team) team.innerHTML = (C.clinicians || []).map(function (m) {
    var photo = m.photo ? '<img src="' + esc(m.photo) + '" alt="' + esc(m.name) + '">' : "<span aria-hidden=\"true\">" + esc(m.initials || (m.name || "?").charAt(0)) + "</span>";
    return '<article class="member"><div class="member-photo">' + photo + '</div><div class="member-body">' +
      "<h3>" + esc(m.name) + '</h3><p class="role">' + esc(m.role) + "</p>" +
      (m.bio ? '<p class="bio">' + esc(m.bio) + "</p>" : "") +
      (m.focus ? '<p class="focus">Special interests: ' + esc(m.focus) + "</p>" : "") +
      (m.gdc ? '<span class="gdc">' + esc(m.gdc) + "</span>" : "") +
      "</div></article>";
  }).join("");

  /* ---------- Fees ---------- */
  var fees = C.fees || {};
  setText("#fees-note", fees.note);
  var fg = $("#fee-grid");
  if (fg) fg.innerHTML = (fees.groups || []).map(function (g) {
    return '<div class="fee-card"><h3>' + esc(g.title) + '</h3><table class="fee-table"><caption class="skip-link">' + esc(g.title) + ' fees</caption><tbody>' +
      (g.items || []).map(function (it) { return "<tr><th scope=\"row\">" + esc(it.name) + "</th><td>" + esc(it.price) + "</td></tr>"; }).join("") +
      "</tbody></table></div>";
  }).join("");

  /* ---------- Reviews ---------- */
  var rv = C.reviews || {};
  setText("#reviews-rating", rv.ratingValue ? rv.ratingValue + " out of 5" : "");
  setText("#reviews-count", rv.ratingCount ? "· " + rv.ratingCount : "");
  setText("#reviews-note", rv.note);
  var rg = $("#review-grid");
  if (rg) rg.innerHTML = (rv.items || []).map(function (r) {
    var stars = new Array((r.stars || 5) + 1).join("★");
    return '<figure class="review"><span class="stars" aria-label="' + (r.stars || 5) + ' out of 5 stars">' + stars + "</span><blockquote>“" + esc(r.text) + "”</blockquote><figcaption><strong>" + esc(r.name) + "</strong><span>" + esc(r.treatment) + "</span></figcaption></figure>";
  }).join("");

  /* ---------- Areas ---------- */
  var ar = C.areas || {};
  setText("#areas-intro", ar.intro);
  var tl = $("#town-list");
  if (tl) tl.innerHTML = (ar.towns || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");

  /* ---------- FAQ ---------- */
  var fl = $("#faq-list");
  if (fl) {
    fl.innerHTML = (C.faqs || []).map(function (f, i) {
      return '<div class="faq-item"><h3><button type="button" class="faq-q" aria-expanded="false" aria-controls="faq-a-' + i + '" id="faq-q-' + i + '"><span>' + esc(f.q) + '</span><span class="plus" aria-hidden="true"></span></button></h3>' +
        '<div class="faq-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '" hidden><p>' + esc(f.a) + "</p></div></div>";
    }).join("");
    fl.addEventListener("click", function (e) {
      var b = e.target.closest(".faq-q"); if (!b) return;
      var open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!open));
      document.getElementById(b.getAttribute("aria-controls")).hidden = open;
    });
  }

  /* ---------- Contact ---------- */
  var addr = $("#contact-address");
  if (addr) addr.innerHTML = (contact.addressLines || []).map(esc).join("<br>") +
    (contact.email ? '<br><a href="mailto:' + esc(contact.email) + '">' + esc(contact.email) + "</a>" : "");
  setText("#contact-parking", contact.parking);
  setText("#contact-access", contact.access);
  var hl = $("#hours-list");
  if (hl) hl.innerHTML = (contact.hours || []).map(function (h) { return "<div><dt>" + esc(h.day) + "</dt><dd>" + esc(h.time) + "</dd></div>"; }).join("");

  /* ---------- Footer ---------- */
  var ft = C.footer || {};
  setText("#footer-disclaimer", ft.disclaimer);
  setText("#footer-credit", (ft.credit || "") + " · © " + new Date().getFullYear());

  /* ---------- Mobile menu ---------- */
  var toggle = $("#nav-toggle"), nav = $("#nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); } });
  }

  /* ---------- Wizard logic ---------- */
  buildWizard();
  wiz = $("#wizard");
  if (wiz) {
    var steps = $$(".wizard-step", wiz);
    var total = steps.length;
    var current = 1;
    var back = $("#wiz-back"), next = $("#wiz-next"), submit = $("#wiz-submit");
    var navBox = $("#wizard-nav"), success = $("#wizard-success"), err = $("#wiz-error");

    function show(n, focus) {
      current = n;
      steps.forEach(function (s) { s.hidden = Number(s.dataset.step) !== n; });
      back.hidden = n === 1;
      next.hidden = n === total;
      submit.hidden = n !== total;
      $("#wizard-bar").style.width = (n / total * 100) + "%";
      $("#wizard-count").textContent = "Step " + n + " of " + total;
      err.hidden = true;
      if (n === total) renderSummary();
      if (focus) { var lg = steps[n - 1].querySelector("legend"); if (lg) { lg.setAttribute("tabindex", "-1"); lg.focus({ preventScroll: true }); } }
    }
    function checked(name) { var i = wiz.querySelector('input[name="' + name + '"]:checked'); return i ? i.value : ""; }
    function renderSummary() {
      state.patient = checked("patient"); state.time = checked("time");
      state.nervous = $("#wiz-nervous") ? $("#wiz-nervous").checked : false;
      var bits = [];
      if (state.treatment) bits.push(treatmentLabel(state.treatment));
      if (state.patient) bits.push(state.patient);
      if (state.nervous) bits.push("Nervous patient support");
      if (state.time) bits.push("Prefers: " + state.time);
      $("#wiz-summary").innerHTML = bits.map(function (b) { return "<span>" + esc(b) + "</span>"; }).join("");
    }
    function validateStep() {
      if (current === 1 && !checked("treatment")) return "Please choose what you'd like help with, or pick 'Not sure yet'.";
      if (current === 2 && !checked("patient")) return "Please tell us if you're a new or existing patient.";
      if (current === 4 && !checked("time")) return "Please choose a preferred time of day.";
      return "";
    }
    function showError(msg) { err.textContent = msg; err.hidden = false; }

    next.addEventListener("click", function () {
      var msg = validateStep();
      if (msg) { showError(msg); return; }
      if (current === 1) state.treatment = checked("treatment");
      show(Math.min(total, current + 1), true);
    });
    back.addEventListener("click", function () { show(Math.max(1, current - 1), true); });
    // Auto-advance on choice for steps 1, 2 and 4 (small, friendly touch)
    wiz.addEventListener("change", function (e) {
      if (e.target.type !== "radio") return;
      err.hidden = true;
      if (e.target.name === "treatment") state.treatment = e.target.value;
    });

    function summaryText() {
      var lines = [
        "Consultation request — " + (brand.name || ""),
        "Treatment: " + (treatmentLabel(state.treatment) || "Not specified"),
        "Patient: " + (state.patient || "Not specified"),
        "Nervous patient support: " + (state.nervous ? "Yes" : "No"),
        "Preferred time: " + (state.time || "Any time"),
        "Name: " + $("#wiz-name").value.trim(),
        "Phone: " + $("#wiz-phone").value.trim()
      ];
      if ($("#wiz-email").value.trim()) lines.push("Email: " + $("#wiz-email").value.trim());
      if ($("#wiz-notes").value.trim()) lines.push("Notes: " + $("#wiz-notes").value.trim());
      if ($("#wiz-wa") && $("#wiz-wa").checked) lines.push("Happy to be contacted on WhatsApp: Yes");
      return lines.join("\n");
    }

    wiz.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#wiz-name"), phone = $("#wiz-phone");
      [name, phone].forEach(function (f) { f.removeAttribute("aria-invalid"); });
      if (!name.value.trim()) { name.setAttribute("aria-invalid", "true"); showError("Please enter your name."); name.focus(); return; }
      if (phone.value.replace(/\D/g, "").length < 10) { phone.setAttribute("aria-invalid", "true"); showError("Please enter a valid phone number."); phone.focus(); return; }
      renderSummary();
      var txt = summaryText();
      var payload = {
        treatment: treatmentLabel(state.treatment) || "Not specified",
        patientType: state.patient || "Not specified",
        nervous: !!state.nervous,
        preferredTime: state.time || "Any time",
        name: name.value.trim(),
        phone: phone.value.trim(),
        email: $("#wiz-email").value.trim(),
        notes: $("#wiz-notes").value.trim(),
        whatsappOk: !!( $("#wiz-wa") && $("#wiz-wa").checked ),
        _hp: $("#wiz-hp") ? $("#wiz-hp").value : "",
        clinic: brand.name || "",
        page: location.href
      };
      $("#success-summary").textContent = txt;
      var sw = $("#success-whatsapp");
      if (sw) sw.href = waLink(txt);

      function finish(mode) {
        var demo = mode === "demo";
        setText('[data-booking="successTitle"]', demo ? (booking.demoSuccessTitle || booking.successTitle) : booking.successTitle);
        setText('[data-booking="successText"]', demo ? (booking.demoSuccessText || booking.successText) : booking.successText);
        steps.forEach(function (s) { s.hidden = true; });
        navBox.hidden = true;
        $(".wizard-progress", wiz).hidden = true;
        $("#wizard-count").hidden = true;
        success.hidden = false;
        success.focus({ preventScroll: true });
      }

      submit.disabled = true;
      var originalLabel = submit.textContent;
      submit.textContent = "Sending…";
      fetch(booking.endpoint || "/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (data) { return { ok: r.ok, data: data }; });
      }).then(function (res) {
        if (res.ok && res.data && res.data.ok) { finish(res.data.mode || "live"); return; }
        showError((res.data && res.data.error) || booking.errorText || "Sorry, we couldn't send your request. Please call us instead.");
      }).catch(function () {
        // Network failure or opened as a local file: offer phone / WhatsApp rather than losing the enquiry.
        showError(booking.errorText || "Sorry, we couldn't send your request. Please call us instead.");
      }).then(function () {
        submit.disabled = false;
        submit.textContent = originalLabel;
      });
    });

    $("#wizard-reset").addEventListener("click", function () {
      wiz.reset();
      state = { treatment: "", treatmentName: "", patient: "", nervous: false, time: "" };
      success.hidden = true; navBox.hidden = false;
      $(".wizard-progress", wiz).hidden = false; $("#wizard-count").hidden = false;
      show(1, true);
    });

    // "Enquire About This Treatment" → pre-select and jump to the wizard
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-enquire]");
      if (!b) return;
      selectTreatment(b.dataset.enquire);
      success.hidden = true; navBox.hidden = false;
      show(2);
      var target = $("#book"); if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Emergency CTA → pre-select emergency
    $$("[data-emergency]").forEach(function (a) {
      a.addEventListener("click", function () {
        selectTreatment("emergency-pain");
        if (!success.hidden) return;
        show(2);
      });
    });
    var nc = $("[data-nervous-cta]");
    if (nc) nc.addEventListener("click", function () { if ($("#wiz-nervous")) $("#wiz-nervous").checked = true; });

    show(1);
  }
})();
