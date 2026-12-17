/**
 * @name EclipseSwitch
 * @author molotovah
 * @authorLink https://github.com/molotovah
 * @version 1.2.0
 * @description Day/night switch for Discord: a one-click title bar button plus an automatic schedule. Companion of the Eclipse theme, works with any theme. / Bascule jour/nuit pour Discord : un bouton dans la barre de titre et un horaire automatique. Compagnon du thème Eclipse, compatible avec tous les thèmes.
 * @donate https://paypal.me/molotovah
 * @website https://github.com/molotovah/BetterDiscordAddons/tree/main/Plugins/EclipseSwitch
 * @source https://github.com/molotovah/BetterDiscordAddons/tree/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js
 */

// ───────────────────────── translations ─────────────────────────

const I18N = {
  en: {
    "lang.label": "Language",
    "lang.auto": "Auto (Discord)",
    "mode.auto": "Schedule",
    "mode.system": "System",
    "mode.day": "Day",
    "mode.night": "Night",
    "tip": "Eclipse: {mode} (click to change, right-click for options)",
    "modal.title": "EclipseSwitch options",
    "modal.close": "Close",
    "toast.day": "Day theme enabled",
    "toast.night": "Night theme enabled",
    "toast.fail": "EclipseSwitch could not change Discord's theme (Discord was updated?). Use Settings → Appearance.",
    "card.general": "General",
    "card.schedule": "Schedule",
    "mode.title": "Mode",
    "mode.desc": "Schedule follows the times below, System follows your OS light/dark setting, Day and Night are fixed.",
    "button.title": "Title bar button",
    "button.desc": "Click to cycle Schedule → Day → Night → System.",
    "night.title": "Night theme",
    "night.desc": "Which Discord dark theme to use at night. Midnight is the pure black one.",
    "night.dark": "Dark",
    "night.darker": "Darker",
    "night.midnight": "Midnight",
    "day.start": "Day starts at",
    "night.start": "Night starts at",
    "schedule.desc": "Used by the Schedule mode. Checked every 30 seconds.",
    "now": "Right now",
    "now.day": "Day",
    "now.night": "Night",
    "card.theme": "Eclipse theme",
    "theme.title": "Eclipse theme",
    "theme.desc": "The OLED theme this plugin is made for. Downloaded from the official GitHub repository when you click, nothing is fetched automatically.",
    "theme.missing": "Not installed",
    "theme.off": "Installed (v{version}), disabled",
    "theme.on": "Installed and enabled (v{version})",
    "theme.install": "Install",
    "theme.update": "Update",
    "theme.busy": "Downloading…",
    "toast.themeOk": "Eclipse theme installed and enabled",
    "toast.themeFail": "Could not download the Eclipse theme: {error}",
  },
  fr: {
    "lang.label": "Langue",
    "lang.auto": "Auto (Discord)",
    "mode.auto": "Horaire",
    "mode.system": "Système",
    "mode.day": "Jour",
    "mode.night": "Nuit",
    "tip": "Eclipse : {mode} (clic pour changer, clic droit pour les options)",
    "modal.title": "Options d'EclipseSwitch",
    "modal.close": "Fermer",
    "toast.day": "Thème jour activé",
    "toast.night": "Thème nuit activé",
    "toast.fail": "EclipseSwitch n'a pas pu changer le thème de Discord (mise à jour de Discord ?). Utilise Paramètres → Apparence.",
    "card.general": "Général",
    "card.schedule": "Horaire",
    "mode.title": "Mode",
    "mode.desc": "Horaire suit les heures ci-dessous, Système suit le réglage clair/sombre de ton OS, Jour et Nuit sont fixes.",
    "button.title": "Bouton de la barre de titre",
    "button.desc": "Un clic change : Horaire → Jour → Nuit → Système.",
    "night.title": "Thème de nuit",
    "night.desc": "Le thème sombre de Discord utilisé la nuit. Minuit est le noir pur.",
    "night.dark": "Sombre",
    "night.darker": "Plus sombre",
    "night.midnight": "Minuit",
    "day.start": "Le jour commence à",
    "night.start": "La nuit commence à",
    "schedule.desc": "Utilisé par le mode Horaire. Vérifié toutes les 30 secondes.",
    "now": "En ce moment",
    "now.day": "Jour",
    "now.night": "Nuit",
    "card.theme": "Thème Eclipse",
    "theme.title": "Thème Eclipse",
    "theme.desc": "Le thème OLED pour lequel ce plugin est fait. Téléchargé depuis le dépôt GitHub officiel quand tu cliques, rien n'est récupéré automatiquement.",
    "theme.missing": "Non installé",
    "theme.off": "Installé (v{version}), désactivé",
    "theme.on": "Installé et activé (v{version})",
    "theme.install": "Installer",
    "theme.update": "Mettre à jour",
    "theme.busy": "Téléchargement…",
    "toast.themeOk": "Thème Eclipse installé et activé",
    "toast.themeFail": "Impossible de télécharger le thème Eclipse : {error}",
  },
};

