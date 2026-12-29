// Renders the FakeDeafen button and its options with an invented account (fakedeafen-stage.js). No Discord.
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../../", import.meta.url), read = (file) => readFileSync(new URL(file, root), "utf8");
const out = new URL("Plugins/FakeDeafen/screenshots/", root);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 376, height: 330 }, deviceScaleFactor: 2, colorScheme: "dark" });
await page.setContent(`<!doctype html><html class="theme-dark" lang="en"><head><style>${read("Themes/Eclipse/Eclipse.theme.css")}</style><style>html,body{margin:0;background:#000;font-family:Inter,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}</style></head><body></body></html>`);
for (const file of ["bd-mock.js", "fakedeafen-stage.js"]) await page.addScriptTag({ content: read(`tools/screenshots/${file}`) });
await page.addScriptTag({ content: `{const module={exports:{}};${read("Plugins/FakeDeafen/FakeDeafen.plugin.js")}\nwindow.i=new module.exports();i.start();}` });

const shot = async (name) => {
  await page.waitForTimeout(300);
  const clip = await page.evaluate(() => { const top = (document.querySelector(".fd-pop") ?? document.querySelector("#stage")).getBoundingClientRect().top - 16; return { x: 0, y: top, width: innerWidth, height: innerHeight - top }; });
  await page.screenshot({ path: fileURLToPath(new URL(`${name}.png`, out)), clip, animations: "disabled" });
  console.log("wrote", `${name}.png`);
};
await shot("fakedeafen-off");
await page.evaluate(() => i.toggle());
await shot("fakedeafen-on");
await page.locator(".fd-btn").click({ button: "right" });
await page.evaluate(() => document.activeElement.blur());
await shot("fakedeafen-options");
await browser.close();
