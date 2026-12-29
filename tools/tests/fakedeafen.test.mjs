// FakeDeafen: what is told to Discord, on a fake socket. No browser needed.
import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const src = readFileSync(new URL("../../Plugins/FakeDeafen/FakeDeafen.plugin.js", import.meta.url), "utf8");

function setup({ channel = "10", broken = false } = {}) {
  const sent = [], toasts = [], keys = [], env = { channel };
  class Socket { voiceStateUpdate(state) { sent.push(state); } isSessionEstablished() { return true; } }
  const original = Socket.prototype.voiceStateUpdate;
  const socket = broken ? {} : new Socket();
  const stores = {
    GatewayConnectionStore: { getSocket: () => socket },
    SelectedChannelStore: { getVoiceChannelId: () => env.channel },
    ChannelStore: { getChannel: () => ({ guild_id: "1" }) },
    MediaEngineStore: { isSelfMute: () => false, isSelfDeaf: () => false, isVideoEnabled: () => true },
    LocaleStore: { locale: "en-US" },
  };
  const BdApi = {
    Data: { load: () => undefined, save() {} },
    DOM: { addStyle() {}, removeStyle() {} },
    UI: { showToast: (text) => toasts.push(text), buildSettingsPanel: (o) => o },
    Webpack: { getStore: (name) => stores[name] },
    Patcher: {
      before(_, owner, name, fn) { const real = owner[name]; owner[name] = function (...args) { fn(this, args); return real.apply(this, args); }; },
      unpatchAll() { Socket.prototype.voiceStateUpdate = original; },
    },
  };
  const element = () => ({ setAttribute() {}, addEventListener() {}, remove() {} });
  const document = { createElement: element, querySelector: () => null, addEventListener: (_, fn) => keys.push(fn), removeEventListener: (_, fn) => keys.splice(keys.indexOf(fn), 1) };
  const module = { exports: {} };
  vm.runInNewContext(src, { module, BdApi, document });
  const plugin = new module.exports();
  plugin.start();
  return { plugin, socket, sent, toasts, keys, env };
}
const real = { guildId: "1", channelId: "10", selfMute: false, selfDeaf: false, selfVideo: true, flags: 3 };
const plain = (x) => JSON.parse(JSON.stringify(x));

test("off: Discord's own state goes through untouched", () => {
  const { socket, sent } = setup();
  socket.voiceStateUpdate(real);
  assert.deepEqual(sent, [real]);
});

test("on, then off: deafened for the others, then the real state again, the rest kept", () => {
  const { plugin, socket, sent } = setup();
  socket.voiceStateUpdate(real);
  plugin.toggle();
  assert.deepEqual(plain(sent[1]), { ...real, selfMute: true, selfDeaf: true });
  plugin.toggle();
  assert.deepEqual(sent[2], real);
  assert.equal(sent.length, 3);
});

test("a change of microphone or channel during the disguise keeps it, and is not lost after", () => {
  const { plugin, socket, sent, env } = setup();
  plugin.toggle();
  env.channel = "11";
  socket.voiceStateUpdate({ ...real, channelId: "11", selfMute: true });
  assert.equal(sent.at(-1).selfDeaf, true);
  plugin.toggle();
  assert.deepEqual(plain(sent.at(-1)), { ...real, channelId: "11", selfMute: true });
});

test("without the mute option, only the headphones look off", () => {
  const { plugin, sent } = setup();
  plugin.cfg.mute = false;
  plugin.toggle();
  assert.deepEqual([sent[0].selfMute, sent[0].selfDeaf], [false, true]);
});

test("started during a call: the state is read from Discord", () => {
  const { plugin, sent } = setup();
  plugin.toggle();
  assert.deepEqual(plain(sent), [{ guildId: "1", channelId: "10", selfMute: true, selfDeaf: true, selfVideo: true }]);
});

test("outside a call nothing is sent, and leaving is never disguised", () => {
  const { plugin, socket, sent } = setup({ channel: null });
  plugin.toggle();
  assert.equal(sent.length, 0);
  const leave = { ...real, guildId: null, channelId: null };
  socket.voiceStateUpdate(leave);
  assert.deepEqual(sent, [leave]);
});

test("switching the plugin off gives the real state back and leaves nothing behind", () => {
  const { plugin, socket, sent, keys } = setup();
  socket.voiceStateUpdate(real);
  plugin.toggle();
  plugin.stop();
  assert.deepEqual(sent.at(-1), real);
  assert.equal(keys.length, 0);
  plugin.start();
  assert.equal(plugin.on, false);
});

test("the shortcut needs exactly its keys", () => {
  const { plugin, keys } = setup();
  const press = (over) => keys[0]({ key: "f", ctrlKey: true, altKey: true, shiftKey: false, metaKey: false, preventDefault() {}, stopPropagation() {}, ...over });
  press({ shiftKey: true }); press({ altKey: false }); press({ key: "g" });
  assert.equal(plugin.on, false);
  press({});
  assert.equal(plugin.on, true);
  plugin.cfg.keys = [];
  press({});
  assert.equal(plugin.on, true);
});

test("an unknown Discord version: one message, no error", () => {
  const { plugin, toasts } = setup({ broken: true });
  assert.equal(toasts.length, 1);
  plugin.stop();
});

test("the same texts in English and French", () => {
  const at = src.indexOf("const I18N = {");
  const texts = vm.runInNewContext(`(${src.slice(at + 13, src.indexOf("\n};", at) + 2)})`);
  assert.deepEqual(Object.keys(texts.fr).sort(), Object.keys(texts.en).sort());
});

test("no way out: no network, file, token or hidden code", () => {
  assert.doesNotMatch(src, /\bfetch\b|XMLHttpRequest|WebSocket|sendBeacon|\brequire\b|\bimport\b|\beval\b|Function\(|getToken|localStorage|atob|fromCharCode|BdApi\.Net/);
});
