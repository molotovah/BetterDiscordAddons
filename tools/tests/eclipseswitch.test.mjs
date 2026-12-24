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
    for (const lang of ["en", "fr"]) {
      i.cfg.language = lang; i.closeOptions?.(); i.openOptions();
      const count = all(".es-nav button").length;
      if (count < 7) out.push(`${count} pages`);
      for (let n = 0; n < count; n++) {
        all(".es-nav button")[n].click();
        const name = `${lang} ${all(".es-nav button")[n].title}`;
        if (!all(".es-nav button")[n].classList.contains("on")) out.push(`${name}: not opened`);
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
