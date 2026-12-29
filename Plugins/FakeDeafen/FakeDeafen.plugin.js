/**
 * @name FakeDeafen
 * @author molotovah
 * @authorLink https://github.com/molotovah
 * @version 1.1.0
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
    "btn.on": "Fake deafen: on. Others see you deafened.",
    "btn.off": "Fake deafen: off",
    "toast.on": "Fake deafen on: you still hear everyone",
    "toast.wait": "Fake deafen on: it applies when you join a voice channel",
    "toast.off": "Fake deafen off",
    "toast.broken": "FakeDeafen does not work with this version of Discord",
    "set.mute": "Mute my microphone",
    "set.muteDesc": "For real: nobody hears you. Off: your microphone stays open and does not look muted.",
    "set.key": "Shortcut",
    "set.keyDesc": "Works while Discord is the active window.",
  },
  fr: {
    "btn.on": "Fausse sourdine : activée. Les autres te voient en sourdine.",
    "btn.off": "Fausse sourdine : désactivée",
    "toast.on": "Fausse sourdine activée : tu entends toujours tout le monde",
    "toast.wait": "Fausse sourdine activée : elle s'appliquera quand tu rejoindras un salon vocal",
    "toast.off": "Fausse sourdine désactivée",
    "toast.broken": "FakeDeafen ne marche pas avec cette version de Discord",
    "set.mute": "Couper mon micro",
    "set.muteDesc": "Pour de vrai : personne ne t'entend. Désactivé : ton micro reste ouvert et ne paraît pas coupé.",
    "set.key": "Raccourci",
    "set.keyDesc": "Marche quand Discord est la fenêtre active.",
  },
};

const DEFAULTS = { mute: true, keys: ["Control", "Alt", "f"] };

const ICON = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/><path d="M10 13.5a2 2 0 1 1 2.6 1.9c-.4.1-.6.5-.6.9v.4M12 20h.01"/></svg>`;

const CSS = `
.fd-btn{display:flex;align-items:center;justify-content:center}
.fd-btn[aria-checked="true"]{color:var(--status-danger,#f23f43)}
`;

const MODIFIERS = { Control: "ctrlKey", Alt: "altKey", Shift: "shiftKey", Meta: "metaKey" };

/** Does this keydown match a list of keys such as ["Control", "Alt", "f"]? */
const matches = (e, keys) => {
  const main = keys.filter((k) => !(k in MODIFIERS));
  return main.length === 1 && main[0].toLowerCase() === e.key.toLowerCase()
    && Object.entries(MODIFIERS).every(([key, flag]) => e[flag] === keys.includes(key));
};

module.exports = class FakeDeafen {
  start() {
    this.cfg = { ...DEFAULTS, ...BdApi.Data.load(NAME, "cfg") };
    this.on = false; // never kept from one session to the next: nobody should stay "deafened" by surprise
    this.muted = false; // did this plugin mute the microphone? Only then does it unmute it
    this.last = null; // the last real voice state Discord sent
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

    BdApi.DOM.addStyle(NAME, CSS);
    this.onKey = (e) => {
      if (e.repeat || !matches(e, this.cfg.keys)) return;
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
    return button;
  }

  paint() {
    if (!this.button) return;
    const label = this.t(this.on ? "btn.on" : "btn.off");
    this.button.setAttribute("aria-checked", String(this.on));
    this.button.setAttribute("aria-label", label);
    this.button.title = label;
  }

  getSettingsPanel() {
    this.cfg ??= { ...DEFAULTS, ...BdApi.Data.load(NAME, "cfg") };
    return BdApi.UI.buildSettingsPanel({
      settings: [
        { type: "switch", id: "mute", name: this.t("set.mute"), note: this.t("set.muteDesc"), value: this.cfg.mute },
        { type: "keybind", id: "keys", name: this.t("set.key"), note: this.t("set.keyDesc"), value: this.cfg.keys, clearable: true },
      ],
      onChange: (_, id, value) => {
        this.cfg[id] = value;
        BdApi.Data.save(NAME, "cfg", this.cfg);
        if (id === "mute" && this.on) this.microphone().then(() => this.resend());
      },
    });
  }
};
