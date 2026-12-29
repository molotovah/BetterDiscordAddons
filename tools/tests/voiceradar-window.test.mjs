// VoiceRadar: every page in every layout, the side panel, the search, the keyboard and the title bar preview.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { closeBrowser, voiceRadar } from "./harness.mjs";

after(closeBrowser);

const done = async (page) => {
  assert.deepEqual(page.errors, [], "errors in the page");
  assert.deepEqual(await page.evaluate(() => [...badTexts]), [], "unknown texts or empty placeholders");
  await page.context().close();
};

/** The fullest case: every option on, thirty more people, long names. */
const crowd = () => {
  Object.assign(i.cfg, { mode: "both", sound: true, quietOn: true, quietWeekend: true, focusGame: true, focusVoice: true, habitLearn: true, absenceOn: true, digest: "weekly", showButton: true });
  const channel = Object.keys(__fake.live)[0];
  for (let n = 0; n < 30; n++) {
    const id = String(500000000000000000n + BigInt(n));
    __fake.users[id] = { id, globalName: n % 2 ? `Person ${n}` : `A very long display name that never seems to end ${n}`, username: `p${n}`, bot: false, getAvatarURL: () => null };
    i.cfg.users[id] = { join: true, leave: true, vip: true };
    i.stats.byUser[id] = { name: "x", join: 1000 + n, leave: 3, ms: 9e8 + n };
    for (const day of Object.keys(i.trends.days).slice(-40)) { const d = i.trends.days[day]; d.u[id] = [3 + (n % 4), 36e5 * (n % 5)]; d.w[id] = { [channel]: 36e5 * (n + 1) }; d.c[id] = [n, 36e5 * n]; }
    i.history.unshift({ ts: Date.now() - n * 3e5, uid: id, name: "x", cid: channel, channel: "A voice channel with a really long name", guild: "A server with a long name as well", type: n % 2 ? "join" : "leave", dur: 4e6 });
  }
  i.trends.cs = i.dayKey(Date.now() - 2 * 864e5); // the note on the first day shows
  i.trackedIds = null;
};
const nothing = () => {
  Object.assign(i.cfg, { users: {}, channels: {}, squads: {}, notes: {} });
  i.stats = i.emptyStats(); i.trends.days = {}; i.history = []; i.habits = { users: {} }; i.missed.list = []; i.current.clear(); i.trackedIds = null;
};

for (const [name, fill] of [["usual", () => {}], ["fullest", crowd], ["empty", nothing]]) {
  test(`${name} data: every page fits, in both languages, at every width`, async () => {
    const page = await voiceRadar();
    await page.evaluate(fill);
    const found = [];
    for (const width of [1320, 1200, 1100, 940]) {
      await page.setViewportSize({ width, height: 900 });
      for (const lang of ["en", "fr"]) for (const density of ["cosy", "dense"]) {
        found.push(...await page.evaluate(([lang, density, width]) => {
          i.closeModal?.();
          Object.assign(i.cfg, { language: lang, density });
          const out = [], look = (where) => out.push(...misfits().map((x) => `${width} ${lang} ${density} ${where}: ${x}`));
          for (const tab of ["live", "activity", "settings", "news"]) {
            i.goTab(tab); look(tab);
            if (!one(".pc-modal-body").innerText.trim()) out.push(`${width} ${lang} ${tab}: blank page`);
          }
          i.goTab("activity");
          for (const n of [0, 1, 2]) for (const m of [0, 1, 2]) {
            all(".pc-act-bar .pc-seg")[0].children[n].click(); all(".pc-act-bar .pc-seg")[1].children[m].click();
            look(`activity, period ${n}, metric ${m}`);
          }
          return out;
        }, [lang, density, width]));
      }
    }
    assert.deepEqual(found, []);
    await done(page);
  });
}

