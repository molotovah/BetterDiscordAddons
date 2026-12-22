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
const context = await browser.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2, locale: "en-US", timezoneId: "Europe/Paris", colorScheme: "dark" });
const page = await context.newPage();
// a fixed clock keeps the pictures identical from one run to the next
await page.clock.install({ time: new Date("2026-01-15T21:30:00+01:00") });
await page.setContent(`<!doctype html><html class="theme-dark" lang="en"><head><style>${theme}</style><style>html,body{margin:0;background:#000;font-family:"gg sans",Inter,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#e9e9ee}</style></head><body></body></html>`);
await page.evaluate((v) => { window.__version = v; }, /@version\s+(\S+)/.exec(plugin)[1]);
await page.addScriptTag({ content: read("tools", "screenshots", "bd-mock.js") });
await page.addScriptTag({ content: `const module = { exports: {} }; ${plugin}\nwindow.__inst = new module.exports(); window.__inst.start();` });
await page.addScriptTag({ content: read("tools", "screenshots", "fixtures.js") });

// ids of the invented data (see bd-mock.js)
const U = (n) => String(300000000000000000n + BigInt(n) * 1111111111111n + 17n); // fake person n
const CH = { lounge: "800000000000000001", raid: "800000000000000003", chill: "800000000000000004" };

// [file name, tab, ui state, side panel to open ("u", "c" or "s" followed by the id), optional text typed in the add box, optional scroll offset of the window body in px, optional people taken out of voice for this picture]
const shots = [
  ["voiceradar-live", "live", {}],
  ["voiceradar-following", "follow", { act: "overview", q: "", filter: "all" }],
  ["voiceradar-search", "follow", { q: "raid", filter: "all" }],
  ["voiceradar-add", "follow", { q: "", filter: "all" }, [], "mi"],
  ["voiceradar-squad", "follow", { q: "", filter: "squads" }, ["ssqdemo1"]],
  ["voiceradar-person", "follow", { q: "", filter: "users" }, [`u${U(3)}`]],
  ["voiceradar-channel", "follow", { q: "", filter: "channels" }, [`c${CH.raid}`]],
  ["voiceradar-activity", "activity", { act: "overview" }],
  ["voiceradar-rhythm", "activity", { act: "overview" }, [], undefined, 9999],
  ["voiceradar-trends", "activity", { act: "trends", trp: "weeks" }],
  ["voiceradar-habits", "activity", { act: "habits", hq: "" }, [], undefined, undefined, [U(0), U(2), U(3), U(4)]],
  ["voiceradar-habits-few", "activity", { act: "habits", hq: "", hFew: true }, [], undefined, 9999, [U(2), U(3), U(4)]],
  ["voiceradar-history", "activity", { act: "history", hiq: "" }],
  ["voiceradar-settings-notifications", "settings", { cat: "notif" }],
  ["voiceradar-settings-sounds", "settings", { cat: "sound" }],
  ["voiceradar-settings-quiet", "settings", { cat: "calm" }],
  ["voiceradar-settings-smart", "settings", { cat: "smart" }],
  ["voiceradar-settings-look", "settings", { cat: "look" }],
  ["voiceradar-settings-general", "settings", { cat: "general" }],
  ["voiceradar-report", "about", { about: "report", rep: { kind: "alert", what: "No alert when a friend joins a voice channel, but it shows in the history", exp: "", log: true } }],
  ["voiceradar-about", "about", { about: "changelog", clv: "0.23.0", clf: "all" }],
];
for (const [name, tab, ui, open = [], typed, scroll, away = []] of shots) {
  await page.evaluate(([tab, ui, open, away]) => {
    const i = window.__inst;
    i.current = new Map([...(window.__voiceNow ??= [...i.current])].filter(([u]) => !away.includes(u)));
    i.closeModal?.();
    Object.assign(i.state(), ui);
    i.openSettingsModal(tab);
    for (const k of open) i.openEntry({ u: "user", c: "channel", s: "squad" }[k[0]], k.slice(1), "alerts");
  }, [tab, ui, open, away]);
  if (scroll != null) await page.evaluate((y) => {
    const box = [...document.querySelectorAll(".pc-modal *")].filter((e) => e.scrollHeight > e.clientHeight + 30 && ["auto", "scroll"].includes(getComputedStyle(e).overflowY)).sort((a, b) => b.scrollHeight - a.scrollHeight)[0];
    if (box) box.scrollTop = y;
  }, scroll);
  if (typed) {
    const box = page.locator(".pc-modal .pc-add input").first();
    await box.focus();
    await box.pressSequentially(typed);
  }
  await page.waitForTimeout(400);
  const file = path.join(out, `${name}.png`);
  if (typed) { // the suggestion list floats outside the window box: take the whole area
    const r = await page.locator(".pc-modal").boundingBox();
    await page.screenshot({ path: file, clip: { x: r.x, y: r.y, width: r.width, height: Math.min(r.height, 520) }, animations: "disabled" });
  } else {
    await page.locator(".pc-modal").screenshot({ path: file, animations: "disabled" });
  }
  console.log("wrote", `${name}.png`);
}

