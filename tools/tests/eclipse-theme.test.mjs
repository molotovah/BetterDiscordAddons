// The Eclipse theme with the options of EclipseSwitch: contrast, accents, names and dimming, measured on the computed colours.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { closeBrowser, eclipseSwitch, read } from "./harness.mjs";

after(closeBrowser);
const done = async (page) => { assert.deepEqual(page.errors, []); await page.context().close(); };

/** Helpers in the page: any CSS colour as sRGB, contrast, and a bare copy of the areas of Discord. */
const setup = () => {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  window.rgb = (c) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  window.contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const probe = document.createElement("i"); document.body.append(probe);
  window.token = (name) => { probe.style.color = `var(--eclipse-${name})`; return rgb(getComputedStyle(probe).color); };
  window.dress = (theme, attrs = {}) => {
    const r = document.documentElement;
    r.className = theme;
    for (const a of [...r.attributes]) if (a.name.startsWith("data-eclipse")) r.removeAttribute(a.name);
    for (const [k, v] of Object.entries(attrs)) r.setAttribute(`data-eclipse-${k}`, v);
  };
  const box = document.createElement("div"); box.id = "discord";
  box.innerHTML = `<div class="baseLayer_x"><div class="base_x"><div class="bar_x"><div class="leading_x">tabs</div><div class="trailing_x"><a>help</a><div class="winButtons_x">x</div></div></div>
    <div class="content_x"><div class="sidebar_x"><nav class="guilds_x"><div class="listItem_x"><img></div></nav><div class="sidebarList_x">list</div><section class="panels_x"><img></section></div>
    <div class="page_x"><div class="chat_x"><section class="title_x">head</section><main class="chatContent_x"><div class="messagesWrapper_x"><img><span class="username_x" style="color:#ffcc00">Mira</span><span class="username_x" style="color:#992d22">Juno</span><span class="username_x usernameGradient_x" style="color:#992d22;-webkit-text-fill-color:transparent">Rook</span></div><div class="channelTextArea_x">box</div></main><aside class="membersWrap_x"><div class="member_x"><img></div></aside></div></div></div></div></div>`;
  document.body.append(box);
  // Discord paints the paper again on the chat and under the user panel
  const still = document.createElement("style"); still.textContent = "*{transition:none!important}.chat_x,.sidebar_x::after{content:'';background:#e8e3d7}"; document.head.append(still);
};
const NIGHTS = { midnight: "theme-dark theme-midnight", darker: "theme-dark theme-darker", dark: "theme-dark" };

test("quiet texts keep 4.5:1 in every theme, brightness and warmth", async () => {
  const page = await eclipseSwitch(); await page.evaluate(setup);
  const low = await page.evaluate((NIGHTS) => {
    const out = [], check = (name) => { for (const bg of ["bg", "bg-alt", "s1"]) for (const text of ["subtle", "muted", "faint"]) { const c = contrast(token(text), token(bg)); if (c < 4.45) out.push(`${name} ${text} on ${bg}: ${c.toFixed(2)}`); } };
    for (const [name, cls] of Object.entries(NIGHTS)) for (const text of ["", "dim", "bright"]) for (const warm of ["", "soft", "strong"]) { dress(cls, { ...(text && { text }), ...(warm && { warm }) }); check(`${name} ${text} ${warm}`); }
    dress("theme-light"); check("day");
    return out;
  }, NIGHTS);
  assert.deepEqual(low, []);
  await done(page);
});

test("accents: readable on paper by day, less blue with warm text, untouched otherwise", async () => {
  const page = await eclipseSwitch(); await page.evaluate(setup);
  const seen = await page.evaluate((midnight) => {
    const out = { low: [], blue: [] };
    for (const accent of ["#8b7bff", "#ff5c8a", "#ffb340", "#3ddc97", "#4aa3ff", "#ff5a52"]) {
      i.setVars({ "--eclipse-night-accent": accent, "--eclipse-day-accent": `color-mix(in srgb, ${accent} 72%, #000)` });
      dress("theme-light");
      const c = contrast(token("link"), token("bg")); if (c < 4.5) out.low.push(`${accent} ${c.toFixed(2)}`);
      dress(midnight); const plain = token("accent");
      if (plain.join() !== rgb(accent).join()) out.low.push(`${accent} changed at night`);
      const warm = ["soft", "strong"].map((w) => { dress(midnight, { warm: w }); return token("accent"); });
      out.blue.push(plain[2] > warm[0][2] && warm[0][2] > warm[1][2] && Math.abs(plain[0] - warm[1][0]) < 2);
    }
    return out;
  }, NIGHTS.midnight);
  assert.deepEqual(seen, { low: [], blue: Array(6).fill(true) });
  await done(page);
});

test("coloured names: bright ones keep their colour, dark ones are lifted, gradients are left alone", async () => {
  const page = await eclipseSwitch(); await page.evaluate(setup);
  const seen = await page.evaluate((midnight) => {
    dress(midnight);
    const [bright, dark, gradient] = all("#discord .username_x").map((e) => getComputedStyle(e)), fill = (s) => rgb(s.webkitTextFillColor);
    return [fill(bright), bright.filter, contrast(fill(dark), [0, 0, 0]) > 4.5, gradient.webkitTextFillColor];
  }, NIGHTS.midnight);
  assert.deepEqual(seen, [[255, 204, 0], "none", true, "rgba(0, 0, 0, 0)"]);
  await done(page);
});