test("Settings: controls, titles and blocks are lined up, everything on or off", async () => {
  const page = await voiceRadar();
  const found = [];
  for (const width of [1500, 1200, 1100]) for (const full of [true, false]) for (const lang of ["en", "fr"]) for (const density of ["cosy", "dense"]) {
    await page.setViewportSize({ width, height: 900 });
    found.push(...await page.evaluate(([width, full, lang, density]) => {
      i.closeModal?.();
      for (const k of ["sound", "quietOn", "quietWeekend", "focusGame", "focusVoice", "habitLearn", "absenceOn", "showButton", "hotkeyOn", "syncOn"]) i.cfg[k] = full;
      Object.assign(i.cfg, { mode: "both", digest: full ? "weekly" : "off", language: lang, density });
      i.goTab("settings");
      const where = `${width} ${lang} ${density} ${full ? "on" : "off"}`, out = [], box = (e) => e.getBoundingClientRect(), name = (r) => r.querySelector(".pc-row-title").textContent;
      const same = (what, list) => { const values = [...new Set(list.map(([, v]) => Math.round(v * 2) / 2))]; if (values.length > 1) out.push(`${where} ${what}: ${list.map(([n, v]) => `${n} ${Math.round(v)}`).join(", ")}`); };
      const secs = all(".pc-setsec"), columns = [...new Set(secs.map((x) => Math.round(box(x).left)))].map((x) => secs.filter((e) => Math.round(box(e).left) === x));
      if (columns.length !== (width >= 1200 ? 2 : 1)) out.push(`${where}: ${columns.length} columns`);
      if (columns.length === 2) columns[0].forEach((e, n) => { // two blocks side by side: same title line, same top and bottom of the card
        const pair = [e, columns[1][n]], card = (x) => box(x.querySelector(".pc-group"));
        same(`pair ${n + 1}, title`, pair.map((x) => [x.dataset.cat, box(x.firstChild).top]));
        same(`pair ${n + 1}, top`, pair.map((x) => [x.dataset.cat, card(x).top]));
        same(`pair ${n + 1}, bottom`, pair.map((x) => [x.dataset.cat, card(x).bottom]));
      });
      for (const col of columns) {
        const rows = col.flatMap((x) => [...x.querySelectorAll(".pc-row")]), arrow = (r) => r.lastElementChild.classList.contains("pc-ico");
        same("right edge", rows.filter((r) => !arrow(r)).map((r) => [name(r), box(r.lastElementChild).right]));
        same("title", rows.filter((r) => !r.classList.contains("sub")).map((r) => [name(r), box(r.querySelector(".pc-row-title")).left]));
        same("title of an option", rows.filter((r) => r.classList.contains("sub")).map((r) => [name(r), box(r.querySelector(".pc-row-title")).left]));
      }
      const rows = all(".pc-settings .pc-row"), kind = (q) => rows.flatMap((r) => [...r.querySelectorAll(q)].map((e) => [name(r), box(e).width]));
      same("lists", kind(".pc-select")); same("numbers", kind(".pc-num")); same("hours", kind("input[type=time]"));
      same("height of a control", rows.flatMap((r) => [...r.querySelectorAll(".pc-select, .pc-num, input[type=time], input[readonly]")].map((e) => [name(r), box(e).height])));
      same("height of a row", rows.filter((r) => (r.querySelector(".pc-desc")?.offsetHeight ?? 0) < 20).map((r) => [name(r), box(r).height]));
      for (const r of rows) {
        if (box(r.querySelector(".pc-row-title")).height > 26) out.push(`${where}: title on two lines: ${name(r)}`);
        if (width === 1500 && (r.querySelector(".pc-desc")?.offsetHeight ?? 0) > 20) out.push(`${where}: help on two lines: ${name(r)}`);
      }
      same("height of a block title", all(".pc-settings .pc-set-h").map((e) => [e.textContent, box(e).height]));
      return out;
    }, [width, full, lang, density]));
  }
  assert.deepEqual(found, []);
  await done(page);
});

test("Settings: sections stand apart from the page, and their title stays in view", async () => {
  const page = await voiceRadar({ width: 1500 });
  for (const theme of ["dark", "light"]) {
    const seen = await page.evaluate((theme) => {
      document.documentElement.className = `theme-${theme}`;
      i.closeModal?.(); i.goTab("settings");
      const body = one(".pc-modal-body"), colour = (q) => getComputedStyle(one(q)).backgroundColor, heads = all(".pc-set-h");
      body.scrollTop = 200;
      const top = body.getBoundingClientRect().top, stuck = heads.slice(0, 2).map((e) => Math.round(e.getBoundingClientRect().top - top));
      return { lifted: colour(".pc-settings .pc-group") !== colour(".pc-modal"), icons: heads.every((e) => e.querySelector("svg")?.children.length), sections: heads.length, stuck };
    }, theme);
    assert.deepEqual(seen, { lifted: true, icons: true, sections: 8, stuck: [0, 0] }, theme);
  }
  await done(page);
});

