/**
 * @name FakeDeafen
 * @author molotovah
 * @authorLink https://github.com/molotovah
 * @version 1.2.1
 * @license GPL-3.0-only
 * @description Look deafened in voice while you still hear everyone: one button next to your microphone, or a shortcut. Short readable code, no network request, no library. / Parais en sourdine en vocal tout en continuant d'entendre tout le monde : un bouton à côté de ton micro, ou un raccourci. Code court et lisible, aucune requête réseau, aucune bibliothèque.
 * @donate https://paypal.me/molotovah
 * @patreon https://www.patreon.com/molotovah
 * @website https://github.com/molotovah/BetterDiscordAddons/tree/main/Plugins/FakeDeafen
 * @source https://github.com/molotovah/BetterDiscordAddons/tree/main/Plugins/FakeDeafen/FakeDeafen.plugin.js
 */

const NAME = "FakeDeafen";

const I18N = {
  en: {
    "btn.on": "Fake deafen: on (right-click for options)",
    "btn.off": "Fake deafen: off (right-click for options)",
    "toast.on": "Fake deafen on: you still hear everyone",
    "toast.wait": "Fake deafen on: it applies when you join a voice channel",
    "toast.off": "Fake deafen off",
    "toast.broken": "FakeDeafen does not work with this version of Discord",
    "set.on": "Fake deafen",
    "set.onDesc": "You look deafened, and you still hear.",
    "set.mute": "Mute my microphone",
    "set.muteDesc": "Off: people still hear you talk.",
    "set.key": "Shortcut",
    "set.keyDesc": "Backspace clears it.",
    "set.keyWait": "Press the keys…",
    "set.keyNone": "None",
  },
  fr: {
    "btn.on": "Fausse sourdine : activée (clic droit pour les options)",
    "btn.off": "Fausse sourdine : désactivée (clic droit pour les options)",
    "toast.on": "Fausse sourdine activée : tu entends toujours tout le monde",
    "toast.wait": "Fausse sourdine activée : elle s'appliquera quand tu rejoindras un salon vocal",
    "toast.off": "Fausse sourdine désactivée",
    "toast.broken": "FakeDeafen ne marche pas avec cette version de Discord",
    "set.on": "Fausse sourdine",
    "set.onDesc": "Tu parais en sourdine, et tu entends.",
    "set.mute": "Couper mon micro",
    "set.muteDesc": "Désactivé : on t'entend encore parler.",
    "set.key": "Raccourci",
    "set.keyDesc": "Retour arrière l'efface.",
    "set.keyWait": "Appuie…",
    "set.keyNone": "Aucun",
  },
};

const DEFAULTS = { mute: true, keys: ["Control", "Alt", "f"] };

// headphones wearing a mask
const ICON = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13v-1.5a9 9 0 0 1 18 0V13" fill="none" stroke="currentColor" stroke-width="2"/><rect x=".8" y="10.5" width="4.4" height="10" rx="2"/><rect x="18.8" y="10.5" width="4.4" height="10" rx="2"/><path fill-rule="evenodd" d="M5 10.8c2.6-1 5-.8 7 .4 2-1.2 4.4-1.4 7-.4v3.7c-.6 2.4-2 3.7-3.8 3.7-1.5 0-2.2-1.5-3.2-1.5s-1.7 1.5-3.2 1.5C7 18.2 5.6 16.9 5 14.5zM6.5 12.9c.6 2.3 2.5 2.9 4.5 1.9-.6-2.3-2.5-2.9-4.5-1.9zM17.5 12.9c-2-1-3.9-.4-4.5 1.9 2 1 3.9.4 4.5-1.9z"/></svg>`;

const CSS = `
.fd-btn{display:flex;align-items:center;justify-content:center}
.fd-btn[aria-checked="true"]{color:var(--status-danger,#f23f43)}
.fd-pop{position:fixed;z-index:10000;width:320px;box-sizing:border-box;background:var(--background-surface-high,var(--background-floating,#2b2d31));border:1px solid var(--border-normal,rgba(128,128,128,.35));border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.4)}
.fd-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:11px 16px;border-top:1px solid var(--border-subtle,rgba(128,128,128,.2));cursor:pointer}
.fd-row:first-child{border-top:0}
.fd-title{color:var(--text-strong,var(--header-primary,#fff));font-size:14px;font-weight:500;line-height:18px}
.fd-desc{margin-top:2px;color:var(--text-muted,#949ba4);font-size:12px;line-height:16px}
.fd-switch{position:relative;flex:none;width:40px;height:24px}
.fd-switch input{position:absolute;inset:0;z-index:1;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.fd-switch span{position:absolute;inset:0;border-radius:12px;background:rgba(128,128,128,.45);transition:background .15s}
.fd-switch span::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .15s}
.fd-switch input:checked + span{background:var(--status-positive,#23a55a)}
.fd-switch input:checked + span::after{transform:translateX(16px)}
.fd-key{flex:none;width:120px;box-sizing:border-box;padding:6px 8px;border:1px solid var(--border-normal,rgba(128,128,128,.35));border-radius:8px;background:transparent;color:var(--text-default,var(--text-normal,#dbdee1));font:inherit;font-size:13px;text-align:center;cursor:pointer}
.fd-btn:focus-visible,.fd-key:focus,.fd-switch input:focus-visible + span{outline:2px solid var(--brand-500,#5865f2);outline-offset:2px}
@media (prefers-reduced-motion:reduce){.fd-switch span,.fd-switch span::after{transition:none}}
`;

