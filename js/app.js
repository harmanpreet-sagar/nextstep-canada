/* NextStep Canada – high-fidelity prototype
 * Plain JavaScript single-page app with hash routing (#/route).
 * State is kept in memory and saved to localStorage so the demo survives a refresh.
 */
(function () {
  "use strict";

  /* ---------------- State ---------------- */
  const STORE_KEY = "nextstep-canada-v1";
  const files = {}; // uploaded File objects (memory), keyed by document id
  const FILE_KEY = "nextstep-canada-files"; // small uploads kept as data URLs so preview survives a refresh
  function storedFiles() { try { return JSON.parse(localStorage.getItem(FILE_KEY) || "{}"); } catch (e) { return {}; } }
  function storeFile(id, dataUrl) {
    const all = storedFiles();
    if (dataUrl) all[id] = dataUrl; else delete all[id];
    try { localStorage.setItem(FILE_KEY, JSON.stringify(all)); return true; } catch (e) { return false; }
  }

  function defaultState() {
    return {
      lang: "en",
      signedIn: false,
      user: null,
      profile: null,
      docs: {}, // id -> { fileName, date, sample, type }
      assessment: "none", // none | review | ready
      submittedAt: null,
      plan: {}, // stepId -> { status, due }
      notif: { email: true, sms: false, app: true, phone: "", evReq: true, evFees: true, evDue: true, remind: "14" },
      dismissed: [],
      readNotifs: [],
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) { /* storage unavailable */ }
    return defaultState();
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  /* ---------------- Helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t(key, vars) {
    let s = (STRINGS[state.lang] && STRINGS[state.lang][key]) ?? STRINGS.en[key] ?? key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.replace("{" + k + "}", vars[k]); });
    if (s.indexOf("{") > -1 && typeof PATHWAYS !== "undefined") {
      const pw = PW();
      s = s.replace(/\{reg\}/g, L(pw.reg)).replace(/\{goal\}/g, L(pw.goal)).replace(/\{prof\}/g, L(pw.label));
    }
    return s;
  }
  const C = () => (state.lang === "fr" ? "\u00a0:" : ":"); // French puts a space before the colon
  const L = (obj) => (obj ? obj[state.lang] ?? obj.en : "");
  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function fmtDate(iso) {
    if (!iso) return "";
    const d = new Date(iso.length === 10 ? iso + "T12:00:00" : iso);
    const m = t("months")[d.getMonth()];
    return state.lang === "fr" ? `${d.getDate()} ${m} ${d.getFullYear()}` : `${m} ${d.getDate()}, ${d.getFullYear()}`;
  }
  function money(n) {
    const s = n.toLocaleString(state.lang === "fr" ? "fr-CA" : "en-CA");
    return state.lang === "fr" ? `${s} $` : `$${s}`;
  }
  function todayISO() { return new Date().toISOString().slice(0, 10); }
  /* Current pathway (profession) */
  let PW_OVERRIDE = null; // used while rendering a shared plan or the public preview
  function PW(id) { return PATHWAYS[id || PW_OVERRIDE || (state.profile && state.profile.profession) || "rn"] || PATHWAYS.rn; }
  function profLabel(id) { return L(PW(id).label); }
  function regShort(id) { return L(PW(id).reg); }
  function forText(id, country) {
    const c = country || (state.profile && state.profile.country);
    return `${profLabel(id)} · Ontario${c ? " · " + t("trainedIn") + " " + opt("country", c) : ""}`;
  }
  function opt(list, v) { const o = OPTIONS[list].find((x) => x.v === v); return o ? o[state.lang] : ""; }
  function initials(name) { return (name || "?").split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase(); }
  function firstName() { return (state.user && state.user.name.split(" ")[0]) || ""; }

  /* ---------------- Icons ---------------- */
  const I = {
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    alert: '<svg viewBox="0 0 24 24"><path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5M12 18h.01"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5h.01"/></svg>',
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6v.6M12 17h.01"/></svg>',
    ext: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    file: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    fileOk: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/><path d="M14 3v5h5M9 14.5l2 2 4-4"/></svg>',
    upload: '<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.8 0 3.4-.5 4.8-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" class="chev"><path d="M9 6l6 6-6 6"/></svg>',
    chevD: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    bell: '<svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3 2"/></svg>',
    loader: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9"/></svg>',
    share: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.5M8.2 13.2l7.6 4.5"/></svg>',
    print: '<svg viewBox="0 0 24 24"><path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2"/><path d="M6 14h12v7H6z"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    flag: '<svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
    trend: '<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
    logout: '<svg viewBox="0 0 24 24"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  };

  function logoSvg() {
    return '<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true" style="stroke:none"><rect width="32" height="32" rx="8" fill="#0b5d5b"/><path d="M8 22h5v-5h5v-5h6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="12" r="2.6" fill="#f2994a"/></svg>';
  }

  /* ---------------- Shared UI pieces ---------------- */
  function sourceHtml(key, opts = {}) {
    const s = SOURCES[key];
    if (!s) return "";
    return `<div class="source">
      <a href="${s.url}" target="_blank" rel="noopener">${I.ext}${esc(opts.short ? s.org : L(s.name))}<span class="sr-only"> (opens in a new tab)</span></a>
      <span>${t("lastChecked")} ${fmtDate(LAST_CHECKED)}</span>
    </div>`;
  }
  function verifiedBadge(ok) {
    return ok
      ? `<span class="badge badge-ok" title="${esc(t("confirmedTip"))}">${I.shield}${t("confirmed")}</span>`
      : `<span class="badge badge-check" title="${esc(t("unconfirmedTip"))}">${I.help}${t("checkWithCno")}</span>`;
  }
  function resultPill(r) {
    if (r === "met") return `<span class="pill pill-met">${I.check}${t("met")}</span>`;
    if (r === "action") return `<span class="pill pill-action">${I.flag}${t("action")}</span>`;
    return `<span class="pill pill-confirm">${I.help}${t("toConfirm")}</span>`;
  }
  function backBtn(href, label) {
    return `<a class="btn btn-secondary" href="${href}">${I.arrowL}${esc(label || t("back"))}</a>`;
  }

  const FLOW = [
    { key: "stepProfile", route: "profile" },
    { key: "stepDocs", route: "documents" },
    { key: "stepReview", route: "status" },
    { key: "stepReport", route: "report" },
    { key: "stepPlan", route: "plan" },
  ];
  function maxReachable() {
    if (!state.profile) return 0;
    if (state.assessment === "none") return 1;
    if (state.assessment === "review") return 2;
    return 4;
  }
  function stepper(current, profileDone) {
    const reach = maxReachable();
    return `<p class="step-mobile">${t("stepOf", { n: current + 1 })} · ${t(FLOW[current].key)}</p>
    <ol class="stepper" aria-label="${t("progress")}">
      ${FLOW.map((f, i) => {
        const isDone = i < current || (profileDone && i === 0);
        const cls = isDone ? "done" : i === current ? "current" : "";
        const inner = `<span class="circle">${isDone ? I.check : i + 1}</span><span class="lbl">${t(f.key)}</span>`;
        const link = i <= reach && i !== current;
        return `<li class="${cls}" ${i === current ? 'aria-current="step"' : ""}>${link ? `<a href="#/${f.route}">${inner}</a>` : inner}</li>`;
      }).join("")}
    </ol>`;
  }

  /* ---------------- Notifications (in-app) ---------------- */
  function notifItems() {
    if (!state.signedIn) return [];
    const items = [];
    if (state.assessment === "ready") {
      items.push({ id: "report-ready", title: t("statusReadyTitle"), body: t("statusReadyLead", { name: firstName() }), date: state.submittedAt, href: "#/report" });
    }
    const c = PW().changes[0];
    if (state.assessment !== "none" && c) {
      items.push({ id: c.id, title: L(c.title), body: L(c.summary), date: c.date, href: "#/plan?focus=" + c.stepId });
    }
    return items;
  }
  function unreadCount() { return state.notif.app ? notifItems().filter((n) => !state.readNotifs.includes(n.id)).length : 0; }

  /* ---------------- Header & footer ---------------- */
  function renderHeader(route) {
    const signed = state.signedIn;
    const assessHref = state.assessment === "ready" ? "#/report" : state.assessment === "review" ? "#/status" : state.profile ? "#/documents" : "#/profile";
    const cur = (r) => (r.includes(route) ? 'aria-current="page"' : "");
    const nav = signed
      ? `<a href="${assessHref}" ${cur(["profile", "documents", "status", "report"])}>${t("navAssessment")}</a>
         <a href="#/plan" ${cur(["plan", "share"])}>${t("navPlan")}</a>
         <a href="#/help" ${cur(["help"])}>${t("navHelp")}</a>`
      : `<a href="#/help" ${cur(["help"])}>${t("navHelp")}</a>`;
    const unread = unreadCount();
    const notifs = state.notif.app ? notifItems() : [];
    $("#site-header").innerHTML = `
      <div class="container header-inner">
        <a class="brand" href="#/" aria-label="NextStep Canada – ${t("home")}">${logoSvg()}<span class="brand-name">NextStep <span>Canada</span></span></a>
        <nav class="main-nav" id="main-nav" aria-label="${t("menu")}">${nav}</nav>
        <div class="header-tools">
          <div class="lang-toggle head-lang" role="group" aria-label="${t("langLabel")}">
            <button type="button" data-action="lang" data-lang="en" aria-pressed="${state.lang === "en"}" lang="en">EN</button>
            <button type="button" data-action="lang" data-lang="fr" aria-pressed="${state.lang === "fr"}" lang="fr">FR</button>
          </div>
          ${signed ? `
          <div class="menu-wrap">
            <button type="button" class="icon-btn" data-action="toggle-menu" data-menu="notif-menu" aria-haspopup="true" aria-expanded="false" aria-label="${t("notifications")}${unread ? ` (${unread})` : ""}">${I.bell}${unread ? '<span class="dot"></span>' : ""}</button>
            <div class="dropdown notif-panel" id="notif-menu">
              <div class="dd-head"><strong>${t("notifications")}</strong></div>
              ${notifs.length ? notifs.map((n) => `
                <div class="notif-item">
                  <strong>${esc(n.title)}</strong>
                  <p>${esc(n.body)}</p>
                  <div class="when">${fmtDate(n.date)} · <a href="${n.href}" data-action="read-notif" data-id="${n.id}">${n.id === "report-ready" ? t("viewReport") : t("viewPlan")}</a></div>
                </div>`).join("") : `<p class="notif-item muted">${state.notif.app ? t("noNotifs") : ""}</p>`}
              <a href="#/settings" class="small">${t("notifLink")}</a>
            </div>
          </div>
          <div class="menu-wrap">
            <button type="button" class="avatar" data-action="toggle-menu" data-menu="acct-menu" aria-haspopup="true" aria-expanded="false" aria-label="${t("account")}${C()} ${esc(state.user.name)}">${initials(state.user.name)}</button>
            <div class="dropdown" id="acct-menu">
              <div class="dd-head"><strong>${esc(state.user.name)}</strong><span class="small muted">${esc(state.user.email)}</span></div>
              <a href="#/profile">${I.user}${t("profileLink")}</a>
              <a href="#/settings">${I.bell}${t("notifLink")}</a>
              <button type="button" class="dd-item" data-action="signout">${I.logout}${t("signOut")}</button>
            </div>
          </div>` : `<a class="btn btn-secondary btn-sm signin-btn" href="#/signin">${t("signIn")}</a>`}
          <button type="button" class="icon-btn menu-toggle" data-action="toggle-nav" aria-controls="main-nav" aria-expanded="false" aria-label="${t("menu")}">${I.menu}</button>
        </div>
      </div>`;
    $("#main-nav").insertAdjacentHTML("beforeend", `<div class="lang-toggle nav-lang" role="group" aria-label="${t("langLabel")}">
            <button type="button" data-action="lang" data-lang="en" aria-pressed="${state.lang === "en"}" lang="en">English</button>
            <button type="button" data-action="lang" data-lang="fr" aria-pressed="${state.lang === "fr"}" lang="fr">Français</button></div>`);
    if (!signed) {
      // put sign in inside mobile nav too
      $("#main-nav").insertAdjacentHTML("beforeend", `<a href="#/signin" class="mobile-only">${t("signIn")}</a>`);
    }
  }

  function renderFooter() {
    $("#site-footer").innerHTML = `
      <div class="container footer-inner" style="padding-left:20px;padding-right:20px">
        <div>
          <div style="color:#fff;font-weight:600;margin-bottom:4px">NextStep Canada</div>
          <div>${t("disclaimer")}</div>
          <div style="opacity:.75;margin-top:4px">${t("footerNote")}</div>
        </div>
        <div style="display:flex;gap:16px;flex-wrap:wrap">
          <a href="#/help">${t("navHelp")}</a>
          <button type="button" class="link-btn" data-action="reset">${t("resetDemo")}</button>
        </div>
      </div>`;
  }

  /* ---------------- Views ---------------- */
  const views = {};

  views.home = () => {
    const sample = PATHWAYS.rn.steps.slice(0, 4);
    return `
    <section class="hero">
      <div class="container hero-inner">
        <div>
          <h1>${t("heroTitle")}</h1>
          <p class="lead">${t("heroLead")}</p>
          <div class="actions">
            <a class="btn btn-primary btn-lg" href="${state.signedIn ? (state.profile ? "#/documents" : "#/profile") : "#/register"}">${t("startCta")}${I.arrowR}</a>
            <a class="btn btn-secondary btn-lg" href="#/pathway">${t("previewSteps")}</a>
          </div>
          <p class="hero-note">${I.info}${t("currentNote")}</p>
        </div>
        <div class="hero-card" aria-hidden="true">
          <h3>${t("exampleLabel")}${C()} ${esc(profLabel("rn"))} · Ontario</h3>
          ${sample.map((s, i) => `<div class="mini-step"><span class="num ${i === 0 ? "done" : ""}">${i === 0 ? "✓" : i + 1}</span><span>${esc(L(s.title))}</span><span class="amt">${s.cost ? money(s.cost) : s.cost === 0 ? "—" : "…"}</span></div>`).join("")}
        </div>
      </div>
    </section>
    <section class="section container">
      <h2>${t("howTitle")}</h2>
      <div class="grid-4">
        ${[1, 2, 3, 4].map((n) => `<div class="how-card"><div class="num">${n}</div><h3>${t("how" + n + "t")}</h3><p>${t("how" + n + "d")}</p></div>`).join("")}
      </div>
    </section>
    <section class="section container" style="padding-bottom:56px">
      <h2>${t("trustTitle")}</h2>
      <div class="trust">
        <div class="trust-item">${I.ext}<span>${t("trust1")}</span></div>
        <div class="trust-item">${I.calendar}<span>${t("trust2")}</span></div>
        <div class="trust-item">${I.bell}<span>${t("trust3")}</span></div>
      </div>
    </section>`;
  };

  function beforeYouBegin() {
    return `<aside class="aside-card">
      <h2>${t("beforeTitle")}</h2>
      <p class="small">${t("beforeLead")}</p>
      <ul class="small">${state.profile
        ? PW().docs.map((d) => `<li>${esc(L(d.name))}${d.required ? "" : ` <span class="muted">(${t("optional").toLowerCase()})</span>`}</li>`).join("")
        : ["genDoc1", "genDoc2", "genDoc3", "genDoc4", "genDoc5"].map((k) => `<li>${t(k)}</li>`).join("")}</ul>
    </aside>`;
  }

  views.register = () => `
    <div class="container page">
      <div class="grid-2">
        <div class="card">
          <div class="page-head"><h1>${t("createTitle")}</h1><p>${t("createLead")}</p></div>
          <form id="register-form" novalidate>
            <div class="field"><label for="r-name">${t("fullName")}</label><input id="r-name" type="text" autocomplete="name" required></div>
            <div class="field"><label for="r-email">${t("email")}</label><input id="r-email" type="email" autocomplete="email" required></div>
            <div class="field"><label for="r-pass">${t("password")}</label><p class="hint" id="r-pass-hint">${t("passwordHint")}</p><div class="pw-wrap"><input id="r-pass" type="password" autocomplete="new-password" aria-describedby="r-pass-hint" required><button type="button" class="pw-toggle" data-action="toggle-pw" data-target="r-pass" aria-pressed="false" aria-label="${t("showPw")}">${I.eye}<span>${t("show")}</span></button></div></div>
            <div class="field"><label class="check"><input id="r-agree" type="checkbox"> <span>${t("agree")}</span></label></div>
            <div class="actions">
              ${backBtn("#/")}
              <button class="btn btn-primary" type="submit">${t("createBtn")}${I.arrowR}</button>
            </div>
            <div class="demo-box" style="margin-top:20px"><span>${t("demoRegNote")}</span><button type="button" class="btn btn-secondary btn-sm" data-action="demo-register">${t("demoFillReg")}</button></div>
            <p class="small" style="margin-top:16px">${t("alreadyReg")} <a href="#/signin">${t("signIn")}</a></p>
          </form>
        </div>
        ${beforeYouBegin()}
      </div>
    </div>`;

  views.signin = (q) => `
    <div class="container page">
      <div class="grid-2">
        <div class="card">
          <div class="page-head"><h1>${t("signInTitle")}</h1><p>${t("signInLead")}</p></div>
          ${q.need ? `<div class="alert alert-info" role="alert">${I.info}<p>${t("needSignIn")}</p></div>` : ""}
          <form id="signin-form" novalidate>
            <div class="field"><label for="s-email">${t("email")}</label><input id="s-email" type="email" autocomplete="email" required></div>
            <div class="field"><label for="s-pass">${t("password")}</label><div class="pw-wrap"><input id="s-pass" type="password" autocomplete="current-password" required><button type="button" class="pw-toggle" data-action="toggle-pw" data-target="s-pass" aria-pressed="false" aria-label="${t("showPw")}">${I.eye}<span>${t("show")}</span></button></div></div>
            <label class="check"><input type="checkbox" checked> <span>${t("keepSigned")}</span></label>
            <div class="actions">
              ${backBtn("#/")}
              <button class="btn btn-primary" type="submit">${t("signIn")}${I.arrowR}</button>
            </div>
            <div class="demo-box" style="margin-top:20px"><span>${t("demoNote")}</span><button type="button" class="btn btn-secondary btn-sm" data-action="demo-fill">${t("demoFill")}</button></div>
            <p class="small" style="margin-top:16px">${t("noAccount")} <a href="#/register">${t("registerNow")}</a></p>
          </form>
        </div>
        ${beforeYouBegin()}
      </div>
    </div>`;

  function profOptions() {
    const sup = Object.values(PATHWAYS).map((p) => `<option value="${esc(L(p.label))}"></option>`).join("");
    const soon = COMING_SOON.map((c) => `<option value="${esc(L(c))} – ${esc(t("comingSoon"))}"></option>`).join("");
    return sup + soon;
  }
  function matchProfession(text) {
    const v = (text || "").trim().toLowerCase();
    if (!v) return { status: "empty" };
    for (const p of Object.values(PATHWAYS)) {
      if ([p.label.en, p.label.fr].some((x) => x.toLowerCase() === v)) return { status: "ok", id: p.id };
    }
    const soon = COMING_SOON.find((c) => [c.en, c.fr].some((x) => v.startsWith(x.toLowerCase())));
    if (soon) return { status: "soon", name: L(soon) };
    return { status: "unknown" };
  }
  function doneChecks(pid, done) {
    return PATHWAYS[pid].steps.map((s) => `<label class="check"><input type="checkbox" name="done" value="${s.id}" ${done.includes(s.id) ? "checked" : ""}> <span>${esc(L(s.title))}</span></label>`).join("");
  }

  views.profile = () => {
    const p = state.profile || {};
    const pid = p.profession && PATHWAYS[p.profession] ? p.profession : null;
    const countrySel = `<select id="p-country" name="country" required><option value="">${t("choose")}</option>${OPTIONS.country.map((o) => `<option value="${o.v}" ${p.country === o.v ? "selected" : ""}>${esc(o[state.lang])}</option>`).join("")}</select>`;
    const provSel = `<select id="p-province" name="province" aria-describedby="prov-hint">${OPTIONS.province.map((o) => o.v === "on"
      ? `<option value="on" selected>${esc(o[state.lang])}</option>`
      : `<option value="${o.v}" disabled>${esc(o[state.lang])} – ${esc(t("comingSoon"))}</option>`).join("")}</select>`;
    return `
    <div class="container page narrow">
      ${stepper(0)}
      <div class="card">
        <div class="page-head"><h1>${t("profileTitle")}</h1><p>${t("profileLead")}</p></div>
        <form id="profile-form" novalidate>
          <div class="field">
            <label for="p-profession">${t("profession")}</label>
            <p class="hint" id="prof-hint">${t("professionHint")}</p>
            <div class="search-wrap">${I.search}<input id="p-profession" name="profession" type="text" list="prof-list" autocomplete="off" aria-describedby="prof-hint" placeholder="${esc(t("professionPh"))}" value="${pid ? esc(profLabel(pid)) : ""}"></div>
            <datalist id="prof-list">${profOptions()}</datalist>
            <div class="prof-chips" role="group" aria-label="${esc(t("available"))}"><span class="small muted">${t("available")}${C()}</span>
              ${Object.values(PATHWAYS).map((x) => `<button type="button" class="chip" data-action="pick-prof" data-prof="${x.id}" aria-pressed="${pid === x.id}">${esc(L(x.label))}</button>`).join("")}</div>
          </div>
          <div id="prof-msg"></div>
          <div class="form-row">
            <div class="field"><label for="p-country">${t("country")}</label>${countrySel}</div>
            <div class="field"><label for="p-province">${t("province")}</label>${provSel}<p class="hint small" id="prov-hint" style="margin-top:6px">${t("ontarioOnly")}</p></div>
          </div>
          <div class="form-row">
            <fieldset><legend>${t("location")}</legend>
              <div class="radio-row">
                <label class="radio-card"><input type="radio" name="location" value="canada" ${p.location !== "outside" ? "checked" : ""}> ${t("inCanada")}</label>
                <label class="radio-card"><input type="radio" name="location" value="outside" ${p.location === "outside" ? "checked" : ""}> ${t("outside")}</label>
              </div>
            </fieldset>
            <div class="field"><label for="p-year">${t("yearLicensed")} <span class="muted small">(${t("optional").toLowerCase()})</span></label><input id="p-year" name="yearLicensed" type="number" min="1960" max="2026" inputmode="numeric" value="${esc(p.yearLicensed || "")}"></div>
          </div>
          <fieldset id="done-set" ${pid ? "" : "hidden"}><legend>${t("doneTitle")}</legend><p class="hint small muted">${t("doneHint")}</p>
            <div id="done-list">${pid ? doneChecks(pid, p.done || []) : ""}</div>
          </fieldset>
          ${state.assessment !== "none" ? `<p class="small muted">${I.info} ${t("profChangeNote")}</p>` : ""}
          <div class="actions">
            ${backBtn(state.assessment !== "none" ? "#/plan" : "#/")}
            <span class="spacer"></span>
            <button class="btn btn-primary" type="submit">${t("saveContinue")}${I.arrowR}</button>
          </div>
        </form>
      </div>
    </div>`;
  };

  views.documents = () => {
    const req = PW().docs.filter((d) => d.required);
    const doneReq = req.filter((d) => state.docs[d.id]).length;
    const pct = Math.round((doneReq / req.length) * 100);
    return `
    <div class="container page">
      ${stepper(1)}
      <div class="page-head"><h1>${t("docsTitle")}</h1><p>${t("docsLead")}</p></div>
      <div class="alert alert-info">${I.info}<p>${t("docsOfficialNote")}</p></div>
      <div class="progress-line"><span id="doc-count">${t("uploadedCount", { n: doneReq, total: req.length })}</span><div class="bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
        <button type="button" class="btn btn-ghost btn-sm no-print" data-action="sample-all">${t("useSampleAll")}</button></div>
      <div id="doc-error"></div>
      <div class="doc-list">
        ${PW().docs.map((d) => docCard(d)).join("")}
      </div>
      <p class="small muted" style="margin-top:12px">${t("formats")}</p>
      <div class="actions">
        ${backBtn("#/profile")}
        <span class="spacer"></span>
        <button type="button" class="btn btn-secondary" data-action="save-exit">${t("saveExit")}</button>
        <button type="button" class="btn btn-primary" data-action="submit-docs">${t("submitAssess")}${I.arrowR}</button>
      </div>
    </div>`;
  };

  function docCard(d) {
    const up = state.docs[d.id];
    return `
    <div class="doc ${up ? "is-done" : ""}" id="doc-${d.id}">
      <div class="doc-main">
        <div class="doc-icon">${up ? I.fileOk : I.file}</div>
        <div class="doc-info">
          <h3>${esc(L(d.name))} <span class="tag ${d.required ? "tag-req" : ""}">${d.required ? t("required") : t("optional")}</span></h3>
          ${up
            ? `<p class="doc-status ok">${I.check} ${t("uploadedOn", { date: fmtDate(up.date) })} · ${esc(up.fileName)}</p>`
            : `<p class="doc-status">${t("notUploaded")} · <button type="button" class="link-btn small" data-action="sample" data-doc="${d.id}">${t("useSample")}</button></p>`}
        </div>
        <div class="doc-actions">
          ${up ? `<button type="button" class="btn btn-secondary btn-sm" data-action="preview" data-doc="${d.id}">${I.eye}${t("preview")}</button>` : ""}
          <label class="btn ${up ? "btn-secondary" : "btn-primary"} btn-sm" for="file-${d.id}">${I.upload}${up ? t("replace") : t("upload")}<span class="sr-only">: ${esc(L(d.name))}</span></label>
          <input class="file-input" type="file" id="file-${d.id}" data-doc="${d.id}" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png">
        </div>
      </div>
      <details>
        <summary>${I.chevR}${t("whatIsThis")}</summary>
        <div class="doc-help">
          <p>${esc(L(d.what))}</p>
          <div class="example">${esc(L(d.example))}</div>
          <div class="official">${I.info}<div><strong>${t("forCno")}${C()}</strong> ${esc(L(d.officialRoute))}</div></div>
          ${sourceHtml(d.source)}
        </div>
      </details>
    </div>`;
  }

  views.status = () => {
    const ready = state.assessment === "ready";
    const sub = fmtDate(state.submittedAt);
    return `
    <div class="container page narrow">
      ${stepper(ready ? 3 : 2)}
      <div class="card">
        <div class="status-hero">
          <div class="big-icon ${ready ? "ready" : ""}">${ready ? I.check : I.clock}</div>
          <div><h1 style="margin:0">${ready ? t("statusReadyTitle") : t("statusTitle")}</h1>
          <p class="muted" style="margin:4px 0 0">${ready ? t("statusReadyLead", { name: firstName() }) : t("statusLead", { name: firstName() })}</p></div>
        </div>
        <h2 style="margin-top:28px">${t("progress")}</h2>
        <ol class="timeline">
          <li class="done"><span class="t-icon">${I.check}</span><div><h3>${t("s1")}</h3><p>${t("s1d", { date: sub })}</p></div></li>
          <li class="${ready ? "done" : "current"}"><span class="t-icon">${ready ? I.check : I.loader}</span><div><h3>${t("s2")}</h3><p>${t("s2d")}</p></div></li>
          <li class="${ready ? "done" : ""}"><span class="t-icon">${ready ? I.check : "3"}</span><div><h3>${t("s3")}</h3><p>${t("s3d")} · <a href="#/settings">${t("changeNotif")}</a></p></div></li>
        </ol>
        ${ready ? "" : `<div class="demo-box" style="margin-top:24px"><span>${I.info} ${t("demoWait")}</span><button type="button" class="btn btn-secondary btn-sm" data-action="skip-ahead">${t("skipAhead")}</button></div>`}
        <div class="actions">
          ${backBtn("#/documents", t("backDocs"))}
          <span class="spacer"></span>
          ${ready ? `<a class="btn btn-primary" href="#/report">${t("viewReport")}${I.arrowR}</a>` : ""}
        </div>
      </div>
    </div>`;
  };

  let reportFilter = "all";
  views.report = () => {
    const counts = { met: 0, action: 0, confirm: 0 };
    PW().reqs.forEach((r) => counts[r.result]++);
    const rows = PW().reqs.filter((r) => reportFilter === "all" || r.result === reportFilter);
    const statBtn = (k, label, icon) => `<button type="button" class="stat ${k}" data-action="filter" data-filter="${k}" aria-pressed="${reportFilter === k}"><span class="ic">${icon}</span><span><span class="n">${counts[k]}</span><br><span class="small">${label}</span></span></button>`;
    return `
    <div class="container page">
      ${stepper(3)}
      <div class="print-only"><strong>NextStep Canada</strong> – ${esc(state.user.name)} – ${fmtDate(todayISO())}</div>
      <div class="page-head"><h1>${t("reportTitle")}</h1><p>${t("reportLead")}</p></div>
      <div class="grid-3 stats">
        ${statBtn("met", t("summaryMet"), I.check)}
        ${statBtn("action", t("summaryAction"), I.flag)}
        ${statBtn("confirm", t("summaryConfirm"), I.help)}
      </div>
      <div class="chips" role="group" aria-label="${t("filterLabel")}">
        <span class="label">${t("filterLabel")}${C()}</span>
        ${[["all", t("all")], ["met", t("met")], ["action", t("action")], ["confirm", t("toConfirm")]].map(([k, l]) => `<button type="button" class="chip" data-action="filter" data-filter="${k}" aria-pressed="${reportFilter === k}">${l}</button>`).join("")}
      </div>
      ${rows.length ? `
      <table class="req-table">
        <caption class="sr-only">${t("reportTitle")}</caption>
        <thead><tr><th scope="col">${t("colReq")}</th><th scope="col">${t("colResult")}</th><th scope="col">${t("colMeaning")}</th><th scope="col">${t("colSource")}</th></tr></thead>
        <tbody>
          ${rows.map((r) => `
          <tr>
            <td class="req-name" data-label="${t("colReq")}">${esc(L(r.name))}</td>
            <td class="req-result" data-label="${t("colResult")}">${resultPill(r.result)}</td>
            <td data-label="${t("colMeaning")}">${esc(L(r.meaning))}</td>
            <td class="req-src" data-label="${t("colSource")}">${verifiedBadge(r.verified)}${sourceHtml(r.source, { short: true })}</td>
          </tr>`).join("")}
        </tbody>
      </table>` : `<p class="card muted">${t("noneMatch")}</p>`}
      <div class="alert alert-warn" style="margin-top:20px">${I.alert}<p>${t("disclaimer")}</p></div>
      <div class="actions">
        ${backBtn("#/status", t("backStatus"))}
        <span class="spacer"></span>
        <button type="button" class="btn btn-secondary" data-action="print">${I.print}${t("download")}</button>
        <a class="btn btn-primary" href="#/plan">${t("buildPlan")}${I.arrowR}</a>
      </div>
    </div>`;
  };

  function stepStatus(id) { return (state.plan[id] && state.plan[id].status) || "not"; }
  function planCounts() {
    const done = PW().steps.filter((s) => stepStatus(s.id) === "done").length;
    return { done, total: PW().steps.length };
  }
  function knownTotal() { return PW().steps.reduce((sum, s) => sum + (s.cost || 0), 0); }

  const openDetails = new Set();
  views.plan = (q) => {
    if (state.assessment !== "ready") {
      return `<div class="container page narrow">${stepper(Math.min(maxReachable(), 2))}<div class="card"><h1>${t("planTitle")}</h1><p class="muted">${t("statusLead", { name: firstName() })}</p><div class="actions"><a class="btn btn-primary" href="#/${FLOW[maxReachable()].route}">${t("continue")}${I.arrowR}</a></div></div></div>`;
    }
    const { done, total } = planCounts();
    const change = (PW().changes[0]);
    const showBanner = change && !state.dismissed.includes(change.id);
    if (q.focus) openDetails.add(q.focus);
    return `
    <div class="container page">
      ${stepper(4)}
      <div class="print-only"><strong>NextStep Canada – ${t("planTitle")}</strong><br>${esc(state.user.name)} · ${esc(forText())} · ${fmtDate(todayISO())}</div>
      <div class="page-head" style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:flex-end">
        <div><h1>${t("planTitle")}</h1><p style="margin:0">${t("planLead")}</p></div>
      </div>
      ${showBanner ? `
      <section class="change-banner" aria-labelledby="chg-title">
        <div class="ic">${I.trend}</div>
        <div style="flex:1">
          <h2 id="chg-title">${t("changeBannerTitle")}${C()} ${esc(L(change.title))}</h2>
          <p>${esc(L(change.summary))}</p>
          <div class="compare"><span>${t("before")}${C()}</span><span class="old">${esc(L(change.before))}</span>${I.arrowR}<span class="new">${esc(L(change.after))}</span><span class="muted">· ${t("effective")} ${fmtDate(change.effective)}</span></div>
          ${sourceHtml(change.source)}
          <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
            <button type="button" class="btn btn-secondary btn-sm" data-action="focus-step" data-step="${change.stepId}">${t("viewPlan")}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="dismiss" data-id="${change.id}">${t("dismiss")}</button>
          </div>
        </div>
      </section>` : ""}
      <div class="grid-3">
        <div class="summary-card"><div class="k">${t("progress")}</div><div class="v" id="plan-count">${done}/${total}</div><div class="bar"><span id="plan-bar" style="width:${Math.round((done / total) * 100)}%"></span></div></div>
        <div class="summary-card"><div class="k">${t("totalCost")}</div><div class="v">${money(knownTotal())}</div><div class="small muted">${t("totalCostNote")}</div></div>
        <div class="summary-card"><div class="k">${t("totalTime")}</div><div class="v">${L(PW().totalTime)}</div><div class="small muted">${L(PW().totalTimeNote)}</div></div>
      </div>
      <ol class="steps">
        ${PW().steps.map((s, i) => planStep(s, i)).join("")}
      </ol>
      <div class="alert alert-info" style="margin-top:20px">${I.info}<p>${t("remindCno")} <a href="${SOURCES[PW().guide].url}" target="_blank" rel="noopener">${t("remindCnoLink")}</a></p></div>
      <div class="actions">
        ${backBtn("#/report", t("stepReport"))}
        <span class="spacer"></span>
        <button type="button" class="btn btn-secondary" data-action="print">${I.print}${t("printPlan")}</button>
        <a class="btn btn-primary" href="#/share">${I.share}${t("sharePlan")}</a>
      </div>
    </div>`;
  };

  function planStep(s, i) {
    const st = stepStatus(s.id);
    const due = (state.plan[s.id] && state.plan[s.id].due) || "";
    const open = openDetails.has(s.id);
    const hist = PW().changes.filter((c) => c.stepId === s.id);
    const cost = s.cost === null ? t("providerSet") : s.cost === 0 ? t("free") : (s.costFrom ? t("from") + " " : "") + money(s.cost);
    return `
    <li class="step ${st === "done" ? "is-complete" : st === "progress" ? "is-progress" : ""}" id="step-${s.id}">
      <div class="step-num" aria-hidden="true">${st === "done" ? I.check : i + 1}</div>
      <div class="step-body">
        <div class="step-head">
          <h2 class="step-title">${esc(L(s.title))}</h2>
          ${s.changed ? `<span class="badge badge-change">${I.trend}${t("changedBadge")}</span>` : ""}
          ${s.hard ? `<span class="badge badge-hurdle">${I.alert}${t("commonHurdle")}</span>` : ""}
          ${verifiedBadge(s.confirmed)}
        </div>
        <p class="step-desc">${esc(L(s.desc))}</p>
        <div class="step-meta">
          <div class="meta-block"><div class="k">${t("costLabel")}</div><div class="v">${cost}</div>${L(s.costNote) !== cost ? `<div class="n">${esc(L(s.costNote))}</div>` : ""}</div>
          <div class="meta-block"><div class="k">${t("timeLabel")}</div><div class="v" style="font-weight:500">${esc(L(s.time))}</div></div>
          <div class="meta-block"><label for="st-${s.id}">${t("statusLabel")}</label>
            <select id="st-${s.id}" data-action="step-status" data-step="${s.id}">
              <option value="not" ${st === "not" ? "selected" : ""}>${t("notStarted")}</option>
              <option value="progress" ${st === "progress" ? "selected" : ""}>${t("inProgress")}</option>
              <option value="done" ${st === "done" ? "selected" : ""}>${t("complete")}</option>
            </select></div>
          <div class="meta-block"><label for="due-${s.id}">${t("dueLabel")}</label><input type="date" id="due-${s.id}" data-action="step-due" data-step="${s.id}" value="${esc(due)}"></div>
        </div>
        <p class="step-saved" id="saved-${s.id}" role="status" aria-live="polite"></p>
        <button type="button" class="link-btn small no-print" style="margin-top:10px" data-action="toggle-details" data-step="${s.id}" aria-expanded="${open}" aria-controls="more-${s.id}">${open ? t("hideDetails") : t("showDetails")}</button>
        <div class="step-more" id="more-${s.id}" ${open ? "" : "hidden"}>
          ${s.hard ? `<div class="hurdle-note">${I.alert}<span>${esc(L(s.hardNote))}</span></div>` : ""}
          ${sourceHtml(s.source)}
          ${hist.length ? `<div class="history"><h4>${t("changeHistory")}</h4><table><thead><tr><th>${t("announced")}</th><th>${t("before")}</th><th>${t("after")}</th><th>${t("effective")}</th></tr></thead><tbody>${hist.map((c) => `<tr><td>${fmtDate(c.date)}</td><td>${esc(L(c.before))}</td><td><strong>${esc(L(c.after))}</strong></td><td>${fmtDate(c.effective)}</td></tr>`).join("")}</tbody></table></div>` : ""}
        </div>
      </div>
    </li>`;
  }

  /* --- Share --- */
  let shareOpts = { c: 1, p: 1, s: 1 };
  function shareUrl() {
    const payload = { n: state.user ? state.user.name : "", p: PW().id, c: state.profile && state.profile.country, st: {}, o: shareOpts };
    PW().steps.forEach((s) => { payload.st[s.id] = stepStatus(s.id); });
    const enc = btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return location.origin + location.pathname + "#/shared?d=" + enc;
  }
  views.share = () => {
    if (state.assessment !== "ready") return views.plan({});
    const cb = (k, key) => `<label class="check"><input type="checkbox" data-action="share-opt" data-opt="${k}" ${shareOpts[k] ? "checked" : ""}> <span>${t(key)}</span></label>`;
    return `
    <div class="container page narrow">
      <div class="page-head"><h1>${t("shareTitle")}</h1><p>${t("shareLead")}</p></div>
      <div class="card">
        <fieldset><legend>${t("include")}</legend>${cb("c", "incCosts")}${cb("p", "incProgress")}${cb("s", "incSources")}</fieldset>
        <div class="field">
          <label for="share-link">${t("shareLink")}</label>
          <div class="copy-row"><input id="share-link" type="text" readonly value="${esc(shareUrl())}"><button type="button" class="btn btn-primary" data-action="copy-link">${I.copy}${t("copyLink")}</button></div>
        </div>
        <a class="btn btn-ghost" href="#" data-action="open-shared">${I.eye}${t("openShared")}</a>
      </div>
      <div class="card">
        <h2>${t("sendTo")}</h2>
        <form id="send-form" novalidate>
          <div class="field"><label for="send-email">${t("email")}</label><p class="hint" id="send-hint">${t("sendToHint")}</p>
            <div class="copy-row"><input id="send-email" type="email" placeholder="michelle@example.com" aria-describedby="send-hint"><button class="btn btn-secondary" type="submit">${I.send}${t("sendBtn")}</button></div>
          </div>
        </form>
      </div>
      <div class="card">
        <h2>${t("printable")}</h2>
        <p class="muted">${t("printableLead")}</p>
        <button type="button" class="btn btn-secondary" data-action="print-plan">${I.print}${t("printPlan")}</button>
      </div>
      <div class="actions">${backBtn("#/plan", t("backPlan"))}</div>
    </div>`;
  };

  views.shared = (q) => {
    let data = null;
    try {
      const b64 = (q.d || "").replace(/-/g, "+").replace(/_/g, "/");
      data = JSON.parse(decodeURIComponent(escape(atob(b64))));
    } catch (e) { data = null; }
    if (!data) return views.notfound();
    PW_OVERRIDE = PATHWAYS[data.p] ? data.p : "rn";
    try { return sharedView(data); } finally { PW_OVERRIDE = null; }
  };
  function sharedView(data) {
    const o = data.o || { c: 1, p: 1, s: 1 };
    const stLabel = { not: t("notStarted"), progress: t("inProgress"), done: t("complete") };
    const doneN = Object.values(data.st || {}).filter((v) => v === "done").length;
    return `
    <div class="shared-banner"><div class="container"><span>${I.eye} <strong>${t("sharedBanner")}</strong> · ${t("sharedBy", { name: esc(data.n) })}</span><a class="btn btn-sm" style="background:#fff;color:var(--ink)" href="#/register">${t("sharedCta")}</a></div></div>
    <div class="container page">
      <div class="page-head"><h1>${t("planTitle")} – ${esc(data.n)}</h1><p>${esc(forText(null, data.c))}</p></div>
      <div class="grid-3">
        ${o.p ? `<div class="summary-card"><div class="k">${t("progress")}</div><div class="v">${doneN}/${PW().steps.length}</div><div class="bar"><span style="width:${Math.round((doneN / PW().steps.length) * 100)}%"></span></div></div>` : ""}
        ${o.c ? `<div class="summary-card"><div class="k">${t("totalCost")}</div><div class="v">${money(knownTotal())}</div><div class="small muted">${t("totalCostNote")}</div></div>
        <div class="summary-card"><div class="k">${t("totalTime")}</div><div class="v">${L(PW().totalTime)}</div><div class="small muted">${L(PW().totalTimeNote)}</div></div>` : ""}
      </div>
      <ol class="steps">
        ${PW().steps.map((s, i) => {
          const st = (data.st && data.st[s.id]) || "not";
          return `<li class="step ${o.p && st === "done" ? "is-complete" : ""}">
            <div class="step-num">${o.p && st === "done" ? I.check : i + 1}</div>
            <div class="step-body">
              <div class="step-head"><h2 class="step-title">${esc(L(s.title))}</h2>${o.p ? `<span class="badge badge-neutral">${stLabel[st]}</span>` : ""}${s.changed ? `<span class="badge badge-change">${I.trend}${t("changedBadge")}</span>` : ""}</div>
              <p class="step-desc">${esc(L(s.desc))}</p>
              ${o.c ? `<p class="small" style="margin:0 0 6px"><strong>${t("costLabel")}${C()}</strong> ${s.cost ? (s.costFrom ? t("from") + " " : "") + money(s.cost) + " " : ""}${esc(L(s.costNote))} · <strong>${t("timeLabel")}${C()}</strong> ${esc(L(s.time))}</p>` : ""}
              ${o.s ? sourceHtml(s.source) : ""}
            </div></li>`;
        }).join("")}
      </ol>
      <div class="alert alert-info" style="margin-top:20px">${I.info}<p>${t("remindCno")} <a href="${SOURCES[PW().guide].url}" target="_blank" rel="noopener">${t("remindCnoLink")}</a></p></div>
    </div>`;
  }

  views.settings = () => {
    const n = state.notif;
    const sw = (k, icon, key) => `<label class="switch"><span class="switch-label">${icon}${t(key)}</span><input type="checkbox" role="switch" name="${k}" ${n[k] ? "checked" : ""}></label>`;
    return `
    <div class="container page narrow">
      <div class="page-head"><h1>${t("settingsTitle")}</h1><p>${t("settingsLead")}</p></div>
      <form id="settings-form" novalidate>
        <div class="card">
          <h2>${t("channels")}</h2>
          ${sw("email", I.mail, "chEmail")}
          ${sw("sms", I.phone, "chSms")}
          <div class="field" id="phone-field" style="margin:12px 0 4px" ${n.sms ? "" : "hidden"}><label for="n-phone">${t("phone")}</label><input id="n-phone" name="phone" type="tel" autocomplete="tel" placeholder="(416) 555-0123" value="${esc(n.phone)}"></div>
          ${sw("app", I.bell, "chApp")}
        </div>
        <div class="card">
          <h2>${t("whatAbout")}</h2>
          <label class="check"><input type="checkbox" name="evReq" ${n.evReq ? "checked" : ""}> <span>${t("evReq")}</span></label>
          <label class="check"><input type="checkbox" name="evFees" ${n.evFees ? "checked" : ""}> <span>${t("evFees")}</span></label>
          <label class="check"><input type="checkbox" name="evDue" ${n.evDue ? "checked" : ""}> <span>${t("evDue")}</span></label>
          <div class="field" style="max-width:260px;margin-top:12px"><label for="n-remind">${t("remindBefore")}</label>
            <select id="n-remind" name="remind">${[["7", "days7"], ["14", "days14"], ["30", "days30"]].map(([v, k]) => `<option value="${v}" ${n.remind === v ? "selected" : ""}>${t(k)}</option>`).join("")}</select></div>
          <button type="button" class="link-btn small" data-action="notif-off">${t("noneNotif")}</button>
        </div>
        <div class="actions">
          ${backBtn(state.assessment === "ready" ? "#/plan" : "#/status")}
          <span class="spacer"></span>
          <button class="btn btn-primary" type="submit">${t("save")}</button>
        </div>
      </form>
    </div>`;
  };

  let helpTab = "faq";
  views.help = () => {
    const tab = (k, key) => `<button type="button" role="tab" id="tab-${k}" aria-controls="panel-${k}" aria-selected="${helpTab === k}" tabindex="${helpTab === k ? 0 : -1}" data-action="tab" data-tab="${k}">${t(key)}</button>`;
    return `
    <div class="container page narrow">
      <div class="page-head"><h1>${t("helpTitle")}</h1><p>${t("helpLead")}</p></div>
      <div class="tabs" role="tablist">${tab("faq", "faqTitle")}${tab("glossary", "glossaryTitle")}${tab("contact", "contactTitle")}${tab("report", "reportTitleForm")}</div>
      <div class="card" role="tabpanel" id="panel-${helpTab}" aria-labelledby="tab-${helpTab}">
        ${helpTab === "faq" ? `<div class="faq">${FAQ.map((f) => `<details><summary>${esc(L(f.q))}${I.chevD}</summary><p>${esc(L(f.a))}</p></details>`).join("")}</div>` : ""}
        ${helpTab === "glossary" ? `
          <div class="field"><label for="g-search" class="sr-only">${t("glossarySearch")}</label><input id="g-search" type="search" placeholder="${t("glossarySearch")}…"></div>
          <dl class="gloss" id="gloss">${GLOSSARY.map((g) => `<div data-term="${esc((L(g.term) + " " + L(g.def)).toLowerCase())}"><dt>${esc(L(g.term))}</dt><dd>${esc(L(g.def))}</dd></div>`).join("")}</dl>` : ""}
        ${helpTab === "contact" ? `
          <form id="contact-form" novalidate>
            <div class="field"><label for="c-email">${t("email")}</label><input id="c-email" type="email" value="${esc(state.user ? state.user.email : "")}"></div>
            <div class="field"><label for="c-q">${t("yourQuestion")}</label><textarea id="c-q"></textarea></div>
            <button class="btn btn-primary" type="submit">${t("submit")}</button>
          </form>` : ""}
        ${helpTab === "report" ? `
          <p class="muted">${t("reportLeadForm")}</p>
          <form id="outdated-form" novalidate>
            <div class="field"><label for="o-item">${t("whichItem")}</label><select id="o-item">${PW().steps.map((s) => `<option>${esc(L(s.title))}</option>`).join("")}</select></div>
            <div class="field"><label for="o-what">${t("whatsWrong")}</label><textarea id="o-what"></textarea></div>
            <button class="btn btn-primary" type="submit">${t("submit")}</button>
          </form>` : ""}
      </div>
      <div class="actions">${backBtn(state.signedIn ? (state.assessment === "ready" ? "#/plan" : "#/documents") : "#/")}</div>
    </div>`;
  };

  /* Pathway preview: the ordered steps, first organization and costs, shown before any documents (UR1/UR2). */
  let previewProf = "rn";
  views.pathway = () => {
    const p = state.signedIn && state.profile;
    if (!p) PW_OVERRIDE = previewProf;
    try { return pathwayView(p); } finally { PW_OVERRIDE = null; }
  };
  function pathwayView(p) {
    const who = p ? forText() : `${profLabel()} · Ontario`;
    const first = PW().steps[0];
    const costTxt = (s) => (s.cost === null ? t("providerSet") : s.cost === 0 ? t("free") : (s.costFrom ? t("from") + " " : "") + money(s.cost));
    return `
    <div class="container page">
      ${p ? stepper(1) : ""}
      <div class="page-head"><p class="eyebrow">${t("pathEyebrow")}</p><h1>${t("pathTitle")}</h1><p>${esc(who)}</p></div>
      ${p ? "" : `<div class="field" style="max-width:420px"><label for="pv-prof">${t("showPathFor")}</label>
        <select id="pv-prof" data-action="pathway-prof">${Object.values(PATHWAYS).map((x) => `<option value="${x.id}" ${x.id === previewProf ? "selected" : ""}>${esc(L(x.label))}</option>`).join("")}</select></div>`}
      <section class="start-here" aria-labelledby="start-title">
        <span class="badge badge-start">${I.flag}${t("startHere")}</span>
        <h2 id="start-title">${esc(L(first.title))}</h2>
        <p>${esc(L(first.desc))}</p>
        ${sourceHtml(first.source)}
      </section>
      <div class="grid-3" style="margin-top:16px">
        <div class="summary-card"><div class="k">${t("stepsLabel")}</div><div class="v">${PW().steps.length}</div><div class="small muted">${t("inOrder")}</div></div>
        <div class="summary-card"><div class="k">${t("totalCost")}</div><div class="v">${money(knownTotal())}</div><div class="small muted">${t("totalCostNote")}</div></div>
        <div class="summary-card"><div class="k">${t("totalTime")}</div><div class="v">${L(PW().totalTime)}</div><div class="small muted">${L(PW().totalTimeNote)}</div></div>
      </div>
      <ol class="path-list">
        ${PW().steps.map((s, i) => `<li class="${i === 0 ? "is-first" : ""}"><span class="step-num" aria-hidden="true">${i + 1}</span>
          <div class="path-body"><h3>${esc(L(s.title))}${s.changed ? ` <span class="badge badge-change">${I.trend}${t("changedBadge")}</span>` : ""}</h3>
          <p class="small muted">${esc(L(s.time))}</p></div>
          <div class="path-cost">${costTxt(s)}</div></li>`).join("")}
      </ol>
      <div class="alert alert-info" style="margin-top:20px">${I.info}<p>${t("pathNextDesc")}</p></div>
      <div class="actions">
        ${p ? backBtn("#/profile") : backBtn("#/")}
        <span class="spacer"></span>
        ${p ? `<a class="btn btn-primary" href="#/documents">${t("continueDocs")}${I.arrowR}</a>`
            : state.signedIn ? `<a class="btn btn-primary" href="#/profile">${t("continue")}${I.arrowR}</a>`
            : `<a class="btn btn-primary" href="#/register">${t("createToSave")}${I.arrowR}</a>`}
      </div>
    </div>`;
  }

  views.notfound = () => `<div class="container page narrow"><div class="card"><h1>${t("notFound")}</h1><a class="btn btn-primary" href="#/">${t("goHome")}</a></div></div>`;

  /* ---------------- Router ---------------- */
  const AUTH = ["profile", "documents", "status", "report", "plan", "share", "settings"];
  const TITLES = { pathway: "pathTitle", home: "", register: "createTitle", signin: "signInTitle", profile: "stepProfile", documents: "docsTitle", status: "stepReview", report: "reportTitle", plan: "planTitle", share: "shareTitle", shared: "sharedBanner", settings: "settingsTitle", help: "helpTitle" };

  function parseHash() {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, qs] = h.split("?");
    const q = {};
    (qs || "").split("&").filter(Boolean).forEach((p) => { const [k, v] = p.split("="); q[k] = decodeURIComponent(v || ""); });
    return { route: path || "home", q };
  }

  function guard(route) {
    if (AUTH.includes(route) && !state.signedIn) return "signin?need=1";
    if (route === "documents" && !state.profile) return "profile";
    if (route === "status" && state.assessment === "none") return "documents";
    if (route === "report" && state.assessment !== "ready") return state.assessment === "review" ? "status" : "documents";
    return null;
  }

  let lastRoute = null;
  function render() {
    const { route, q } = parseHash();
    const redirect = guard(route);
    if (redirect) { location.replace("#/" + redirect); return; }
    document.documentElement.lang = state.lang;
    $("#skip-link").textContent = t("skip");
    renderHeader(route);
    renderFooter();
    const view = views[route] || views.notfound;
    $("#main").innerHTML = view(q);
    document.title = (TITLES[route] ? t(TITLES[route]) + " – " : "") + "NextStep Canada";
    $(".modal-head .icon-btn").setAttribute("aria-label", t("close"));
    if (route !== lastRoute) {
      window.scrollTo(0, 0);
      if (lastRoute !== null) $("#main").focus({ preventScroll: true });
    }
    lastRoute = route;
    afterRender(route, q);
  }

  function afterRender(route, q) {
    if (route === "plan" && q.focus) {
      const el = document.getElementById("step-" + q.focus);
      if (el) setTimeout(() => { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); }, 60);
    }
    if (route === "signin" || route === "register") {
      const first = $("#main input");
      if (first) first.focus();
    }
  }

  /* ---------------- Toast & modal ---------------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.innerHTML = I.check + "<span>" + esc(msg) + "</span>";
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }
  function openModal(title, html) {
    $("#modal-title").textContent = title;
    $("#modal-body").innerHTML = html;
    const m = $("#modal");
    if (m.showModal) m.showModal(); else m.setAttribute("open", "");
  }
  function confirmDialog(title, body, confirmLabel, action) {
    openModal(title, `<p>${esc(body)}</p>
      <div class="actions" style="margin-top:16px"><button type="button" class="btn btn-secondary" data-action="close-modal" id="confirm-cancel">${t("cancel")}</button><span class="spacer"></span>
      <button type="button" class="btn btn-danger" data-action="${action}">${esc(confirmLabel)}</button></div>`);
    setTimeout(() => { const c = document.getElementById("confirm-cancel"); if (c) c.focus(); }, 30);
  }
  function closeModal() { const m = $("#modal"); if (m.close) m.close(); else m.removeAttribute("open"); }

  /* ---------------- Form helpers ---------------- */
  function setError(input, msg) {
    const field = input.closest(".field") || input.parentElement;
    field.classList.add("has-error");
    input.setAttribute("aria-invalid", "true");
    let em = field.querySelector(".error-msg");
    if (!em) { em = document.createElement("p"); em.className = "error-msg"; em.id = input.id + "-err"; field.appendChild(em); }
    em.innerHTML = I.alert + esc(msg);
    input.setAttribute("aria-describedby", ((input.getAttribute("aria-describedby") || "").replace(em.id, "") + " " + em.id).trim());
  }
  function clearErrors(form) {
    $$(".has-error", form).forEach((f) => f.classList.remove("has-error"));
    $$(".error-msg", form).forEach((e) => e.remove());
    $$("[aria-invalid]", form).forEach((i) => i.removeAttribute("aria-invalid"));
  }
  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  function afterSignIn() {
    if (!state.profile) return "#/profile";
    if (state.assessment === "none") return "#/pathway";
    if (state.assessment === "review") return "#/status";
    return "#/plan";
  }

  function applyProfileToPlan(done) {
    PW().steps.forEach((st) => {
      state.plan[st.id] = state.plan[st.id] || { status: "not", due: "" };
      if (done.includes(st.id)) state.plan[st.id].status = "done";
    });
  }

  /* ---------------- Event handling ---------------- */
  document.addEventListener("submit", (e) => {
    const form = e.target;
    e.preventDefault();
    clearErrors(form);

    if (form.id === "register-form") {
      const name = $("#r-name"), email = $("#r-email"), pass = $("#r-pass"), agree = $("#r-agree");
      let ok = true;
      if (!name.value.trim()) { setError(name, t("errName")); ok = false; }
      if (!validEmail(email.value.trim())) { setError(email, t("errEmail")); ok = false; }
      if (pass.value.length < 8) { setError(pass, t("errPassword")); ok = false; }
      if (!agree.checked) { setError(agree, t("errAgree")); ok = false; }
      if (!ok) { const f = $("[aria-invalid]", form); if (f) f.focus(); return; }
      state.signedIn = true;
      state.user = { name: name.value.trim(), email: email.value.trim() };
      if (email.value.trim().toLowerCase() === DEMO_USER.email && !state.profile) {
        state.profile = JSON.parse(JSON.stringify(DEMO_USER.profile));
        applyProfileToPlan(state.profile.done);
      }
      save();
      location.hash = "#/profile";
    }

    if (form.id === "signin-form") {
      const email = $("#s-email"), pass = $("#s-pass");
      let ok = true;
      if (!validEmail(email.value.trim())) { setError(email, t("errEmail")); ok = false; }
      if (!pass.value) { setError(pass, t("errPassword")); ok = false; }
      if (!ok) { $("[aria-invalid]", form).focus(); return; }
      state.signedIn = true;
      const isDemo = email.value.trim().toLowerCase() === DEMO_USER.email;
      if (!state.user || isDemo) {
        state.user = isDemo ? { name: DEMO_USER.name, email: DEMO_USER.email } : { name: email.value.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()), email: email.value.trim() };
      }
      if (isDemo && !state.profile) {
        state.profile = JSON.parse(JSON.stringify(DEMO_USER.profile));
        applyProfileToPlan(state.profile.done);
      }
      save();
      location.hash = afterSignIn();
    }

    if (form.id === "profile-form") {
      const fd = new FormData(form);
      const m = matchProfession(fd.get("profession"));
      let ok = true;
      if (m.status !== "ok") {
        $("#prof-msg").innerHTML = "";
        setError($("#p-profession"), m.status === "soon" ? t("profSoon", { name: m.name }) : m.status === "empty" ? t("errChoose") : t("profUnknown"));
        ok = false;
      }
      if (!fd.get("country")) { setError($("#p-country"), t("errChoose")); ok = false; }
      if (!ok) { $("[aria-invalid]", form).focus(); return; }
      const changed = state.profile && state.profile.profession && state.profile.profession !== m.id;
      if (changed) { state.docs = {}; state.assessment = "none"; state.submittedAt = null; state.plan = {}; reportFilter = "all"; openDetails.clear(); }
      state.profile = {
        profession: m.id, country: fd.get("country"), province: "on",
        location: fd.get("location"), yearLicensed: fd.get("yearLicensed"), done: fd.getAll("done"),
      };
      applyProfileToPlan(state.profile.done);
      save();
      toast(changed ? t("profChanged") : t("saved"));
      location.hash = state.assessment === "ready" ? "#/plan" : state.assessment === "review" ? "#/status" : "#/pathway";
    }

    if (form.id === "settings-form") {
      const fd = new FormData(form);
      const sms = fd.get("sms") === "on";
      const phone = (fd.get("phone") || "").trim();
      if (sms && phone.replace(/\D/g, "").length < 10) { setError($("#n-phone"), t("phoneErr")); $("#n-phone").focus(); return; }
      state.notif = {
        email: fd.get("email") === "on", sms, app: fd.get("app") === "on", phone,
        evReq: fd.get("evReq") === "on", evFees: fd.get("evFees") === "on", evDue: fd.get("evDue") === "on", remind: fd.get("remind"),
      };
      save();
      toast(t("settingsSaved"));
      renderHeader(parseHash().route);
    }

    if (form.id === "send-form") {
      const em = $("#send-email");
      if (!validEmail(em.value.trim())) { setError(em, t("errEmail")); em.focus(); return; }
      toast(t("sent", { email: em.value.trim() }));
      em.value = "";
    }

    if (form.id === "contact-form") {
      const em = $("#c-email"), qq = $("#c-q");
      let ok = true;
      if (!validEmail(em.value.trim())) { setError(em, t("errEmail")); ok = false; }
      if (!qq.value.trim()) { setError(qq, t("errQuestion")); ok = false; }
      if (!ok) { $("[aria-invalid]", form).focus(); return; }
      qq.value = "";
      toast(t("qSent"));
    }

    if (form.id === "outdated-form") {
      const w = $("#o-what");
      if (!w.value.trim()) { setError(w, t("errQuestion")); w.focus(); return; }
      w.value = "";
      toast(t("reportSent"));
    }
  });

  function closeMenus(except) {
    $$(".dropdown.open").forEach((d) => { if (d.id !== except) { d.classList.remove("open"); const b = $(`[data-menu="${d.id}"]`); if (b) b.setAttribute("aria-expanded", "false"); } });
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("#skip-link")) { e.preventDefault(); $("#main").focus(); return; }
    const el = e.target.closest("[data-action]");
    if (!e.target.closest(".menu-wrap")) closeMenus();
    if (!el) {
      if (e.target.closest(".main-nav a")) { $("#main-nav").classList.remove("open"); }
      return;
    }
    const a = el.dataset.action;

    switch (a) {
      case "lang":
        state.lang = el.dataset.lang; save(); render(); break;
      case "toggle-menu": {
        const id = el.dataset.menu; const m = document.getElementById(id);
        const open = !m.classList.contains("open");
        closeMenus(id); m.classList.toggle("open", open); el.setAttribute("aria-expanded", String(open));
        if (open && id === "notif-menu") { notifItems().forEach((n) => { if (!state.readNotifs.includes(n.id)) state.readNotifs.push(n.id); }); save(); const d = $(".dot", el); if (d) d.remove(); }
        break;
      }
      case "toggle-nav": {
        const nav = $("#main-nav"); const open = !nav.classList.contains("open");
        nav.classList.toggle("open", open); el.setAttribute("aria-expanded", String(open)); break;
      }
      case "read-notif": closeMenus(); break;
      case "signout":
        state.signedIn = false; save(); location.hash = "#/"; toast(t("signOut")); break;
      case "reset":
        confirmDialog(t("resetTitle"), t("resetBody"), t("resetConfirm"), "do-reset");
        break;
      case "do-reset": {
        closeModal();
        const lang = state.lang; state = defaultState(); state.lang = lang; Object.keys(files).forEach((k) => delete files[k]); try { localStorage.removeItem(FILE_KEY); } catch (err) { /* ignore */ }
        reportFilter = "all"; openDetails.clear(); save(); location.hash = "#/"; render(); toast(t("resetDone")); break;
      }
      case "pick-prof": {
        const inp = $("#p-profession"); inp.value = L(PATHWAYS[el.dataset.prof].label); profFeedback(); break;
      }
      case "demo-fill":
        $("#s-email").value = DEMO_USER.email; $("#s-pass").value = "demo-password"; clearErrors($("#signin-form")); break;
      case "demo-register":
        $("#r-name").value = DEMO_USER.name; $("#r-email").value = DEMO_USER.email; $("#r-pass").value = "demo-password"; $("#r-agree").checked = true;
        clearErrors($("#register-form")); break;
      case "toggle-pw": {
        const inp = document.getElementById(el.dataset.target);
        const show = inp.type === "password";
        inp.type = show ? "text" : "password";
        el.setAttribute("aria-pressed", String(show));
        el.setAttribute("aria-label", show ? t("hidePw") : t("showPw"));
        el.innerHTML = (show ? I.eyeOff : I.eye) + "<span>" + (show ? t("hide") : t("show")) + "</span>";
        inp.focus();
        break;
      }
      case "sample": addSample(el.dataset.doc); break;
      case "sample-all": PW().docs.forEach((d) => { if (!state.docs[d.id]) addSample(d.id, true); }); render(); break;
      case "preview": previewDoc(el.dataset.doc); break;
      case "close-modal": closeModal(); break;
      case "save-exit": save(); toast(t("saved")); location.hash = "#/"; break;
      case "submit-docs": {
        const missing = PW().docs.filter((d) => d.required && !state.docs[d.id]);
        if (missing.length) {
          $("#doc-error").innerHTML = `<div class="alert alert-danger" role="alert">${I.alert}<div><p><strong>${t("missingDocs")}</strong></p><p>${missing.map((d) => `<a href="#doc-${d.id}" data-action="jump-doc" data-doc="${d.id}">${esc(L(d.name))}</a>`).join(" · ")}</p></div></div>`;
          $("#doc-error").scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        if (state.assessment === "ready") { confirmDialog(t("resubmitTitle"), t("resubmitBody"), t("resubmitConfirm"), "do-submit"); break; }
        state.assessment = "review"; state.submittedAt = new Date().toISOString(); save();
        location.hash = "#/status"; break;
      }
      case "do-submit":
        closeModal();
        state.assessment = "review"; state.submittedAt = new Date().toISOString(); save();
        location.hash = "#/status"; break;
      case "jump-doc": e.preventDefault(); { const d = document.getElementById("doc-" + el.dataset.doc); d.scrollIntoView({ behavior: "smooth", block: "center" }); const lbl = $("label.btn", d); if (lbl) setTimeout(() => document.getElementById("file-" + el.dataset.doc).focus(), 300); } break;
      case "skip-ahead":
        state.assessment = "ready";
        PW().steps.forEach((s) => { state.plan[s.id] = state.plan[s.id] || { status: "not", due: "" }; });
        save(); render(); toast(t("statusReadyTitle")); break;
      case "filter": reportFilter = el.dataset.filter === reportFilter && el.classList.contains("stat") ? "all" : el.dataset.filter; render(); break;
      case "print": case "print-plan":
        if (a === "print-plan") { location.hash = "#/plan"; setTimeout(() => window.print(), 300); } else window.print();
        break;
      case "toggle-details": {
        const id = el.dataset.step; const more = document.getElementById("more-" + id);
        const open = more.hasAttribute("hidden");
        if (open) { more.removeAttribute("hidden"); openDetails.add(id); } else { more.setAttribute("hidden", ""); openDetails.delete(id); }
        el.setAttribute("aria-expanded", String(open)); el.textContent = open ? t("hideDetails") : t("showDetails");
        break;
      }
      case "focus-step": {
        const id = el.dataset.step; openDetails.add(id);
        const more = document.getElementById("more-" + id); if (more) more.removeAttribute("hidden");
        const tog = $(`[data-action="toggle-details"][data-step="${id}"]`); if (tog) { tog.setAttribute("aria-expanded", "true"); tog.textContent = t("hideDetails"); }
        const s = document.getElementById("step-" + id);
        s.scrollIntoView({ behavior: "smooth", block: "center" }); s.classList.remove("flash"); void s.offsetWidth; s.classList.add("flash");
        break;
      }
      case "dismiss": state.dismissed.push(el.dataset.id); save(); render(); break;
      case "copy-link": {
        const inp = $("#share-link");
        const done = () => toast(t("copied"));
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(inp.value).then(done, () => { inp.select(); document.execCommand("copy"); done(); });
        else { inp.select(); document.execCommand("copy"); done(); }
        break;
      }
      case "open-shared": e.preventDefault(); location.href = $("#share-link").value; break;
      case "notif-off":
        $$('#settings-form input[type="checkbox"]').forEach((c) => { c.checked = false; });
        $("#phone-field").hidden = true; break;
      case "tab": helpTab = el.dataset.tab; render(); { const b = document.getElementById("tab-" + helpTab); if (b) b.focus(); } break;
    }
  });

  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.classList.contains("file-input")) return handleFile(el);
    if (el.dataset.action === "step-status" || el.dataset.action === "step-due") {
      const id = el.dataset.step;
      state.plan[id] = state.plan[id] || { status: "not", due: "" };
      if (el.dataset.action === "step-status") state.plan[id].status = el.value; else state.plan[id].due = el.value;
      save();
      // update this step's look and the summary without a full re-render (keeps focus)
      const li = document.getElementById("step-" + id);
      const st = state.plan[id].status;
      li.classList.toggle("is-complete", st === "done");
      li.classList.toggle("is-progress", st === "progress");
      const idx = PW().steps.findIndex((s) => s.id === id);
      $(".step-num", li).innerHTML = st === "done" ? I.check : idx + 1;
      const { done, total } = planCounts();
      $("#plan-count").textContent = `${done}/${total}`;
      $("#plan-bar").style.width = Math.round((done / total) * 100) + "%";
      const ind = document.getElementById("saved-" + id);
      ind.innerHTML = `${I.check} ${t("savedField", { field: el.dataset.action === "step-status" ? t("statusLabel") : t("dueLabel") })}`;
      ind.classList.remove("show"); void ind.offsetWidth; ind.classList.add("show");
      clearTimeout(ind._t); ind._t = setTimeout(() => ind.classList.remove("show"), 2600);
      return;
    }
    if (el.dataset.action === "share-opt") {
      shareOpts[el.dataset.opt] = el.checked ? 1 : 0;
      $("#share-link").value = shareUrl();
      return;
    }
    if (el.id === "p-profession") profFeedback();
    if (el.id === "pv-prof") { previewProf = el.value; render(); const n = $("#pv-prof"); if (n) n.focus(); }
    if (el.form && el.form.id === "settings-form" && el.name === "sms") {
      $("#phone-field").hidden = !el.checked;
      if (el.checked) $("#n-phone").focus();
    }
  });

  function profFeedback() {
    const inp = $("#p-profession"); if (!inp) return;
    const m = matchProfession(inp.value);
    const msg = $("#prof-msg");
    const field = inp.closest(".field"); field.classList.remove("has-error"); $$(".error-msg", field).forEach((x) => x.remove()); inp.removeAttribute("aria-invalid");
    $$('[data-action="pick-prof"]').forEach((b) => b.setAttribute("aria-pressed", String(m.status === "ok" && b.dataset.prof === m.id)));
    if (m.status === "ok") {
      msg.innerHTML = `<div class="alert alert-success" role="status">${I.check}<p>${t("profOk", { reg: L(PATHWAYS[m.id].regName) })}</p></div>`;
      const prev = $$('#done-list input:checked').map((c) => c.value);
      $("#done-list").innerHTML = doneChecks(m.id, prev); $("#done-set").hidden = false;
    } else if (m.status === "soon") {
      msg.innerHTML = `<div class="alert alert-warn" role="status">${I.alert}<p>${t("profSoon", { name: m.name })}</p></div>`;
      $("#done-set").hidden = true;
    } else { msg.innerHTML = ""; $("#done-set").hidden = true; }
  }
  document.addEventListener("input", (e) => {
    if (e.target.id === "p-profession") profFeedback();
    if (e.target.id === "g-search") {
      const v = e.target.value.trim().toLowerCase();
      $$("#gloss > div").forEach((d) => { d.hidden = v && !d.dataset.term.includes(v); });
    }
  });

  document.addEventListener("keydown", (e) => {
    const tab = e.target.closest && e.target.closest('[role="tab"]');
    if (tab && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      const tabs = $$('[role="tab"]');
      let i = tabs.indexOf(tab);
      i = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      helpTab = tabs[i].dataset.tab; render(); document.getElementById("tab-" + helpTab).focus();
      return;
    }
    if (e.key === "Escape") { closeMenus(); const nav = $("#main-nav"); if (nav) nav.classList.remove("open"); }
  });

  /* ---------------- Documents ---------------- */
  function handleFile(input) {
    const id = input.dataset.doc;
    const f = input.files && input.files[0];
    if (!f) return;
    const okType = /\.(pdf|jpe?g|png)$/i.test(f.name);
    const card = document.getElementById("doc-" + id);
    $$(".error-msg", card).forEach((x) => x.remove());
    if (!okType || f.size > 10 * 1024 * 1024) {
      const p = document.createElement("p");
      p.className = "error-msg"; p.style.padding = "0 18px 12px"; p.setAttribute("role", "alert");
      p.innerHTML = I.alert + esc(!okType ? t("fileType") : t("fileTooBig"));
      $(".doc-main", card).after(p);
      input.value = "";
      return;
    }
    files[id] = f;
    state.docs[id] = { fileName: f.name, date: todayISO(), sample: false, type: f.type || (/\.pdf$/i.test(f.name) ? "application/pdf" : "image/jpeg") };
    storeFile(id, null);
    if (f.size <= 2 * 1024 * 1024) {
      const rd = new FileReader();
      rd.onload = () => storeFile(id, rd.result);
      rd.readAsDataURL(f);
    }
    save();
    rerenderDoc(id);
    toast(`${L(PW().docs.find((d) => d.id === id).name)} – ${t("uploadedOn", { date: fmtDate(todayISO()) })}`);
  }
  function addSample(id, silent) {
    const d = PW().docs.find((x) => x.id === id);
    state.docs[id] = { fileName: id + "-sample.pdf", date: todayISO(), sample: true, type: "application/pdf" };
    delete files[id];
    storeFile(id, null);
    save();
    if (!silent) { rerenderDoc(id); toast(`${L(d.name)} – ${t("uploadedOn", { date: fmtDate(todayISO()) })}`); }
  }
  function rerenderDoc(id) {
    const d = PW().docs.find((x) => x.id === id);
    const card = document.getElementById("doc-" + id);
    const wasOpen = $("details", card).open;
    card.outerHTML = docCard(d);
    if (wasOpen) $("#doc-" + id + " details").open = true;
    const req = PW().docs.filter((x) => x.required);
    const n = req.filter((x) => state.docs[x.id]).length;
    $("#doc-count").textContent = t("uploadedCount", { n, total: req.length });
    $(".progress-line .bar span").style.width = Math.round((n / req.length) * 100) + "%";
    if (!PW().docs.some((x) => x.required && !state.docs[x.id])) $("#doc-error").innerHTML = "";
  }
  function previewDoc(id) {
    const d = PW().docs.find((x) => x.id === id);
    const meta = state.docs[id];
    const f = files[id];
    const stored = storedFiles()[id];
    let url = null;
    if (f) url = URL.createObjectURL(f);
    else if (stored) url = stored;
    let body;
    if (meta.sample) {
      body = sampleDoc(id);
    } else if (url) {
      const isImg = /^image\//.test(meta.type) || /\.(jpe?g|png)$/i.test(meta.fileName);
      body = isImg
        ? `<img class="preview-img" src="${url}" alt="${esc(L(d.name))}">`
        : `<div class="pdf-view" id="pdf-view" aria-label="${esc(L(d.name))}"><p class="muted small" style="padding:16px">${t("loadingPdf")}</p></div>`;
      if (!isImg) body += `<p class="small" style="margin:8px 0 0"><a href="${url}" target="_blank" rel="noopener" download="${esc(meta.fileName)}">${I.ext} ${t("openNewTab")}</a></p>`;
    } else {
      body = `<div class="sample-doc">${I.file}<p><strong>${esc(meta.fileName)}</strong></p><p>${t("previewLost")}</p></div>`;
    }
    body += `<p class="small muted" style="margin:12px 0 0">${t("uploadedOn", { date: fmtDate(meta.date) })} · ${esc(meta.fileName)}</p>
      <div class="actions" style="margin-top:12px"><label class="btn btn-secondary btn-sm" for="file-${id}" data-action="close-modal">${I.upload}${t("replace")}</label><span class="spacer"></span><button type="button" class="btn btn-primary btn-sm" data-action="close-modal">${t("close")}</button></div>`;
    openModal(`${t("previewTitle")}${C()} ${L(d.name)}`, body);
    if ($("#pdf-view")) renderPdf($("#pdf-view"), f || url, url, meta.fileName);
  }

  /* PDF preview with pdf.js (loaded only when needed), so PDFs show on every browser, including phones. */
  let pdfjsPromise = null;
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (!pdfjsPromise) {
      pdfjsPromise = new Promise((resolve, reject) => {
        const sc = document.createElement("script");
        sc.src = "lib/pdfjs/pdf.min.js";
        sc.onload = () => {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = "lib/pdfjs/pdf.worker.min.js";
          resolve(window.pdfjsLib);
        };
        sc.onerror = () => { pdfjsPromise = null; reject(new Error("pdf.js failed to load")); };
        document.head.appendChild(sc);
      });
    }
    return pdfjsPromise;
  }
  async function renderPdf(box, src, url, fileName) {
    const fallback = () => {
      box.innerHTML = `<object class="preview-frame" data="${url}" type="application/pdf"><div class="sample-doc">${I.file}<p><strong>${esc(fileName)}</strong></p><p>${t("pdfFallback")}</p></div></object>`;
    };
    try {
      const lib = await loadPdfJs();
      let data;
      if (src instanceof Blob) data = new Uint8Array(await src.arrayBuffer());
      else {
        const b64 = String(src).split(",")[1] || "";
        const bin = atob(b64); data = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) data[i] = bin.charCodeAt(i);
      }
      const pdf = await lib.getDocument({ data }).promise;
      box.innerHTML = "";
      const width = Math.max(260, box.clientWidth - 24);
      const pages = Math.min(pdf.numPages, 5);
      for (let n = 1; n <= pages; n++) {
        const page = await pdf.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const ratio = window.devicePixelRatio || 1;
        const vp = page.getViewport({ scale: (width / base.width) * ratio });
        const canvas = document.createElement("canvas");
        canvas.width = vp.width; canvas.height = vp.height;
        canvas.style.width = width + "px";
        canvas.setAttribute("aria-label", `${fileName} – ${n}/${pdf.numPages}`);
        box.appendChild(canvas);
        await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
      }
      if (pdf.numPages > pages) box.insertAdjacentHTML("beforeend", `<p class="small muted" style="text-align:center">+${pdf.numPages - pages}</p>`);
    } catch (err) {
      fallback();
    }
  }

  /* Mock documents shown when previewing a sample file. Issuers are fictional and every page is marked SAMPLE. */
  function sampleDoc(id) {
    const name = state.user ? esc(state.user.name) : "Winnie Cheung";
    const pw = PW();
    const d = pw.docs.find((x) => x.id === id) || {};
    const row = (k, v) => `<tr><th>${k}</th><td>${v}</td></tr>`;
    const head = (seal, org, sub) => `<div class="mock-head"><div class="mock-seal">${seal}</div><div><div class="mock-org">${org}</div><div class="mock-sub">${sub}</div></div></div>`;
    const role = { rn: "Registered Nurse on the Adult Medical Ward", peng: "Design Engineer in the Infrastructure Division", elec309a: "Electrician – commercial and industrial installations (about 2,000 hours per year)", teacher: "Secondary School Teacher of English" }[pw.id];
    const courses = {
      rn: [["Foundations of Nursing Practice", 6, "A-"], ["Health Assessment", 3, "A"], ["Medical-Surgical Nursing I & II", 12, "B+"], ["Clinical Practicum (1,400 hours)", 18, "Pass"]],
      peng: [["Engineering Mechanics", 6, "A-"], ["Structural Analysis", 6, "B+"], ["Geotechnical Engineering", 3, "A"], ["Capstone Design Project", 9, "A"]],
      elec309a: [["Electrical Theory and Circuits", 120, "Pass"], ["Wiring Methods and Codes", 160, "Pass"], ["Motor Controls", 80, "Pass"], ["Workshop Practice", 400, "Pass"]],
      teacher: [["Curriculum and Instruction", 6, "A"], ["Educational Psychology", 3, "A-"], ["Classroom Assessment", 3, "B+"], ["Practice Teaching (2 placements)", 12, "Pass"]],
    }[pw.id];
    const docs = {
      degree: `${head("HU", "Harbourview University", pw.id === "elec309a" ? "Institute of Technical Training" : "Office of the Registrar")}
        <h3 class="mock-title">${esc(id === "teachered" ? "Postgraduate Diploma in Education" : pw.mockTitle)}</h3>
        <p>This is to certify that <strong>${name}</strong> has completed the requirements of the program.</p>
        <table class="mock-table"><thead><tr><th>Course</th><th>${pw.id === "elec309a" ? "Hours" : "Credits"}</th><th>Grade</th></tr></thead><tbody>
        ${courses.map((c) => `<tr><td>${esc(c[0])}</td><td>${c[1]}</td><td>${c[2]}</td></tr>`).join("")}</tbody></table>`,
      licence: `${head("REG", pw.id === "teacher" ? "Education Authority" : "Professional Registration Board", "Certificate of Registration")}
        <h3 class="mock-title">${pw.id === "teacher" ? "Registered Teacher" : "Registered Nurse (General)"}</h3>
        <table class="mock-kv">${row("Name", name)}${row("Registration no.", "000000")}${row("First registered", "August 15, 2018")}${row("Status", "Active")}</table>`,
      employment: `${head("HR", "Victoria Harbour " + (pw.id === "rn" ? "General Hospital" : pw.id === "elec309a" ? "Electrical Contractors Ltd." : "Engineering Group"), "Human Resources Department")}
        <p class="mock-date">October 2, 2026</p><p>To whom it may concern,</p>
        <p>This letter confirms that <strong>${name}</strong> was employed full-time as <strong>${esc(role)}</strong> from <strong>January 2019 to March 2026</strong>.</p>
        <p>Sincerely,<br><em>HR Officer</em></p>`,
      language: `${head("TR", id === "nppe" ? "Professional Practice Exam" : "English Language Test", "Result report")}
        <table class="mock-kv">${row("Candidate", name)}${row("Test date", "October 18, 2025")}${row("Result", id === "nppe" ? "Pass" : "Overall 7.5")}</table>`,
      police: `${head("PD", "Police Records Office", "Criminal Record Check")}
        <p>A search of the records held by this office found <strong>no criminal conviction</strong> recorded against the person named below.</p>
        <table class="mock-kv">${row("Name", name)}${row("Date issued", "September 30, 2026")}</table>`,
      status: `${head("ID", "Identity document", id === "status" ? "Work permit" : "Passport – photo page")}
        <table class="mock-kv">${row("Holder", name)}${row("Document no.", "X0000000")}${row("Valid until", "November 30, 2028")}</table>`,
    };
    return `<div class="mock-doc" data-watermark="${esc(t("sampleMark"))}">${docs[d.mock] || docs.degree}</div>
      <p class="small muted" style="margin:8px 0 0">${I.info} ${t("sampleNote")}</p>`;
  }

  /* ---------------- Start ---------------- */
  window.addEventListener("hashchange", render);
  render();
})();