test("the panel of a person, a channel, a squad and each About page opens and fits", async () => {
  const page = await voiceRadar();
  const found = await page.evaluate(() => {
    const out = [];
    for (const lang of ["en", "fr"]) {
      i.cfg.language = lang; i.closeModal?.(); i.state().shMore = true;
      for (const [kind, id] of [...Object.keys(i.cfg.users).map((x) => ["user", x]), ...Object.keys(i.cfg.channels).map((x) => ["channel", x]), ...Object.keys(i.cfg.squads).map((x) => ["squad", x])]) {
        i.goTab("live"); i.openEntry(kind, id);
        if (!i.sheet?.innerText.trim()) out.push(`${kind} blank`);
        out.push(...misfits().map((x) => `${lang} ${kind}: ${x}`));
      }
      for (const id of ["report", "credits"]) {
        i.openHelp(id);
        if (i.modalTab !== "settings" || !i.sheet?.innerText.trim()) out.push(`${id} blank`);
        out.push(...misfits().map((x) => `${lang} ${id}: ${x}`));
      }
    }
    return out;
  });
  assert.deepEqual(found, []);
  await done(page);
});

test("the figures of Activity match the record", async () => {
  const page = await voiceRadar();
  const [shown, wanted] = await page.evaluate(() => {
    const sum = (n) => { let j = 0; for (let k = 0; k < n; k++) { const d = new Date(); d.setDate(d.getDate() - k); j += i.trends.days[i.dayKey(d.getTime())]?.j ?? 0; } return String(j); };
    i.goTab("activity");
    return [[0, 1].map((n) => { all(".pc-act-bar .pc-seg")[0].children[n].click(); return one(".pc-kpi b").textContent; }), [sum(7), sum(30)]];
  });
  assert.deepEqual(shown, wanted);
  await done(page);
});

test("channels and time with me follow the period, and are compared only when their own record is long enough", async () => {
  const page = await voiceRadar();
  const seen = await page.evaluate(() => {
    const lists = () => all(".pc-act-bar ~ .pc-cols")[0], figs = (n) => [...lists().children[n].querySelectorAll(".pc-stat-fig")].map((e) => e.firstChild.textContent).filter((x) => x !== "0" && x !== "0 min"); // 0: only in the period before
    const since = () => /counted since/.test(one(".pc-act-bar + .pc-desc").textContent), chips = (n) => lists().children[n].querySelectorAll(".pc-delta").length;
    const pick = (group, n) => all(".pc-act-bar .pc-seg")[group].children[n].click();
    const back = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return i.dayKey(d.getTime()); };
    const sum = (n, get) => { const o = {}; for (let k = 0; k < n; k++) for (const [id, v] of get(i.trends.days[back(k)] ?? {})) o[id] = (o[id] ?? 0) + v; return Object.values(o).filter(Boolean).sort((a, b) => b - a); };
    const joins = (d) => Object.entries(d.c ?? {}).map(([id, x]) => [id, x[0]]), shared = (d) => Object.entries(d.w ?? {}).map(([id, by]) => [id, Object.values(by).reduce((a, b) => a + b, 0)]);
    i.goTab("activity"); pick(0, 0); pick(1, 0);
    const out = { channels: figs(1), wantChannels: sum(7, joins).slice(0, 5).map(String), chips: chips(1) > 0, plain: !since() };
    pick(1, 2); out.you = figs(0); out.wantYou = sum(7, shared).slice(0, 5).map((ms) => i.fmtDur(ms));
    i.trends.cs = back(3); pick(1, 0); // the record of the channels began three days ago
    out.young = [chips(0) > 0, chips(1), since()];
    i.trends.cs = back(10); pick(1, 0); // it covers the period, not the one before
    out.covered = [chips(1), since()];
    // just updated: nothing counted yet must not read as "no time shared"
    i.trends.cs = back(0); for (const d of Object.values(i.trends.days)) { delete d.c; delete d.w; }
    out.fresh = [0, 2].map((m) => { pick(1, m); return lists().children[1].querySelector(".pc-empty")?.textContent; });
    return out;
  });
  assert.deepEqual(seen.fresh, Array(2).fill("Nothing counted yet: it fills in as people come and go in voice."));
  assert.deepEqual(seen.channels, seen.wantChannels);
  assert.deepEqual(seen.you, seen.wantYou);
  assert.ok(seen.you.length && seen.chips && seen.plain);
  assert.deepEqual(seen.young, [true, 0, true]);
  assert.deepEqual(seen.covered, [0, false]);
  await done(page);
});

test("the history moves into the page when the right column disappears, and back", async () => {
  const page = await voiceRadar({ width: 1100 });
  await page.evaluate(() => i.goTab("activity"));
  const where = (q) => page.waitForFunction((q) => { const seen = all(".pc-history").filter((e) => e.offsetParent); return seen.length === 1 && !!seen[0].closest(q); }, q, { polling: 50, timeout: 5000 });
  await where(".pc-around");
  await page.setViewportSize({ width: 940, height: 900 }); await where(".pc-modal-body");
  await page.setViewportSize({ width: 1100, height: 900 }); await where(".pc-around");
  await done(page);
});