const MODES = ["auto", "day", "night", "system"];

// The companion theme, fetched from the official repository only when the user asks for it
const THEME_ID = "Eclipse";
const THEME_URL = "https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Themes/Eclipse/Eclipse.theme.css";

const DEFAULTS = {
  language: "auto", // "auto" | "en" | "fr"
  mode: "auto", // "auto" | "system" | "day" | "night"
  dayStart: "07:00",
  nightStart: "19:00",
  nightTheme: "midnight", // "dark" | "darker" | "midnight"
  showButton: true,
};

const CSS = `
#molotovah-toolbar{position:fixed;top:4px;right:219px;height:32px;z-index:9999;display:flex;-webkit-app-region:no-drag}
.es-btn{height:32px;width:36px;display:flex;align-items:center;justify-content:center;
  border:0;background:transparent;color:var(--interactive-normal,#b5bac1);cursor:pointer;border-radius:6px}
.es-btn:hover{color:var(--interactive-hover,#fff);background:var(--background-modifier-hover,rgba(255,255,255,.08))}
.es-btn svg{width:20px;height:20px}
.es-modal-back{position:fixed;inset:0;z-index:1001;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center}
.es-modal{width:min(760px,92vw);max-height:86vh;display:flex;flex-direction:column;background:var(--background-primary,#313338);border:1px solid var(--border-subtle,rgba(255,255,255,.08));border-radius:16px;overflow:hidden}
.es-modal-head{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;font-weight:700;font-size:16px;color:var(--header-primary,#fff);border-bottom:1px solid var(--border-subtle,rgba(255,255,255,.08))}
.es-modal-x{border:0;background:transparent;color:var(--text-muted,#949ba4);font-size:16px;cursor:pointer}
.es-modal-x:hover{color:var(--text-normal,#fff)}
.es-modal-body{overflow:auto;padding:16px 18px}
.es-wrap{display:flex;flex-direction:column;gap:14px;padding:4px 0 12px}
.es-card{background:var(--background-secondary,#2b2d31);border:1px solid var(--border-subtle,rgba(255,255,255,.08));border-radius:12px;padding:6px 16px}
.es-card-title{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--header-secondary,#b5bac1);padding:12px 0 4px}
.es-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 0;border-top:1px solid var(--border-subtle,rgba(255,255,255,.06))}
.es-card-title + .es-row{border-top:0}
.es-row-title{color:var(--header-primary,#fff);font-size:15px;font-weight:500}
.es-desc{color:var(--text-muted,#949ba4);font-size:13px;margin-top:2px;line-height:1.35}
.es-seg{display:flex;background:var(--background-tertiary,#1e1f22);border-radius:8px;padding:3px;gap:2px}
.es-seg button{border:0;background:transparent;color:var(--text-muted,#949ba4);padding:6px 12px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:500}
.es-seg button.on{background:var(--brand-500,#5865f2);color:#fff}
.es-select,.es-time{background:var(--background-tertiary,#1e1f22);color:var(--text-normal,#dbdee1);border:1px solid var(--border-subtle,rgba(255,255,255,.08));border-radius:8px;padding:6px 10px;font-size:14px}
.es-act{border:0;border-radius:6px;padding:7px 14px;font-size:13px;font-weight:500;cursor:pointer;background:var(--brand-500,#5865f2);color:#fff}
.es-act:hover{filter:brightness(1.1)}
.es-act:disabled{opacity:.6;cursor:default}
.es-theme{display:flex;flex-direction:column;align-items:flex-end;gap:8px;flex:none}
.es-switch{position:relative;width:40px;height:24px;flex:none}
.es-switch input{opacity:0;position:absolute;inset:0;margin:0;cursor:pointer;z-index:1}
.es-switch span{position:absolute;inset:0;border-radius:12px;background:var(--background-modifier-accent,#4e5058);transition:background .15s}
.es-switch span::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .15s}
.es-switch input:checked + span{background:var(--status-positive,#23a55a)}
.es-switch input:checked + span::after{transform:translateX(16px)}
`;