test("resting: every fixed area dims at night and gets darker by day; messages only without input", async () => {
  const page = await eclipseSwitch(); await page.evaluate(setup);
  const seen = await page.evaluate((midnight) => {
    const FIXED = ["nav.guilds_x", ".sidebarList_x", ".membersWrap_x", ".title_x", ".panels_x", "#discord .channelTextArea_x", "#discord .bar_x", "#molotovah-toolbar"], CHAT = "#discord .messagesWrapper_x", out = [];
    const look = (q) => { const s = getComputedStyle(one(q)); return `${s.opacity} ${s.filter}`; }, states = (idle, cls) => { dress(cls, { burnin: "on", ...(idle !== null && { idle }) }); return [[...new Set(FIXED.map(look))], look(CHAT)]; };
    for (const cls of [midnight, "theme-light"]) for (const idle of [null, "", "all"]) out.push(states(idle, cls));
    // by day the filter darkens what the element paints: its background must be its own
    out.push([".sidebarList_x", ".membersWrap_x", CHAT].filter((q) => getComputedStyle(one(q)).backgroundColor === "rgba(0, 0, 0, 0)"));
    // and no bright paper shows between two dimmed areas
    out.push(["#discord .content_x", ".sidebar_x", ".page_x", ".chat_x", ".chatContent_x"].filter((q) => Math.max(...rgb(getComputedStyle(one(q)).backgroundColor)) > 140));
    if (Math.max(...rgb(getComputedStyle(one(".sidebar_x"), "::after").backgroundColor)) > 140) out.at(-1).push("under the user panel");
    return out;
  }, NIGHTS.midnight);
  const full = "1 none";
  assert.deepEqual(seen, [[[full], full], [["0.35 none"], full], [["0.35 none"], "0.55 none"], [[full], full], [["1 brightness(0.4)"], full], [["1 brightness(0.4)"], "1 brightness(0.55)"], [], []]);
  await done(page);
});

test("drift: every fixed area moves together, the window buttons stay", async () => {
  const page = await eclipseSwitch(); await page.evaluate(setup);
  const seen = await page.evaluate((midnight) => {
    i.setVars({ "--eclipse-dx": "2px", "--eclipse-dy": "1px" }); dress(midnight, { burnin: "on" });
    const moved = (q) => getComputedStyle(one(q)).transform === "matrix(1, 0, 0, 1, 2, 1)";
    return [["nav.guilds_x", ".sidebarList_x", ".membersWrap_x", ".title_x", ".panels_x", "#discord .channelTextArea_x", "#discord .leading_x", "#discord .trailing_x a", "#molotovah-toolbar"].filter((q) => !moved(q)), moved(".winButtons_x"), moved("#discord .bar_x")];
  }, NIGHTS.midnight);
  assert.deepEqual(seen, [[], false, false]);
  await done(page);
});

test("images: the option covers messages, members, servers and the panel, at night only", async () => {
  const page = await eclipseSwitch(); await page.evaluate(setup);
  const seen = await page.evaluate((midnight) => [midnight, "theme-light"].map((cls) => { dress(cls, { media: "dim" }); return [...new Set(all("#discord img").map((e) => getComputedStyle(e).opacity))]; }), NIGHTS.midnight);
  assert.deepEqual(seen, [["0.68"], ["1"]]);
  await done(page);
});

test("the plugin says when the messages may rest, and what the theme can do", async () => {
  const page = await eclipseSwitch();
  const seen = await page.evaluate(() => {
    const idle = () => { i.updateIdle(); return document.documentElement.getAttribute("data-eclipse-idle"); }, out = [];
    document.hasFocus = () => false;
    i.lastActivity = Date.now() - 20000; out.push(idle()); // another window is in use
    i.lastActivity = Date.now() - 200000; out.push(idle());
    i.watching = () => true; out.push(idle()); i.watching = () => false;
    i.cfg.restChat = false; out.push(idle());
    // an older theme does not get darker by day: that time is not rest
    for (const [version, light] of [["2.0.1", true], ["2.0.1", false], ["2.1.0", true]]) { i.themeInfo = () => ({ installed: true, enabled: true, version }); i.isLightNow = () => light; out.push(i.lightNow()); }
    i.themeInfo = () => ({ installed: true, enabled: true, version: "2.0.1" }); i.openOptions("look"); out.push(!!one(".es-need")); i.closeOptions();
    i.themeInfo = () => ({ installed: true, enabled: true, version: "2.1.0" }); i.openOptions("look"); out.push(!!one(".es-need"));
    return out;
  });
  assert.deepEqual(seen, ["", "all", "", "", "full", "dim", "dim", true, false]);
  await done(page);
});

test("resting messages come with a level, never with a mix of one's own", async () => {
  const level = { burnin: true, idleMinutes: 3, restBlur: true, blackout: 10, mediaDim: false };
  for (const [saved, expected] of [[level, true], [{ ...level, idleMinutes: 7 }, false], [{ ...level, restChat: false }, false], [{ mode: "day" }, false]]) {
    const page = await eclipseSwitch({ enabled: true, saved });
    assert.equal(await page.evaluate(() => i.cfg.restChat), expected, JSON.stringify(saved));
    await done(page);
  }
});

test("the version the plugin asks for is not ahead of the theme", () => {
  const n = (v) => v.split(".").reduce((a, x) => a * 1000 + Number(x), 0);
  const min = /THEME_MIN = "([\d.]+)"/.exec(read("Plugins/EclipseSwitch/EclipseSwitch.plugin.js"))[1], theme = /@version\s+([\d.]+)/.exec(read("Themes/Eclipse/Eclipse.theme.css"))[1];
  assert.ok(n(min) <= n(theme), `${min} > ${theme}`);
});