test("keyboard: pages by number, Escape closes one layer at a time", async () => {
  const page = await voiceRadar();
  await page.evaluate(() => { i.goTab("live"); one(".pc-nav button").focus(); });
  for (const [key, tab] of [["2", "activity"], ["3", "settings"], ["1", "live"]]) {
    await page.keyboard.press(key);
    assert.equal(await page.evaluate(() => i.modalTab), tab);
  }
  await page.evaluate(() => { i.openHelp("credits"); i.openPalette(); });
  const layers = () => page.evaluate(() => [!!i.palette, !!i.sheet, !!i.modal]);
  await page.evaluate(() => i.closePalette());
  assert.deepEqual(await layers(), [false, true, true]);
  await page.keyboard.press("Control+k"); assert.deepEqual(await layers(), [true, true, true]);
  await page.keyboard.press("Escape"); assert.deepEqual(await layers(), [false, true, true]);
  await page.keyboard.press("Escape"); assert.deepEqual(await layers(), [false, false, true]);
  await page.keyboard.press("Escape"); assert.deepEqual(await layers(), [false, false, false]);
  await done(page);
});

test("the search finds a person, and a setting which it lights up", async () => {
  const page = await voiceRadar();
  const search = async (text) => { await page.evaluate(() => { i.goTab("live"); i.openPalette(); }); await page.locator(".pc-pal-in").fill(text); await page.keyboard.press("Enter"); };
  await search("okami");
  assert.equal(await page.evaluate(() => i.userName(i.sheet?.entry.id)), "Okami");
  await search("accent");
  assert.deepEqual(await page.evaluate(() => [i.modalTab, one(".pc-row.flash .pc-row-title")?.textContent]), ["settings", "Accent colour"]);
  await done(page);
});

test("a switch in Settings keeps the scroll and the keyboard position", async () => {
  const page = await voiceRadar();
  const kept = await page.evaluate(() => {
    i.goTab("settings");
    const body = one(".pc-modal-body"), box = () => one('[data-cat="calm"] input[type=checkbox]');
    body.scrollTop = 150; box().focus({ preventScroll: true }); const was = i.cfg.quietOn; box().click();
    return [body.scrollTop, document.activeElement === box(), i.cfg.quietOn !== was];
  });
  assert.deepEqual(kept, [150, true, true]);
  await done(page);
});

test("erasing asks for a second click", async () => {
  const page = await voiceRadar();
  const left = await page.evaluate(() => {
    i.goTab("settings");
    const button = [...one('[data-cat="data"]').querySelectorAll(".pc-btn")].at(-1), out = [i.history.length > 0];
    button.click(); out.push(i.history.length > 0); button.click(); out.push(i.history.length > 0);
    return out;
  });
  assert.deepEqual(left, [true, true, false]);
  await done(page);
});

test("title bar preview: opens on hover, joins, closes", async () => {
  const page = await voiceRadar();
  await page.evaluate(() => { window.joined = []; i.joinChannel = (...a) => joined.push(a); });
  const hover = async () => { await page.mouse.move(600, 600); await page.clock.runFor(500); await page.locator(".pc-bar-btn").hover(); await page.clock.runFor(400); };
  await hover();
  assert.equal(await page.evaluate(() => all(".pc-peek-row").length), 3, "two channels and the people in a game");
  assert.deepEqual(await page.evaluate(() => misfits()), []);
  await page.locator(".pc-peek-row .pc-btn").first().click();
  assert.deepEqual(await page.evaluate(() => [joined, !!i.peek, !!i.modal]), [[["800000000000000003", true]], false, false]);
  await hover(); await page.mouse.move(300, 700); await page.clock.runFor(500);
  assert.equal(await page.evaluate(() => !!i.peek), false, "leaving closes it");
  await page.locator(".pc-bar-btn").focus(); await page.keyboard.press("ArrowDown");
  assert.equal(await page.evaluate(() => i.peek.contains(document.activeElement)), true);
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => !i.peek && document.activeElement === i.button), true);
  await done(page);
});

