// An invented Discord user panel and voice call for FakeDeafen, on top of bd-mock.js. Used by its pictures and its browser test.
(() => {
  const env = window.__env = { muted: false, channel: "800000000000000001", sent: [], saved: null };
  class Socket { voiceStateUpdate(state) { env.sent.push(state); } isSessionEstablished() { return true; } }
  const socket = new Socket(), getStore = BdApi.Webpack.getStore;
  const stores = {
    GatewayConnectionStore: { getSocket: () => socket },
    SelectedChannelStore: { getVoiceChannelId: () => env.channel },
    MediaEngineStore: { isSelfMute: () => env.muted, isSelfDeaf: () => false, isVideoEnabled: () => false },
    LocaleStore: { get locale() { return window.__locale ?? "en-US"; } },
  };
  const paint = () => document.querySelector(".mic")?.classList.toggle("off", env.muted);
  BdApi.Webpack.getStore = (name) => stores[name] ?? getStore(name);
  BdApi.Webpack.getByKeys = () => ({ toggleSelfMute: async () => { env.muted = !env.muted; paint(); } });
  BdApi.Data.save = (_, key, value) => { env.saved = structuredClone(value); };
  BdApi.Patcher = {
    before(_, owner, name, fn) { const real = owner[name]; owner[name] = function (...args) { fn(this, args); return real.apply(this, args); }; this.undo = () => { owner[name] = real; }; },
    unpatchAll() { this.undo?.(); },
  };
  const svg = (body) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const style = document.createElement("style");
  style.textContent = `#stage{position:fixed;left:16px;bottom:16px;width:344px}
    section.panels_x{position:static!important;margin:0!important;box-sizing:border-box;width:100%;padding:8px 10px}
    .container_x{display:flex;align-items:center;gap:8px}.container_x img{width:32px;height:32px;border-radius:50%}
    .who_x{flex:1;min-width:0;font-size:14px;font-weight:500;line-height:18px;color:var(--text-strong,#fff)}.who_x small{display:block;font-size:12px;font-weight:400;color:var(--text-muted,#949ba4)}
    .buttons_x{display:flex;gap:4px}.button_x{display:flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--interactive-normal,#b5bac1);font-family:inherit}
    .mic .cross{display:none}.mic.off{color:var(--status-danger,#f23f43)}.mic.off .cross{display:inline}`;
  document.head.append(style);
  document.body.insertAdjacentHTML("beforeend", `<div id="stage"><section class="panels_x"><div class="container_x"><img alt="" src="${window.__fake.svg("M", 210)}"><div class="who_x">Mira<small>Online</small></div>
    <div class="buttons_x"><div><button class="button_x mic" role="switch" aria-label="Mute">${svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/><path class="cross" d="M4 3l16 18"/>')}</button></div>
    <div><button class="button_x" role="switch" aria-label="Deafen">${svg('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>')}</button></div>
    <button class="button_x" aria-label="User settings">${svg('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>')}</button></div></div></section></div>`);
})();
