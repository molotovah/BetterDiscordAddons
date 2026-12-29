// Shared by the browser tests: opens an addon in headless Chromium on the invented data of tools/screenshots.
// No Discord and no account. Playwright is the one installed for the screenshots (`npm ci` in tools/screenshots).
import { readFileSync } from "node:fs";
import { chromium } from "../screenshots/node_modules/playwright/index.mjs";

export const root = new URL("../../", import.meta.url);
export const read = (file) => readFileSync(new URL(file, root), "utf8");
const NOW = new Date("2026-01-15T21:30:00+01:00"); // a Thursday evening, the clock of the invented data

let browser;
export const closeBrowser = () => browser?.close();

async function blank({ width = 1320, height = 900, classes = "theme-dark" } = {}) {
  browser ??= await chromium.launch();
  const context = await browser.newContext({ viewport: { width, height }, locale: "en-US", timezoneId: "Europe/Paris", colorScheme: "dark" });
  const page = await context.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  await page.clock.install({ time: NOW });
  await page.setContent(`<!doctype html><html class="${classes}" lang="en"><head><style>${read("Themes/Eclipse/Eclipse.theme.css")}</style><style>html,body{margin:0;background:#000;font-family:Inter,Arial,sans-serif}</style></head><body></body></html>`);
  await page.evaluate((v) => { window.__theme = v; }, /@version\s+(\S+)/.exec(read("Themes/Eclipse/Eclipse.theme.css"))[1]);
  await page.addScriptTag({ content: read("tools/screenshots/bd-mock.js") });
  await page.evaluate(() => {
    window.one = (q) => document.querySelector(q);
    window.all = (q) => [...document.querySelectorAll(q)];
  });
  return page;
}

/** VoiceRadar, started and filled with the invented data: `i` in the page is the running plugin. */
export async function voiceRadar(options) {
  const page = await blank(options);
  await page.evaluate((v) => { window.__version = v; }, /@version\s+(\S+)/.exec(read("Plugins/VoiceRadar/VoiceRadar.plugin.js"))[1]);
  await page.addScriptTag({ content: `{const module={exports:{}};${read("Plugins/VoiceRadar/VoiceRadar.plugin.js")}\nwindow.i=window.__inst=new module.exports();i.start();}` });
  await page.addScriptTag({ content: read("tools/screenshots/fixtures.js") });
  await page.evaluate(() => {
    i.save = () => { i.trackedIds = null; };
    // every text the plugin asks for: an unknown key or an empty placeholder is a mistake
    window.badTexts = new Set();
    const t = i.t.bind(i);
    i.t = (key, vars) => { const text = t(key, vars); if (!text || text === key || /\{\w+\}/.test(text)) window.badTexts.add(key); return text; };
    /** What does not fit: a page wider than its box, a control outside its block, a button on two lines. */
    window.misfits = () => [
      ...[".pc-modal-body", ".pc-around", ".pc-sheet", ".pc-peek-box"].map(one).filter((e) => e?.offsetParent !== null && e && e.scrollWidth > e.clientWidth).map((e) => `${e.className} is ${e.scrollWidth - e.clientWidth}px too wide`),
      ...all(".pc-group .pc-row").filter((r) => { const edge = r.closest(".pc-group").getBoundingClientRect().right + 1; return [...r.querySelectorAll("*")].some((e) => e.getBoundingClientRect().right > edge); }).map((r) => `outside its block: ${r.innerText.split("\n")[0]}`),
      ...all(".pc-modal .pc-stat-name").filter((e) => e.clientWidth < 60 && e.scrollWidth > e.clientWidth).map((e) => `name cut short: ${e.textContent}`),
      ...all(".pc-modal .pc-btn, .pc-peek .pc-btn").filter((b) => b.offsetHeight > 42).map((b) => `button on two lines: ${b.textContent}`)];
  });
  return page;
}

/** EclipseSwitch. `saved`: options already on disk; `enabled`: the plugin was in use before this version. */
export async function eclipseSwitch({ saved = null, enabled = false, ...options } = {}) {
  const page = await blank({ classes: "theme-dark theme-midnight", ...options });
  await page.evaluate(([saved, enabled]) => {
    if (saved) BdApi.Data.save("EclipseSwitch", "cfg", saved);
    BdApi.Plugins.isEnabled = () => enabled;
  }, [saved, enabled]);
  await page.evaluate((v) => { window.__version = v; }, /@version\s+(\S+)/.exec(read("Plugins/EclipseSwitch/EclipseSwitch.plugin.js"))[1]);
  await page.addScriptTag({ content: `{const module={exports:{}};${read("Plugins/EclipseSwitch/EclipseSwitch.plugin.js")}\nwindow.i=new module.exports();i.start();}` });
  return page;
}

/** FakeDeafen beside an invented user panel, in a call. */
export async function fakeDeafen({ locale = "en-US", ...options } = {}) {
  const page = await blank(options);
  await page.evaluate((l) => { window.__locale = l; }, locale);
  await page.addScriptTag({ content: read("tools/screenshots/fakedeafen-stage.js") });
  await page.addScriptTag({ content: `{const module={exports:{}};${read("Plugins/FakeDeafen/FakeDeafen.plugin.js")}\nwindow.i=new module.exports();i.start();}` });
  return page;
}