test("View shows the channel without joining it, from the page, the panel, the search and the menus", async () => {
  const page = await voiceRadar();
  const seen = await page.evaluate(() => {
    const out = {}, went = [], joined = [];
    i.Transition = { transitionTo: (to) => went.push(to) };
    i.ChannelActions = { selectVoiceChannel: (id) => joined.push(id) };
    const [cid, uids] = i.busyChannels()[0], uid = uids[0], path = `/channels/${i.ChannelStore.getChannel(cid).guild_id}/${cid}`;
    const check = (name, press) => { went.length = 0; press(); out[name] = [went.join() === path, !!i.modal]; };
    i.goTab("live");
    const eyes = all('.pc-chan .pc-iconbtn[aria-label="Show the channel without joining it"]');
    out.cards = eyes.length === all(".pc-chan").length && eyes.length > 0;
    check("card", () => eyes[0].click());
    const panel = (kind, id) => () => { i.openEntry(kind, id); [...all(".pc-sheet .pc-btn")].find((b) => b.textContent === "View").click(); };
    check("person", panel("user", uid));
    check("channel", panel("channel", cid));
    const sid = Object.keys(i.cfg.squads)[0];
    i.cfg.squads[sid].members = uids; i.trackedIds = null;
    check("squad", panel("squad", sid));
    check("search", () => { i.goTab("live"); i.openPalette(); const box = one(".pc-pal input"); box.value = "view"; box.dispatchEvent(new Event("input", { bubbles: true })); [...all(".pc-pal-list [role=option]")].find((e) => e.querySelector(".pc-opt-name").textContent === `View ${i.channelWhere(cid)}`).click(); });
    const menus = {};
    i.addMenu = (tree, id, state, sections) => { menus[id] = sections.flat(); };
    i.patchUserMenu({}, { user: { id: uid } });
    i.patchChannelMenu({}, { channel: { id: cid, type: 2 } });
    check("user menu", () => menus["presence-checker-user"].find((x) => x.id === "pc-u-view").action());
    check("channel menu", () => menus["presence-checker-channel"].find((x) => x.id === "pc-ch-view").action());
    return { out, joined };
  });
  const ok = [true, false];
  assert.deepEqual(seen, { out: { cards: true, card: ok, person: ok, channel: ok, squad: ok, search: ok, "user menu": ok, "channel menu": ok }, joined: [] });
  await done(page);
});

test("map of the week: every total adds up, and a click shows who comes", async () => {
  const page = await voiceRadar();
  const seen = await page.evaluate(() => {
    i.goTab("activity");
    const num = (e) => Number(e.textContent) || 0, sum = (x) => x.reduce((a, b) => a + b, 0), out = [];
    const people = () => { const more = [...all(".pc-rh-who .pc-more .pc-btn")].find((b) => !i.ui.rhAll); more?.click(); return sum(all(".pc-rh-p .pc-desc").map((e) => parseInt(e.textContent))); };
    const known = sum(Object.entries(i.habits.users).filter(([id]) => i.isTracked(id)).flatMap(([, u]) => Object.values(u.slots)));
    if (sum(all(".pc-rh .pc-rh-c").map(num)) !== known) out.push("boxes and habits differ");
    for (let r = 1; r <= 7; r++) { const row = all(`.pc-rh .pc-rh-c[data-row="${r}"]`); if (sum(row.map(num)) !== num(row.at(-1).nextElementSibling)) out.push(`total of row ${r}`); }
    if (num(one(".pc-rh .pc-rh-c.on")) !== Math.max(...all(".pc-rh .pc-rh-c").map(num))) out.push("the busiest box is not the one open at first");
    for (let k = 0; k < all(".pc-rh button").length; k++) {
      const name = all(".pc-rh button")[k].getAttribute("aria-label");
      all(".pc-rh button")[k].click();
      if (all(".pc-rh .on").length !== 1 || all(".pc-rh button")[k] !== one(".pc-rh .on")) out.push(`${name}: not selected`);
      if (people() !== Number(/(\d+) joins?$/.exec(name)[1])) out.push(`${name}: people do not add up`);
    }
    return { out, buttons: all(".pc-rh button").length };
  });
  assert.deepEqual(seen.out, []);
  assert.ok(seen.buttons > 15);
  await page.locator(".pc-rh .on").focus(); await page.keyboard.press("ArrowUp"); await page.keyboard.press("Enter");
  assert.deepEqual(await page.evaluate(() => [document.activeElement === one(".pc-rh .on"), all('.pc-rh [tabindex="0"]').length]), [true, 1], "keyboard");
  await page.locator(".pc-rh-p").first().click();
  assert.equal(await page.evaluate(() => i.sheet?.entry.kind), "user");
  await page.evaluate(() => { i.closeSheet(); i.habits = { users: {} }; i.goTab("activity"); });
  assert.ok(await page.evaluate(() => all(".pc-rh button").length) > 0, "without habits, the history fills it");
  await done(page);
});

