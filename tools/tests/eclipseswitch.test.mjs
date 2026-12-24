// EclipseSwitch: every option page, and the promise that an update never changes what someone sees.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { closeBrowser, eclipseSwitch } from "./harness.mjs";

after(closeBrowser);

const done = async (page) => { assert.deepEqual(page.errors, []); await page.context().close(); };

test("every page of the options opens and fits, in both languages", async () => {
  const page = await eclipseSwitch();
  const found = await page.evaluate(() => {
    const out = [];
    i.pluginVersion = "99.0.0"; // the longest navigation: with the update badge
    for (const lang of ["en", "fr"]) {
      i.cfg.language = lang; i.closeOptions?.(); i.openOptions();
      const count = all(".es-nav button").length;
      if (count < 7) out.push(`${count} pages`);
      for (let n = 0; n < count; n++) {
        all(".es-nav button")[n].click();
        const name = `${lang} ${all(".es-nav button")[n].title}`;
        if (!all(".es-nav button")[n].classList.contains("on")) out.push(`${name}: not opened`);
        for (const b of all(".es-nav button")) if (b.scrollWidth > b.clientWidth || b.lastChild.getBoundingClientRect().right > b.getBoundingClientRect().right - 6) out.push(`${name}: navigation label cut, ${b.title}`);
        for (const e of all(".es-modal, .es-modal *")) if (e.scrollWidth > e.clientWidth + 1 && ["auto", "scroll"].includes(getComputedStyle(e).overflowY)) out.push(`${name}: ${e.className} too wide`);
      }
    }
    return out;
  });
  assert.deepEqual(found, []);
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => !!i.modal), false);
  await done(page);
});

const LOOK = ["mode", "accent", "idleMinutes", "restBlur", "blackout", "warm"];
const look = (page) => page.evaluate((keys) => keys.map((k) => i.cfg[k]), LOOK);

test("a first install gets the OLED defaults", async () => {
  const page = await eclipseSwitch();
  assert.deepEqual(await look(page), ["night", "server", 3, true, 10, "soft"]);
  await done(page);
});

test("an update keeps the look of someone who never touched an option", async () => {
  const page = await eclipseSwitch({ enabled: true });
  assert.deepEqual(await look(page), ["auto", "default", 5, false, 0, "off"]);
  await done(page);
});

test("an update keeps saved options", async () => {
  const page = await eclipseSwitch({ enabled: true, saved: { mode: "day", idleMinutes: 9 } });
  assert.deepEqual(await look(page), ["day", "default", 9, false, 0, "off"]);
  await done(page);
});

/** The published plugin, one version ahead, with what would be written on the disk kept in `did`. */
const published = () => {
  window.did = []; window.offline = false;
  const js = `/**\n * @name EclipseSwitch\n * @version 99.0.0\n */\nconst CHANGELOG = [\n  { v: "99.0.0", d: "2099-01-01", c: [\n    ["n", "Moon mode: night on the moon", "Mode lune : la nuit sur la lune", "look"],\n    ["f", "Hidden fix", "Correction"]] },\n  { v: "1.0.0", d: "2020-01-01", c: [\n    ["n", "Old thing", "Vieux truc", "look"]] },\n];\nmodule.exports = class {\n};\n`;
  const css = "/**\n * @name Eclipse\n * @version 99.1.0\n */\n:root{--eclipse-x:1}";
  BdApi.Net.fetch = async (url) => { if (window.offline) throw new Error("offline"); return { ok: true, text: async () => (url.endsWith(".css") ? css : js) }; };
  i.themeInfo = () => ({ installed: true, enabled: true, version: "1.0.0" });
  i.installTheme = async () => { did.push("theme"); i.remoteVersion = null; };
  window.require = (m) => (m === "fs" ? { writeFileSync: (file, text) => did.push(text === js ? file.split("/").pop() : "wrong content") } : { join: (...x) => x.filter(Boolean).join("/") });
  window.settle = async () => { for (let k = 0; k < 30; k++) await null; };
};