// the card of one person, over the Live tab
await page.evaluate((u) => {
  const i = window.__inst;
  i.current = new Map(window.__voiceNow);
  i.modal?.remove(); i.modal = null;
  i.openSettingsModal("live");
  i.openPerson(u);
}, U(1));
await page.waitForTimeout(400);
await page.locator(".pc-modal").screenshot({ path: path.join(out, "voiceradar-card.png"), animations: "disabled" });
console.log("wrote voiceradar-card.png");

// a crowded channel with its list of people open; the crowd is taken out again afterwards
await page.evaluate(([raid]) => {
  const i = window.__inst, f = window.__fake;
  i.modal?.remove(); i.modal = null; i.sheet = null;
  window.__quiet = [...f.live[raid]];
  ["Aspen", "Bruno", "Cleo", "Dax", "Elio", "Fern", "Gus", "Hazel", "Iris", "Jonas", "Kit", "Luna", "Nico", "Opal", "Quinn", "Rio", "Sol", "Theo", "Uma", "Vera", "Yuki", "Zane"].forEach((name, n) => {
    const id = String(400000000000000000n + BigInt(n));
    f.users[id] = { id, globalName: name, username: name.toLowerCase(), bot: false, getAvatarURL: () => f.svg(name[0], (n * 47) % 360) };
    f.live[raid].push(id);
  });
  i.state().lvOpen = raid;
  i.openSettingsModal("live");
}, [CH.raid]);
await page.waitForTimeout(400);
await page.locator(".pc-modal").screenshot({ path: path.join(out, "voiceradar-live-people.png"), animations: "disabled" });
console.log("wrote voiceradar-live-people.png");
await page.evaluate(([raid]) => {
  const i = window.__inst, f = window.__fake;
  for (const id of f.live[raid]) if (id.startsWith("4")) delete f.users[id];
  f.live[raid] = window.__quiet;
  i.state().lvOpen = null;
}, [CH.raid]);

// the search box
await page.evaluate(() => { const i = window.__inst; i.modal?.remove(); i.modal = null; i.sheet = null; i.openSettingsModal("live"); i.openPalette(); });
await page.locator(".pc-pal-in").pressSequentially("ra");
await page.waitForTimeout(400);
await page.locator(".pc-modal").screenshot({ path: path.join(out, "voiceradar-palette.png"), animations: "disabled" });
console.log("wrote voiceradar-palette.png");

// the weekly activity summary report, built from the invented statistics against an empty starting point
await page.evaluate(() => {
  const i = window.__inst;
  i.modal?.remove(); i.modal = null;
  const cur = i.digestSnapshot();
  const base = { ts: Date.now() - 7 * 864e5, join: 0, leave: 0, ms: 0, byUser: {}, byChannel: {}, byHour: Array(24).fill(0), byDay: Array(7).fill(0), prev: { join: Math.round(cur.join * 0.8), ms: Math.round(cur.ms * 0.85) } };
  i.openDigest(i.buildDigest(base, cur, "weekly"));
});
await page.waitForTimeout(400);
await page.locator(".pc-dg").screenshot({ path: path.join(out, "voiceradar-summary.png"), animations: "disabled" });
console.log("wrote voiceradar-summary.png");
await page.evaluate(() => { window.__inst.digestModal?.remove(); window.__inst.digestModal = null; });