test("What's new: contents, topics and search lead to the right release", async () => {
  for (const [width, lang] of [[1500, "en"], [1200, "fr"]]) {
    const page = await voiceRadar({ width });
    const found = await page.evaluate((lang) => {
      Object.assign(i.cfg, { language: lang, motion: false }); i.goTab("news");
      const out = [], body = one(".pc-modal-body"), rels = () => all(".pc-nw-rel"), goes = () => all(".pc-nw-go"), num = (e) => Number(e.querySelector("b").textContent);
      const total = i.releases().reduce((n, r) => n + r.items.length, 0);
      if (all(".pc-nw-item").length !== total || rels().length !== goes().length) out.push("something is missing");
      if (one(".pc-page-title").textContent !== i.t("tab.news") || !one(".pc-nav-news").classList.contains("on") || all(".pc-side .on").length !== 1) out.push("navigation");
      for (const k of [3, 12, goes().length - 1, 0]) {
        goes()[k].click(); body.dispatchEvent(new Event("scroll"));
        const r = rels()[k].getBoundingClientRect(), v = body.getBoundingClientRect(), bar = one(".pc-nw-top").getBoundingClientRect();
        if (all(".pc-nw-go.on").length !== 1 || !goes()[k].classList.contains("on")) out.push(`${k}: not current in the contents`);
        if (r.top < bar.bottom - 1 || r.top > v.bottom - 60) out.push(`${k}: not in view`);
      }
      for (const chip of all(".pc-nw-top .pc-fchip")) { const name = chip.textContent, n = num(chip); chip.click(); if (all(".pc-nw-item").length !== n || rels().length !== goes().length) out.push(`topic ${name}`); }
      const chips = all(".pc-nw-top .pc-fchip"); if (chips.slice(1).reduce((n, c) => n + num(c), 0) !== num(chips[0]) || num(chips[0]) !== total) out.push("topics do not add up");
      chips[0].click();
      const wide = all(".pc-nw-side h2, .pc-nw-go b").filter((e) => e.scrollWidth > e.clientWidth + 1); if (wide.length) out.push("version cut");
      return out;
    }, lang);
    assert.deepEqual(found, [], `${width}`);
    await page.locator(".pc-dock .pc-find input").pressSequentially("ctrl+k");
    assert.ok(await page.evaluate(() => all(".pc-nw-item").length > 0 && all(".pc-nw-item").every((e) => e.innerText.toLowerCase().includes("ctrl+k")) && one(".pc-dock").contains(document.activeElement)), "search");
    await page.locator(".pc-dock .pc-find input").fill("zzz");
    assert.ok(await page.evaluate(() => /zzz/.test(one(".pc-nw-feed").innerText)));
    await page.locator(".pc-dock .pc-find-x").click();
    await page.locator(".pc-nw-go.on").focus(); await page.keyboard.press("ArrowDown"); await page.keyboard.press("ArrowDown");
    assert.deepEqual(await page.evaluate(() => [all(".pc-nw-go").indexOf(document.activeElement), all('.pc-nw-go[tabindex="0"]').length]), [2, 1], "keyboard");
    await page.locator(".pc-nw-item.clickable").first().click();
    assert.notEqual(await page.evaluate(() => i.modalTab), "news", "a line opens the page it is about");
    await done(page);
  }
});

test("What's new: counted in the navigation until it is read", async () => {
  const page = await voiceRadar();
  const seen = await page.evaluate(() => {
    const badge = () => one(".pc-nav-news .pc-nav-n").textContent, out = [];
    i.goTab("live"); out.push(badge());
    i.closeModal(); i.cfg.newsSeen = i.releases()[2].v; i.goTab("live"); i.refreshModal(); out.push(badge() === String(i.unreadNews()) && i.unreadNews() === i.releases().slice(0, 2).reduce((n, r) => n + r.items.length, 0));
    one(".pc-nav-news").click(); out.push(badge(), all(".pc-nw-side .pc-badge.soft").length, i.unreadNews());
    i.openChangelog(); out.push(i.modalTab);
    return out;
  });
  assert.deepEqual(seen, ["", true, "", 2, 0, "news"]);
  await done(page);
});

