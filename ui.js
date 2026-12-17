/* NEXORA — UI helpers: icons, escaping, toasts, modals, charts, small components. */
(function () {
  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    calendar: '<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    sparkles: '<path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="M18 16.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
    bot: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 13h.01M15 13h.01M9.5 16.5h5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 2.6 14H2.5a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 2.6V2.5a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 17 4.6a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.6 1h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.6 1z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    play: '<path d="m6 4 14 8-14 8z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    flame: '<path d="M12 2s5 5 5 9a5 5 0 0 1-10 0c0-1.5.5-2.8 1.2-3.8C8.7 9 10 9.5 10 9.5S9 6 12 2z"/>',
    trophy: '<path d="M8 3h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3"/><path d="M12 12v5M9 21h6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    download: '<path d="M12 3v12M7 11l5 5 5-5"/><path d="M4 21h16"/>',
    upload: '<path d="M12 17V5M7 9l5-5 5 5"/><path d="M4 21h16"/>',
    shield: '<path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    code: '<path d="m9 18-6-6 6-6M15 6l6 6-6 6"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9.5" cy="15" r="1"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3z"/>',
    sigma: '<path d="M18 4H6l6 8-6 8h12"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/>',
    map: '<path d="m9 4 6 2 6-2v14l-6 2-6-2-6 2V6z"/><path d="M9 4v14M15 6v14"/>',
    atom: '<circle cx="12" cy="12" r="2"/><path d="M12 3a9 9 0 0 0 0 18M12 3a9 9 0 0 1 0 18"/><ellipse cx="12" cy="12" rx="9" ry="4"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 8-9 16-9 0 8-3 16-9 16z"/><path d="M4 20c3-6 7-9 11-11"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3"/>',
    brain: '<path d="M9.5 3A3 3 0 0 0 7 6a3 3 0 0 0-2 5 3 3 0 0 0 1 5 3 3 0 0 0 3 4 2.5 2.5 0 0 0 3-2V5a2 2 0 0 0-2.5-2z"/><path d="M14.5 3A3 3 0 0 1 17 6a3 3 0 0 1 2 5 3 3 0 0 1-1 5 3 3 0 0 1-3 4 2.5 2.5 0 0 1-3-2V5a2 2 0 0 1 2.5-2z"/>',
    alert: '<path d="M12 9v5M12 17h.01"/><path d="M10.3 3.9 2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
(function () {
  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    calendar: '<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    sparkles: '<path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="M18 16.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
    bot: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 13h.01M15 13h.01M9.5 16.5h5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 2.6 14H2.5a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 2.6V2.5a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 17 4.6a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.6 1h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.6 1z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    play: '<path d="m6 4 14 8-14 8z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    flame: '<path d="M12 2s5 5 5 9a5 5 0 0 1-10 0c0-1.5.5-2.8 1.2-3.8C8.7 9 10 9.5 10 9.5S9 6 12 2z"/>',
    trophy: '<path d="M8 3h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3"/><path d="M12 12v5M9 21h6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    download: '<path d="M12 3v12M7 11l5 5 5-5"/><path d="M4 21h16"/>',
    upload: '<path d="M12 17V5M7 9l5-5 5 5"/><path d="M4 21h16"/>',
    shield: '<path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    code: '<path d="m9 18-6-6 6-6M15 6l6 6-6 6"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9.5" cy="15" r="1"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3z"/>',
    sigma: '<path d="M18 4H6l6 8-6 8h12"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/>',
    map: '<path d="m9 4 6 2 6-2v14l-6 2-6-2-6 2V6z"/><path d="M9 4v14M15 6v14"/>',
    atom: '<circle cx="12" cy="12" r="2"/><path d="M12 3a9 9 0 0 0 0 18M12 3a9 9 0 0 1 0 18"/><ellipse cx="12" cy="12" rx="9" ry="4"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 8-9 16-9 0 8-3 16-9 16z"/><path d="M4 20c3-6 7-9 11-11"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3"/>',
    brain: '<path d="M9.5 3A3 3 0 0 0 7 6a3 3 0 0 0-2 5 3 3 0 0 0 1 5 3 3 0 0 0 3 4 2.5 2.5 0 0 0 3-2V5a2 2 0 0 0-2.5-2z"/><path d="M14.5 3A3 3 0 0 1 17 6a3 3 0 0 1 2 5 3 3 0 0 1-1 5 3 3 0 0 1-3 4 2.5 2.5 0 0 1-3-2V5a2 2 0 0 1 2.5-2z"/>',
    alert: '<path d="M12 9v5M12 17h.01"/><path d="M10.3 3.9 2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    heart: '<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    retry: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>'
  };

  function Icon(name, cls) {
    const p = ICONS[name] || ICONS.info;
    return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
  }

  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function num(n) { return new Intl.NumberFormat("en-US").format(n || 0); }

  function fmtDate(key, opts) {
    if (!key) return "";
    const p = String(key).slice(0, 10).split("-").map(Number);
    const d = new Date(p[0], (p[1] || 1) - 1, p[2] || 1);
    const loc = getLang() === "ar" ? "ar-EG" : "en-GB";
    return d.toLocaleDateString(loc, opts || { day: "numeric", month: "short" });
  }
  function fmtDateTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    const loc = getLang() === "ar" ? "ar-EG" : "en-GB";
    return d.toLocaleDateString(loc, { day: "numeric", month: "short" }) + " · " + d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" });
  }
  function fmtDuration(min) {
    if (min < 60) return num(min) + " " + t("common.minShort");
    const h = Math.floor(min / 60), m = min % 60;
    return num(h) + " " + t("common.hourShort") + (m ? " " + num(m) + " " + t("common.minShort") : "");
  }

  /* ---- toast ---- */
  function toast(msg, type) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const el = document.createElement("div");
    el.className = "toast " + (type || "");
    el.setAttribute("role", "status");
    el.innerHTML = Icon(type === "err" ? "alert" : type === "ok" ? "checkCircle" : "info") + "<div>" + esc(msg) + "</div>";
    root.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translateY(8px)"; }, 3200);
    setTimeout(() => el.remove(), 3600);
  }

  /* ---- modal ---- */
  function modal(html, opts) {
    opts = opts || {};
    const root = document.getElementById("modal-root");
    const wrap = document.createElement("div");
    wrap.className = "modal-backdrop";
    wrap.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + "</div>";
    root.appendChild(wrap);
    const close = () => { wrap.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    wrap.addEventListener("click", (e) => { if (e.target === wrap && opts.dismissible !== false) close(); });
    wrap.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", close));
    const first = wrap.querySelector("input,select,textarea,button");
    if (first) setTimeout(() => first.focus(), 40);
    return { close, root: wrap };
  }

  function confirmDialog(title, body, confirmLabel) {
    return new Promise((resolve) => {
      const m = modal(
        '<h3>' + esc(title) + "</h3><p class=\"muted\">" + esc(body || "") + "</p>" +
        '<div class="row between mt-6"><button class="btn btn-ghost" data-close>' + esc(t("common.cancel")) + "</button>" +
        '<button class="btn btn-danger" id="cf-ok">' + esc(confirmLabel || t("common.confirm")) + "</button></div>"
      );
      m.root.querySelector("#cf-ok").addEventListener("click", () => { m.close(); resolve(true); });
      m.root.querySelector(".modal-backdrop, [data-close]");
      m.root.parentElement.addEventListener("click", (e) => { if (e.target === m.root.parentElement) resolve(false); });
    });
  }

  /* ---- charts ---- */
  function barChart(items, opts) {
    opts = opts || {};
    const w = 560, h = opts.height || 180, pad = 26, bw = (w - pad * 2) / Math.max(items.length, 1);
    const max = Math.max.apply(null, items.map((i) => i.value).concat([opts.minMax || 10]));
    const bars = items.map((it, idx) => {
      const bh = Math.max(2, Math.round(((h - pad * 1.6) * it.value) / max));
      const x = pad + idx * bw + bw * 0.18;
      const y = h - pad - bh;
      return '<rect class="bar" x="' + x + '" y="' + y + '" width="' + (bw * 0.64) + '" height="' + bh + '" rx="6"><title>' + esc(it.label + ": " + it.value) + "</title></rect>" +
        '<text class="axis" x="' + (x + bw * 0.32) + '" y="' + (h - 8) + '" text-anchor="middle">' + esc(it.label) + "</text>" +
        (it.value ? '<text class="axis" x="' + (x + bw * 0.32) + '" y="' + (y - 6) + '" text-anchor="middle">' + esc(it.value) + "</text>" : "");
    }).join("");
    return '<svg class="chart" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(opts.label || "chart") + '">' +
      '<defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--primary)"/><stop offset="100%" stop-color="var(--accent)"/></linearGradient></defs>' +
      '<line class="grid-line" x1="' + pad + '" y1="' + (h - pad) + '" x2="' + (w - pad) + '" y2="' + (h - pad) + '"/>' +
      bars + "</svg>";
  }

  function ring(pct, label) {
    return '<div class="progress-ring" style="--p:' + Math.max(0, Math.min(100, pct)) + '"><span>' + esc(label !== undefined ? label : pct + "%") + "</span></div>";
  }

  function emptyState(icon, title, hint, actionHtml) {
    return '<div class="empty">' + Icon(icon) + "<strong>" + esc(title) + "</strong>" +
      (hint ? '<span class="muted">' + esc(hint) + "</span>" : "") + (actionHtml ? '<div class="mt-2">' + actionHtml + "</div>" : "") + "</div>";
  }

  function statCard(icon, label, value, hint) {
    return '<div class="stat"><div class="stat-top">' + Icon(icon) + esc(label) + "</div>" +
      '<div class="stat-value">' + value + "</div>" + (hint ? '<div class="stat-hint">' + esc(hint) + "</div>" : "") + "</div>";
  }

  function badge(id, text, cls) { return '<span class="badge ' + (cls || "") + '">' + esc(text) + "</span>"; }

  function sampleBadge() { return '<span class="badge sample" title="' + esc(t("common.sampleHint")) + '">' + esc(t("common.sample")) + "</span>"; }

  function field(label, inputHtml, hint, id) {
    return '<div class="field" data-field="' + esc(id || "") + '"><label class="label">' + esc(label) + "</label>" + inputHtml +
      (hint ? '<div class="hint">' + esc(hint) + "</div>" : "") + '<div class="err-msg"></div></div>';
  }

  window.UI = { Icon, esc, num, fmtDate, fmtDateTime, fmtDuration, toast, modal, confirmDialog, barChart, ring, emptyState, statCard, badge, sampleBadge, field };
  window.Icon = Icon;
  // Convenience globals so every view file can use the helpers directly.
  Object.assign(window, { esc, num, fmtDate, fmtDateTime, fmtDuration, toast, modal, confirmDialog, barChart, ring, emptyState, statCard, badge, sampleBadge, field });
})();