const MODIFIERS = { Control: "ctrlKey", Alt: "altKey", Shift: "shiftKey", Meta: "metaKey" };

/** Does this keydown match a list of keys such as ["Control", "Alt", "f"]? */
const matches = (e, keys) => {
  const main = keys.filter((k) => !(k in MODIFIERS));
  return main.length === 1 && main[0].toLowerCase() === e.key.toLowerCase()
    && Object.entries(MODIFIERS).every(([key, flag]) => e[flag] === keys.includes(key));
};

/** The keys held in a keydown event, as they are saved; empty until a real key is pressed. */
const keysOf = (e) => (e.key in MODIFIERS || e.key === "Dead" || e.key === "AltGraph" ? [] : [...Object.keys(MODIFIERS).filter((k) => e[MODIFIERS[k]]), e.key]);
/** ["Control", "Alt", "f"] shown as "Ctrl+Alt+F". */
const keysText = (keys) => keys.map((k) => (k === "Control" ? "Ctrl" : k.length === 1 ? k.toUpperCase() : k)).join("+");

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

module.exports = class FakeDeafen {
  start() {
    this.cfg = { ...DEFAULTS, ...BdApi.Data.load(NAME, "cfg") };
    this.on = false; // never kept from one session to the next: nobody should stay "deafened" by surprise
    this.muted = false; // did this plugin mute the microphone? Only then does it unmute it
    this.last = null; // the last real voice state Discord sent
    BdApi.DOM.addStyle(NAME, CSS);
    const socket = this.socket();
    if (typeof socket?.voiceStateUpdate !== "function") return this.toast("toast.broken", "error");

    // Discord tells its server "muted, deafened, which channel" through this one method. What you hear is never touched.
    let owner = socket;
    while (!Object.prototype.hasOwnProperty.call(owner, "voiceStateUpdate")) owner = Object.getPrototypeOf(owner);
    BdApi.Patcher.before(NAME, owner, "voiceStateUpdate", (_, args) => {
      const state = args[0];
      if (!state || typeof state !== "object" || !("selfDeaf" in state)) return;
      this.last = state;
      if (!state.selfMute) this.muted = false; // unmuted by hand: from now on the microphone is the user's business
      args[0] = this.disguise(state);
    });

    this.onKey = (e) => {
      if (e.repeat || e.target?.classList?.contains("fd-key") || !matches(e, this.cfg.keys)) return;
      e.preventDefault();
      e.stopPropagation();
      this.toggle();
    };
    document.addEventListener("keydown", this.onKey, true);
    this.mount();
  }

  stop() {
    const wasOn = this.on;
    this.on = false;
    BdApi.Patcher.unpatchAll(NAME);
    if (wasOn) this.microphone().then(() => this.resend());
    document.removeEventListener("keydown", this.onKey, true);
    this.closeOptions();
    this.button?.remove();
    this.button = null;
    BdApi.DOM.removeStyle(NAME);
  }

  t(key) {
    const locale = BdApi.Webpack.getStore("LocaleStore")?.locale ?? "en";
    return (locale.startsWith("fr") ? I18N.fr : I18N.en)[key];
  }

  toast(key, type) { BdApi.UI.showToast(this.t(key), { type }); }

  socket() { return BdApi.Webpack.getStore("GatewayConnectionStore")?.getSocket?.(); }

  /** What the others are told, from the real state. */
  disguise(state) {
    if (!this.on || !state.channelId) return state;
    return { ...state, selfDeaf: true };
  }

  /** The real voice state right now, or null outside a call. */
  current() {
    const { Webpack } = BdApi;
    const channelId = Webpack.getStore("SelectedChannelStore")?.getVoiceChannelId();
    if (!channelId) return null;
    const media = Webpack.getStore("MediaEngineStore");
    return {
      // the rest of the last message (flags, region); without one, the plugin was started during the call
      ...(this.last?.channelId === channelId ? this.last : { guildId: Webpack.getStore("ChannelStore")?.getChannel(channelId)?.guild_id ?? null, channelId }),
      selfMute: media.isSelfMute(),
      selfDeaf: media.isSelfDeaf(),
      selfVideo: media.isVideoEnabled(),
    };
  }

  /** Tell Discord again, so that a change shows at once. */
  resend() {
    const state = this.current(), socket = this.socket();
    if (state && socket?.isSessionEstablished?.() !== false) socket?.voiceStateUpdate(state);
    return !!state;
  }

  /** Really mute the microphone while the disguise is on, and give it back after, only if the plugin muted it. */
  async microphone() {
    const { Webpack } = BdApi, media = Webpack.getStore("MediaEngineStore");
    const want = this.on && this.cfg.mute, muted = media.isSelfMute();
    const act = want ? !muted : this.muted && muted && !media.isSelfDeaf();
    if (act) await Webpack.getByKeys("toggleSelfMute", "toggleSelfDeaf").toggleSelfMute();
    this.muted = want ? act || this.muted : false;
  }

  async toggle() {
    this.on = !this.on;
    await this.microphone();
    const inCall = this.resend();
    this.paint();
    this.toast(!this.on ? "toast.off" : inCall ? "toast.on" : "toast.wait", this.on ? "success" : "info");
  }

  /** Called by BetterDiscord on every change of the page: Discord redraws the user panel now and then. */
  observer() { if (this.button && !this.button.isConnected) this.mount(); }

  /** Put the button before the microphone, with the classes of Discord's own settings button. */
  mount() {
    this.button ??= this.build();
    const row = document.querySelector('section[class*="panels"] button[role="switch"]:not(.fd-btn)')?.closest('[class*="buttons"]');
    const model = row && [...row.querySelectorAll(":scope > button:not(.fd-btn)")].pop();
    if (!row) return;
    this.button.className = `${model?.className ?? ""} fd-btn`;
    row.prepend(this.button);
    this.paint();
  }

  build() {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = ICON;
    button.setAttribute("role", "switch");
    button.addEventListener("click", () => this.toggle());
    button.addEventListener("contextmenu", (e) => { e.preventDefault(); e.stopPropagation(); if (this.pop) this.closeOptions(); else this.openOptions(); });
    return button;
  }

  paint() {
    for (const input of document.querySelectorAll(".fd-on")) input.checked = this.on;
    if (!this.button) return;
    const label = this.t(this.on ? "btn.on" : "btn.off");
    this.button.setAttribute("aria-checked", String(this.on));
    this.button.setAttribute("aria-label", label);
    this.button.title = label;
  }

  /** The options, right above the user panel. */
  openOptions() {
    const pop = this.pop = el("div", { className: "fd-pop" }, ...this.rows());
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", this.t("set.on"));
    document.body.append(pop);
    const at = this.button.getBoundingClientRect();
    pop.style.left = `${Math.max(8, Math.min(at.left + at.width / 2 - pop.offsetWidth / 2, innerWidth - pop.offsetWidth - 8))}px`;
    pop.style.bottom = `${innerHeight - (this.button.closest("section") ?? this.button).getBoundingClientRect().top + 8}px`;
    this.away = (e) => { if (!pop.contains(e.target) && !this.button?.contains(e.target)) this.closeOptions(); };
    this.escape = (e) => {
      if (e.key !== "Escape" || e.target?.classList?.contains("fd-key")) return;
      e.stopPropagation();
      this.closeOptions();
      this.button?.focus();
    };
    document.addEventListener("mousedown", this.away, true);
    document.addEventListener("keydown", this.escape, true);
    pop.querySelector("input").focus();
  }

  closeOptions() {
    if (!this.pop) return;
    document.removeEventListener("mousedown", this.away, true);
    document.removeEventListener("keydown", this.escape, true);
    this.pop.remove();
    this.pop = null;
  }

  save() { BdApi.Data.save(NAME, "cfg", this.cfg); }

  /** Every option, the same in the small window and in BetterDiscord's settings. */
  rows() {
    const row = (id, control) => el("label", { className: "fd-row" },
      el("div", {}, el("div", { className: "fd-title", textContent: this.t(`set.${id}`) }), el("div", { className: "fd-desc", textContent: this.t(`set.${id}Desc`) })), control);
    const toggle = (checked, className, onchange) => {
      const input = el("input", { type: "checkbox", checked, className, onchange });
      input.setAttribute("role", "switch");
      return el("div", { className: "fd-switch" }, input, el("span"));
    };
    return [
      row("on", toggle(this.on, "fd-on", () => this.toggle())),
      row("mute", toggle(this.cfg.mute, "", (e) => {
        this.cfg.mute = e.target.checked;
        this.save();
        if (this.on) this.microphone().then(() => this.resend());
      })),
      row("key", this.keyField()),
    ];
  }

  keyField() {
    const field = el("input", { className: "fd-key", readOnly: true, value: keysText(this.cfg.keys), placeholder: this.t("set.keyNone") });
    const set = (keys) => { this.cfg.keys = keys; this.save(); field.blur(); };
    field.onfocus = () => { field.value = ""; field.placeholder = this.t("set.keyWait"); };
    field.onblur = () => { field.value = keysText(this.cfg.keys); field.placeholder = this.t("set.keyNone"); };
    field.onkeydown = (e) => {
      if (e.key === "Tab") return;
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Escape") return field.blur();
      if (e.key === "Backspace" || e.key === "Delete") return set([]);
      const keys = keysOf(e);
      // a letter alone would fire while typing a message: it needs Ctrl, Alt or Meta, a function key does not
      if (keys.some((k) => ["Control", "Alt", "Meta"].includes(k)) || /^F\d+$/.test(keys.at(-1))) set(keys);
    };
    return field;
  }

  getSettingsPanel() { return el("div", { className: "fd-panel" }, ...this.rows()); }
};