/** The published file, one version ahead, with what BetterDiscord and the disk are asked to do recorded in `did`. */
const published = () => {
  window.did = []; window.offline = false;
  const js = `/**\n * @name VoiceRadar\n * @version 99.0.0\n */\nconst CHANGELOG = [\n  { v: "99.0.0", d: "2099-01-01", c: [\n    ["n", "Moon mode: alerts from the moon", "Mode lune : des alertes depuis la lune", "alerts"],\n    ["f", "Hidden fix", "Correction"]] },\n  { v: "0.1.0", d: "2020-01-01", c: [\n    ["n", "Old thing", "Vieux truc", "radar"]] },\n];\nmodule.exports = class {\n};\n`;
  BdApi.Net.fetch = async () => { if (window.offline) throw new Error("offline"); return { ok: true, text: async () => js }; };
  window.require = (m) => (m === "fs" ? { writeFileSync: (file, text) => did.push([file, text === js]) } : { join: (...x) => x.filter(Boolean).join("/"), basename: (p) => p.split(/[\\/]/).pop() });
};

test("updates: What's new says it, shows what it brings and installs it on a click", async () => {
  for (const [width, lang] of [[1320, "en"], [940, "fr"]]) {
    const page = await voiceRadar({ width });
    await page.evaluate(published);
    const seen = await page.evaluate(async (lang) => {
      i.cfg.language = lang; i.goTab("news");
      const card = () => one(".pc-nw-upd"), button = () => card().querySelector(".pc-btn"), wait = async () => { for (let k = 0; k < 20; k++) await null; }, out = [];
      window.offline = true; button().click(); out.push(button().disabled); await wait(); out.push(!!one(".pc-nw-err"), did.length);
      window.offline = false; button().click(); await wait();
      out.push(card().classList.contains("has"), card().innerText.includes("99.0.0"), /Moon mode|Mode lune/.test(card().innerText), /Hidden|Correction|Old|Vieux/.test(card().innerText), did.length);
      out.push(one(".pc-nav-news .pc-nav-n").textContent === i.t("upd.badge"), getComputedStyle(one(".pc-pill")).display, misfits());
      i.goTab("live"); out.push(getComputedStyle(one(".pc-pill")).display !== "none"); i.goTab("news");
      button().click(); await wait(); out.push(did);
      return out;
    }, lang);
    assert.deepEqual(seen, [true, true, 0, true, true, true, false, 0, true, "none", [], true, [["VoiceRadar.plugin.js", true]]], `${width}`);
    await done(page);
  }
});

test("updates: installed without a click only when the option is on and the window closed", async () => {
  const page = await voiceRadar();
  await page.evaluate(published);
  const seen = await page.evaluate(async () => {
    const out = [i.cfg.autoUpdate], minute = async () => { await i.autoInstall(); out.push(did.length); };
    await i.checkPluginUpdate(); await minute(); // off, as at first
    i.cfg.autoUpdate = true; i.goTab("news"); await minute(); // window open
    i.closeModal(); i.cfg.updateCheck = false; await minute(); // no check, no install
    i.cfg.updateCheck = true; await minute(); await i.checkPluginUpdate(); await minute(); // once per version
    out.push(i.cfg.quietUpdate);
    i.cfg.updateCheck = true; i.goTab("settings"); const rows = () => all('[data-cat="about"] .pc-row').some((r) => r.innerText.includes(i.t("upd.now")));
    out.push(rows()); i.cfg.updateCheck = false; i.goTab("settings"); out.push(rows());
    return out;
  });
  assert.deepEqual(seen, [false, 0, 0, 0, 1, 1, "99.0.0", true, false]);
  await done(page);
});

/** What is wrong with the step on screen: card out of the window, over its target, or a target that is not lit. */
const tourStep = () => {
  const box = (e) => e.getBoundingClientRect(), app = box(one(".pc-app")), card = box(one(".pc-tour-card")), light = box(one(".pc-tour-light")), title = one(".pc-tour-title").textContent, out = [];
  if (card.left < app.left || card.top < app.top || card.right > app.right || card.bottom > app.bottom) out.push(`${title}: card out of the window`);
  if (light.width) {
    if (light.width < 30 || light.height < 25) out.push(`${title}: nothing lit`);
    if (light.left < app.left - 1 || light.top < app.top - 1 || light.right > app.right + 1 || light.bottom > app.bottom + 1) out.push(`${title}: light out of the window`);
    if (card.left < light.right && card.right > light.left && card.top < light.bottom && card.bottom > light.top) out.push(`${title}: card over its target`);
  }
  if (!one(".pc-tour").contains(document.activeElement)) out.push(`${title}: focus lost`);
  return { out, title, lit: light.width > 0, page: i.modalTab };
};