// toasts: a person joining, a squad alert and a leave, shown on a plain backdrop
await page.evaluate(([lounge, raid, u]) => {
  const i = window.__inst;
  i.modal?.remove(); i.modal = null;
  document.body.style.background = "#14151a";
  i.cfg.toastSecs = 0;
  i.toastHost.replaceChildren();
  i.showToast("Mira joined Lounge (Night Owls)", lounge, "join", u[0], { names: "Mira", single: true });
  i.showToast("Raid crew: Okami, Pixel, Rook in Raid Room (3/4)", raid, "join", u[1], { names: "Okami, Pixel and Rook", title: "Raid crew", figure: "3/4", vip: true, avatars: [u[1], u[3], u[4]], color: "#5865f2" });
  i.showToast("Juno left Lounge (Night Owls)", lounge, "leave", u[2], { names: "Juno", single: true });
}, [CH.lounge, CH.raid, [0, 1, 2, 3, 4].map(U)]);
await page.waitForTimeout(400);
const box = await page.evaluate(() => {
  const r = [...document.querySelectorAll(".pc-toast")].map((e) => e.getBoundingClientRect());
  const x = Math.min(...r.map((b) => b.left)), y = Math.min(...r.map((b) => b.top));
  return { x: x - 16, y: y - 16, width: Math.max(...r.map((b) => b.right)) - x + 32, height: Math.max(...r.map((b) => b.bottom)) - y + 32 };
});
await page.screenshot({ path: path.join(out, "voiceradar-toast.png"), clip: box, animations: "disabled" });
console.log("wrote voiceradar-toast.png");

// The page behind the window is empty here, so the black dial shows the value measured on the real Friends page.
// EclipseSwitch: the title bar menu and the four option pages, in a fresh page (its own plugin instance and storage)
const esOut = path.join(root, "Plugins", "EclipseSwitch", "screenshots");
mkdirSync(esOut, { recursive: true });
const esPlugin = read("Plugins", "EclipseSwitch", "EclipseSwitch.plugin.js");
const es = await context.newPage();
await es.clock.install({ time: new Date("2026-01-15T21:30:00+01:00") });
await es.setContent(`<!doctype html><html class="theme-dark theme-midnight" lang="en"><head><style>${theme}</style><style>html,body{margin:0;background:#000;font-family:"gg sans",Inter,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#e9e9ee}</style></head><body></body></html>`);
await es.addScriptTag({ content: read("tools", "screenshots", "bd-mock.js") });
await es.addScriptTag({ content: `const module = { exports: {} }; ${esPlugin}\nwindow.__es = new module.exports(); window.__es.cfg.language = "en"; window.__es.cfg.mode = "auto"; window.__es.blackShare = () => 94; window.__es.start();` });
await es.evaluate(() => { // invented statistics: two weeks of use
  const i = window.__es, days = {}, total = {};
  for (let k = 0; k < 14; k++) {
    const d = new Date(); d.setDate(d.getDate() - k);
    const x = { full: 3000 + ((k * 37) % 11) * 420, dim: 7000 + ((k * 53) % 13) * 600, black: 2400 + ((k * 29) % 7) * 900, night: 13000, shifts: 40 + ((k * 17) % 9) * 5, blackouts: 1 + (k % 4) };
    days[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`] = x;
    for (const q in x) total[q] = (total[q] ?? 0) + x[q];
  }
  i.stats = { since: Date.now() - 13 * 864e5, days, total };
});
await es.evaluate(() => window.__es.togglePopup());
await es.waitForTimeout(300);
await es.locator(".es-modes button").nth(0).hover();
await es.waitForTimeout(500);
const pb = await es.evaluate(() => { const r = document.querySelector(".es-modes").getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
await es.screenshot({ path: path.join(esOut, "eclipseswitch-menu.png"), clip: { x: Math.max(0, pb.x - 340), y: pb.y - 52, width: pb.w + 350, height: pb.h + 52 + 110 }, animations: "disabled" });
console.log("wrote eclipseswitch-menu.png");
await es.evaluate(() => window.__es.closePopup());
for (const [name, tab] of [["eclipseswitch-oled", "oled"], ["eclipseswitch-stats", "stats"], ["eclipseswitch-settings", "daynight"], ["eclipseswitch-general", "general"], ["eclipseswitch-look", "look"]]) {
  await es.evaluate((tab) => { const i = window.__es; if (i.modal) i.closeOptions(); i.tab = tab; i.openOptions(); }, tab);
  await es.waitForTimeout(300);
  await es.locator(".es-modal").screenshot({ path: path.join(esOut, `${name}.png`), animations: "disabled" });
  console.log("wrote", `${name}.png`);
}
await browser.close();