test("updates: What's new shows both, what the plugin brings, and installs on a click", async () => {
  for (const [width, lang] of [[1320, "en"], [700, "fr"]]) {
    const page = await eclipseSwitch({ enabled: true, width });
    await page.evaluate(published);
    const seen = await page.evaluate(async (lang) => {
      i.cfg.language = lang; i.openOptions("news");
      const out = [], check = () => all(".es-upfoot button")[1], ups = () => all(".es-up.has .es-act");
      window.offline = true; check().click(); out.push(check().disabled); await settle(); out.push(!!one(".es-err"), ups().length);
      window.offline = false; check().click(); await settle();
      const text = one(".es-page .es-card").innerText;
      out.push(!!one(".es-err"), ups().length, /99\.0\.0/.test(text), /99\.1\.0/.test(text), /Moon mode|Mode lune/.test(text), /Hidden|Correction|Old|Vieux/.test(text), did.length);
      out.push(one(".es-n.upd").textContent === i.t("upd.badge"), one(".es-btn").classList.contains("upd"), one(".es-page").scrollWidth <= one(".es-page").clientWidth);
      ups()[1].click(); await settle(); ups()[0].click(); await settle(); out.push(did.join(), i.cfg.openNews);
      return out;
    }, lang);
    assert.deepEqual(seen, [true, true, 0, false, 2, true, true, true, false, 0, true, true, true, "theme,EclipseSwitch.plugin.js", "99.0.0"], `${width}`);
    await done(page);
  }
});

test("updates: installed without a click only when the option is on and nothing is open", async () => {
  const page = await eclipseSwitch({ enabled: true });
  await page.evaluate(published);
  const seen = await page.evaluate(async () => {
    const out = [i.cfg.updateCheck, i.cfg.autoUpdate], turn = async () => { await i.autoInstall(); out.push(did.join()); };
    await i.checkUpdates(); await turn();
    i.cfg.autoUpdate = true; i.openOptions(); await turn();
    i.closeOptions(); i.togglePopup(); await turn();
    i.closePopup(); i.cfg.updateCheck = false; await turn();
    i.cfg.updateCheck = true; await turn(); await i.checkUpdates(); await turn(); // one try per version
    out.push(i.cfg.openNews);
    return out;
  });
  assert.deepEqual(seen, [true, false, "", "", "", "", "theme,EclipseSwitch.plugin.js", "theme,EclipseSwitch.plugin.js", ""]);
  await done(page);
});

test("What's new: counted until it is read, never on a first install, and each line opens its page", async () => {
  const fresh = await eclipseSwitch();
  assert.equal(await fresh.evaluate(() => i.unread()), 0);
  await done(fresh);
  const page = await eclipseSwitch({ enabled: true });
  const seen = await page.evaluate(() => {
    const out = [i.unread() > 0]; i.openOptions("oled"); out.push(one(".es-n")?.textContent === String(i.unread()));
    one(".es-nav-end").click(); out.push(i.unread(), all(".es-tag").length > 0, !!one(".es-n"));
    const lines = all("button.es-item").length, wrong = [];
    for (let n = 0; n < lines; n++) { one(".es-nav-end").click(); const b = all("button.es-item")[n]; b.click(); if (i.tab === "news" || !b.title.endsWith(one(".es-nav .on").title)) wrong.push(b.innerText); }
    out.push(lines > 5, wrong, document.activeElement === one(".es-nav .on"));
    return out;
  });
  assert.deepEqual(seen, [true, true, 0, true, false, true, [], true]);
  await done(page);
});

test("protection: a level says what it does, a change by hand unfolds the options", async () => {
  const page = await eclipseSwitch();
  const seen = await page.evaluate(async () => {
    i.cfg.language = "en"; i.openOptions("oled");
    const fold = () => one(".es-more"), out = [fold().open, one(".es-seg .on").dataset.v];
    fold().open = true; await new Promise((r) => { setTimeout(r, 0); });
    const box = one(".es-num input"); box.focus(); box.value = 7; box.dispatchEvent(new Event("change"));
    out.push(i.cfg.idleMinutes, fold().open, !!one(".es-seg .on"), document.activeElement === one(".es-num input"));
    all(".es-seg button")[2].click(); out.push(i.cfg.idleMinutes, i.cfg.mediaDim);
    return out;
  });
  assert.deepEqual(seen, [false, "balanced", 7, true, false, true, 1, true]);
  await done(page);
});