for (const [name, fill, count] of [["usual", () => {}, 10], ["fullest", crowd, 10], ["empty", nothing, 9]]) {
  test(`guided tour, ${name} data: every step fits beside what it shows`, async () => {
    const page = await voiceRadar(), found = [];
    await page.evaluate(fill);
    for (const width of [1500, 1200, 940]) for (const lang of ["en", "fr"]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate((lang) => { i.closeModal?.(); Object.assign(i.cfg, { language: lang, motion: false }); i.openSettingsModal("settings"); i.startTour(); }, lang);
      const steps = [];
      while (await page.evaluate(() => !!i.tour) && steps.length < 12) { steps.push(await page.evaluate(tourStep)); await page.keyboard.press("Enter"); }
      found.push(...steps.flatMap((x) => x.out).map((x) => `${width} ${lang} ${x}`));
      assert.equal(steps.length, width < 1000 ? count - 1 : count, `${width}: number of steps`); // no radar without the right column
      assert.deepEqual([steps[0].lit, steps.at(-1).lit, steps.slice(1, -1).every((x) => x.lit)], [false, false, true]);
      assert.equal(await page.evaluate(() => !!i.palette), name === "empty", "with nothing followed, the search opens at the end");
    }
    assert.deepEqual(found, []);
    await done(page);
  });
}

test("guided tour: one click away on every page, above Support", async () => {
  const page = await voiceRadar();
  for (const tab of ["live", "activity", "settings"]) {
    const seen = await page.evaluate((tab) => { i.goTab(tab); const b = one(".pc-nav-tour"), above = b.getBoundingClientRect().bottom <= one(".pc-support").getBoundingClientRect().top; b.click(); const on = !!i.tour; i.endTour(); return [above, on]; }, tab);
    assert.deepEqual(seen, [true, true], tab);
  }
  await done(page);
});

test("guided tour: opens by itself once, only when nothing is followed", async () => {
  const page = await voiceRadar(), click = () => page.evaluate(() => { i.closeModal?.(); i.button.click(); return !!i.tour; });
  assert.equal(await click(), false, "someone already followed");
  await page.evaluate(nothing);
  assert.equal(await click(), true, "first time");
  await page.keyboard.press("Escape");
  assert.deepEqual(await page.evaluate(() => [!!i.tour, !!i.modal, i.cfg.tourSeen, all(".pc-app [inert]").length]), [false, true, true, 0], "Escape leaves the tour, not the window");
  assert.equal(await click(), false, "never again by itself");
  await done(page);
});

test("guided tour: the panel it shows comes back when the page is drawn again", async () => {
  for (const width of [1320, 940]) {
    const page = await voiceRadar({ width });
    await page.evaluate(() => i.startTour());
    while (!(await page.evaluate(() => !!i.sheet))) await page.keyboard.press("Enter");
    await page.evaluate(() => i.refreshModal());
    assert.deepEqual(await page.evaluate(() => [!!i.sheet, one(".pc-tour-light").getBoundingClientRect().width > 100, one(".pc-tour").contains(document.activeElement)]), [true, true, true], `${width}`);
    await done(page);
  }
});

test("guided tour: the keyboard stays in it, and it changes nothing", async () => {
  const page = await voiceRadar();
  await page.evaluate(() => { window.was = JSON.stringify([i.cfg.users, i.cfg.channels, i.cfg.squads]); i.goTab("settings", "about"); [...one('[data-cat="about"]').querySelectorAll(".pc-row")].find((e) => e.innerText.includes("Guided tour")).click(); });
  const title = () => page.evaluate(() => one(".pc-tour-title").textContent);
  const first = await title();
  await page.keyboard.press("ArrowRight"); assert.notEqual(await title(), first);
  await page.keyboard.press("ArrowLeft"); assert.equal(await title(), first);
  for (const key of ["Tab", "Tab", "Tab", "Shift+Tab", "/", "2", "Control+k"]) await page.keyboard.press(key);
  assert.deepEqual(await page.evaluate(() => [one(".pc-tour").contains(document.activeElement), !!i.palette, i.modalTab]), [true, false, "live"]);
  for (let n = 0; n < 12; n++) await page.keyboard.press("ArrowRight");
  assert.equal(await page.evaluate(() => !!i.tour), true, "an arrow never closes it");
  await page.evaluate(() => i.closeModal());
  assert.deepEqual(await page.evaluate(() => [!!i.tour, was === JSON.stringify([i.cfg.users, i.cfg.channels, i.cfg.squads])]), [false, true]);
  await done(page);
});

test("stopping the plugin leaves nothing in Discord", async () => {
  const page = await voiceRadar();
  const left = await page.evaluate(() => { i.openPeek(); i.goTab("settings"); i.stop(); return [...all("body > *:not(script)").map((e) => e.id || e.className), ...all("style[id^=bd-VoiceRadar]").map((e) => e.id)]; });
  assert.deepEqual(left, []);
  await done(page);
});