const ICONS = {
  auto: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20V2z"/><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  day: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  night: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 14.5A8.5 8.5 0 0 1 9.5 3.6a8.5 8.5 0 1 0 10.9 10.9z"/></svg>',
};

// tiny DOM builder
const h = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "style") e.style.cssText = v;
    else e[k] = v;
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
};

// Shared title bar toolbar: every molotovah plugin adds its button here, so the buttons sit side by side
const getToolbar = () => {
  let bar = document.getElementById("molotovah-toolbar");
  if (!bar) { bar = h("div", { id: "molotovah-toolbar" }); document.body.append(bar); }
  return bar;
};
const releaseToolbar = () => {
  const bar = document.getElementById("molotovah-toolbar");
  if (bar && !bar.children.length) bar.remove();
};

const toMinutes = (hhmm) => {
  const [hh, mm] = String(hhmm).split(":").map(Number);
  return (hh || 0) * 60 + (mm || 0);
};

module.exports = class EclipseSwitch {
  constructor() {
    this.cfg = { ...DEFAULTS, ...(BdApi.Data.load("EclipseSwitch", "cfg") ?? {}) };
    this.lastTarget = null; // last "day"/"night" we applied: we only act when it changes
    this.listeners = [];
  }

  // ── helpers ──

  save() { BdApi.Data.save("EclipseSwitch", "cfg", this.cfg); }

  lang() {
    if (this.cfg.language !== "auto") return this.cfg.language;
    const loc = document.documentElement.lang || navigator.language || "en";
    return String(loc).toLowerCase().startsWith("fr") ? "fr" : "en";
  }

  t(key, vars = {}) {
    let s = I18N[this.lang()]?.[key] ?? I18N.en[key] ?? key;
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
    return s;
  }

  /** What the current mode says the theme should be right now. */
  target() {
    const { mode, dayStart, nightStart } = this.cfg;
    if (mode === "day" || mode === "night") return mode;
    if (mode === "system") return window.matchMedia("(prefers-color-scheme: light)").matches ? "day" : "night";
    const now = new Date();
    const m = now.getHours() * 60 + now.getMinutes();
    const d = toMinutes(dayStart), n = toMinutes(nightStart);
    const isDay = d <= n ? m >= d && m < n : m >= d || m < n; // also handles a night shift past midnight
    return isDay ? "day" : "night";
  }

  isLightNow() {
    return document.documentElement.classList.contains("theme-light");
  }

  // ── changing Discord's theme ──

  /** Look up the helpers lazily: they only exist once Discord has loaded them. */
  findSetters() {
    const W = BdApi.Webpack;
    // Discord's own Appearance helper: handles both synced and device-only theme settings
    if (!this.settingsUtils) this.settingsUtils = W.getModule((m) => typeof m?.updateTheme === "function", { searchExports: true });
  }

  async applyTheme(target) {
    this.findSetters();
    const name = target === "day" ? "light" : this.cfg.nightTheme;
    try {
      if (this.settingsUtils) {
        this.settingsUtils.updateTheme(name);
        return true;
      }
    } catch (err) {
      console.error("[EclipseSwitch] could not set the theme", err);
    }
    return false;
  }

  /** Make Discord match the target. `force` re-applies even if we already did. */
  async sync(force = false, announce = false) {
    const target = this.target();
    if (!force && target === this.lastTarget) return;
    this.lastTarget = target;
    const alreadyRight = target === "day" ? this.isLightNow() : !this.isLightNow();
    if (alreadyRight && !force) return;
    const ok = await this.applyTheme(target);
    if (!ok) BdApi.UI.showToast(this.t("toast.fail"), { type: "error", timeout: 6000 });
    else if (announce) BdApi.UI.showToast(this.t(target === "day" ? "toast.day" : "toast.night"), { type: "success" });
  }

  // ── companion theme ──

  themeInfo() {
    const theme = BdApi.Themes.get(THEME_ID);
    return { installed: !!theme, enabled: !!theme && BdApi.Themes.isEnabled(THEME_ID), version: theme?.version ?? "?" };
  }

  /** Download Eclipse into the BetterDiscord themes folder and enable it. Throws on any problem. */
  async installTheme() {
    const res = await BdApi.Net.fetch(THEME_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const css = await res.text();
    // refuse anything that does not look like our theme (error page, captive portal...)
    if (!/@name\s+Eclipse\b/.test(css.slice(0, 800)) || !css.includes("--eclipse-")) throw new Error("unexpected content");
    const fs = require("fs"), path = require("path");
    fs.writeFileSync(path.join(BdApi.Themes.folder, "Eclipse.theme.css"), css);
    // BetterDiscord picks the file up on its own: wait for it before enabling
    for (let i = 0; i < 50 && !BdApi.Themes.get(THEME_ID); i++) await new Promise((r) => setTimeout(r, 100));
    if (!BdApi.Themes.get(THEME_ID)) throw new Error("BetterDiscord did not load the file");
    if (!BdApi.Themes.isEnabled(THEME_ID)) BdApi.Themes.enable(THEME_ID);
  }

  // ── title bar button ──

  renderButton() {
    this.button?.remove();
    this.button = null;
    releaseToolbar();
    if (!this.cfg.showButton) return;
    const mode = this.cfg.mode;
    this.button = h("button", {
      class: "es-btn",
      title: this.t("tip", { mode: this.t(`mode.${mode}`) }),
      innerHTML: ICONS[mode],
      oncontextmenu: (e) => { e.preventDefault(); this.openOptions(); },
      onclick: () => {
        this.cfg.mode = MODES[(MODES.indexOf(this.cfg.mode) + 1) % MODES.length];
        this.save();
        this.renderButton();
        this.sync(true, true);
      },
    });
    getToolbar().append(this.button);
    this.button.style.order = "1";
  }

  /** Show the settings in a modal (right-click on the title bar button). */
  openOptions() {
    if (this.modal) return;
    const close = () => { document.removeEventListener("keydown", onKey, true); this.modal?.remove(); this.modal = null; };
    const onKey = (e) => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
    this.modal = h("div", { class: "es-modal-back", onmousedown: (e) => { if (e.target === this.modal) close(); } },
      h("div", { class: "es-modal" },
        h("div", { class: "es-modal-head" }, h("span", { textContent: this.t("modal.title") }),
          h("button", { class: "es-modal-x", textContent: "✕", title: this.t("modal.close"), onclick: close })),
        h("div", { class: "es-modal-body" }, this.getSettingsPanel())));
    document.addEventListener("keydown", onKey, true);
    document.body.append(this.modal);
  }

  // ── lifecycle ──

  start() {
    BdApi.DOM.addStyle("EclipseSwitch", CSS);
    this.renderButton();
    this.sync(false, false);
    this.timer = setInterval(() => this.sync(false, true), 30000);
    // in System mode, react immediately to the OS changing its colour scheme
    this.mql = window.matchMedia("(prefers-color-scheme: light)");
    this.onScheme = () => { if (this.cfg.mode === "system") this.sync(true, true); };
    this.mql.addEventListener("change", this.onScheme);
  }

  stop() {
    clearInterval(this.timer);
    this.mql?.removeEventListener("change", this.onScheme);
    this.modal?.remove();
    this.modal = null;
    this.button?.remove();
    this.button = null;
    releaseToolbar();
    BdApi.DOM.removeStyle("EclipseSwitch");
  }

  // ── settings panel ──

  getSettingsPanel() {
    BdApi.DOM.addStyle("EclipseSwitch", CSS);
    const cfg = this.cfg;
    const t = (k, v) => this.t(k, v);
    const set = (k, after) => (v) => { cfg[k] = v; this.save(); after?.(); };

    const sw = (checked, onChange) =>
      h("label", { class: "es-switch" }, h("input", { type: "checkbox", checked, onchange: (e) => onChange(e.target.checked) }), h("span"));
    const row = (title, desc, control) =>
      h("div", { class: "es-row" },
        h("div", {}, h("div", { class: "es-row-title", textContent: title }), desc && h("div", { class: "es-desc", textContent: desc })),
        control);
    const select = (opts, value, onChange) => {
      const s = h("select", { class: "es-select", onchange: () => onChange(s.value) },
        Object.entries(opts).map(([v, l]) => h("option", { value: v, textContent: l })));
      s.value = value;
      return s;
    };
    const seg = (opts, value, onChange) => {
      const box = h("div", { class: "es-seg" });
      const paint = (v) => [...box.children].forEach((b) => b.classList.toggle("on", b.dataset.v === v));
      for (const [v, l] of Object.entries(opts)) {
        box.append(h("button", { textContent: l, onclick: () => { paint(v); onChange(v); } }, null));
        box.lastChild.dataset.v = v;
      }
      paint(value);
      return box;
    };
    const time = (value, onChange) => h("input", { class: "es-time", type: "time", value, onchange: (e) => e.target.value && onChange(e.target.value) });
    const card = (title, ...rows) => h("div", { class: "es-card" }, h("div", { class: "es-card-title", textContent: title }), rows);

    const themeStatus = () => {
      const i = this.themeInfo();
      return !i.installed ? t("theme.missing") : t(i.enabled ? "theme.on" : "theme.off", { version: i.version });
    };
    const themeButton = () => {
      const installed = this.themeInfo().installed;
      const b = h("button", { class: "es-act", textContent: t(installed ? "theme.update" : "theme.install"), onclick: async () => {
        b.disabled = true; b.textContent = t("theme.busy");
        try {
          await this.installTheme();
          BdApi.UI.showToast(t("toast.themeOk"), { type: "success" });
        } catch (err) {
          BdApi.UI.showToast(t("toast.themeFail", { error: err.message }), { type: "error", timeout: 6000 });
        }
        rerender();
      } });
      return b;
    };
    const rerender = () => { const p = root.parentElement; if (p) { p.replaceChildren(this.getSettingsPanel()); } };
    const apply = () => { this.renderButton(); this.sync(true, true); };
    const nowLabel = () => t(`now.${this.target()}`);

    const root = h("div", { class: "es-wrap" },
      card(t("card.theme"),
        row(t("theme.title"), t("theme.desc"), h("div", { class: "es-theme" }, h("div", { class: "es-desc", textContent: themeStatus() }), themeButton())),
      ),
      card(t("card.general"),
        row(t("lang.label"), null, select({ auto: t("lang.auto"), en: "English", fr: "Français" }, cfg.language, (v) => { cfg.language = v; this.save(); this.renderButton(); rerender(); })),
        row(t("mode.title"), t("mode.desc"), seg(Object.fromEntries(MODES.map((m) => [m, t(`mode.${m}`)])), cfg.mode, (v) => { cfg.mode = v; this.save(); apply(); rerender(); })),
        row(t("night.title"), t("night.desc"), select({ dark: t("night.dark"), darker: t("night.darker"), midnight: t("night.midnight") }, cfg.nightTheme, (v) => { cfg.nightTheme = v; this.save(); this.sync(true, false); })),
        row(t("button.title"), t("button.desc"), sw(cfg.showButton, (v) => { cfg.showButton = v; this.save(); this.renderButton(); })),
      ),
      card(t("card.schedule"),
        row(t("day.start"), t("schedule.desc"), time(cfg.dayStart, set("dayStart", () => { this.sync(false, true); rerender(); }))),
        row(t("night.start"), null, time(cfg.nightStart, set("nightStart", () => { this.sync(false, true); rerender(); }))),
        row(t("now"), null, h("div", { class: "es-row-title", textContent: nowLabel() })),
      ),
    );
    return root;
  }
};
