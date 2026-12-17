// Renders VoiceRadar in headless Chromium with invented data and writes Plugins/VoiceRadar/screenshots/*.png.
// No Discord, no account, no personal data: see bd-mock.js and fixtures.js.
import { chromium } from "playwright";
import { readFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..", "..");
const out = path.join(root, "Plugins", "VoiceRadar", "screenshots");
mkdirSync(out, { recursive: true });

const read = (...p) => readFileSync(path.join(root, ...p), "utf8");
const plugin = read("Plugins", "VoiceRadar", "VoiceRadar.plugin.js");
const theme = read("Themes", "Eclipse", "Eclipse.theme.css");

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 2, locale: "en-US", timezoneId: "Europe/Paris", colorScheme: "dark" });
const page = await context.newPage();
// a fixed clock keeps the pictures identical from one run to the next
await page.clock.install({ time: new Date("2026-01-15T21:30:00+01:00") });
await page.setContent(`<!doctype html><html class="theme-dark" lang="en"><head><style>${theme}</style><style>html,body{margin:0;background:#000;font-family:"gg sans",Inter,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#e9e9ee}</style></head><body></body></html>`);
await page.addScriptTag({ content: read("tools", "screenshots", "bd-mock.js") });
await page.addScriptTag({ content: `const module = { exports: {} }; ${plugin}\nwindow.__inst = new module.exports(); window.__inst.start();` });
await page.addScriptTag({ content: read("tools", "screenshots", "fixtures.js") });
await page.evaluate(() => { document.querySelectorAll(".pc-toasts").forEach((e) => e.remove()); });

const shots = [
  ["voiceradar-following", "follow", { act: "overview", q: "", filter: "all" }],
  ["voiceradar-search", "follow", { q: "raid", filter: "all" }],
  ["voiceradar-activity", "activity", { act: "overview" }],
  ["voiceradar-habits", "activity", { act: "habits", hq: "" }, ["h300000000000000017"]],
  ["voiceradar-history", "activity", { act: "history", hiq: "" }],
  ["voiceradar-settings", "settings", { cat: "notif" }],
];
for (const [name, tab, ui, open = []] of shots) {
  await page.evaluate(([tab, ui, open]) => {
    const i = window.__inst;
    i.modal?.remove(); i.modal = null;
    i.openSettingsModal(tab); i.modal.remove(); i.modal = null; // creates the `ui` state
    Object.assign(i.ui, ui);
    i.openRows.clear(); open.forEach((k) => i.openRows.add(k));
    i.openSettingsModal(tab);
  }, [tab, ui, open]);
  await page.waitForTimeout(400);
  await page.locator(".pc-modal").screenshot({ path: path.join(out, `${name}.png`), animations: "disabled" });
  console.log("wrote", `${name}.png`);
}
await browser.close();
