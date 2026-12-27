// VoiceRadar and games: what is shown, and the alerts of a person or a squad, which are off until turned on.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { closeBrowser, voiceRadar } from "./harness.mjs";

after(closeBrowser);

/** One followed person out of voice and a squad of three, nobody playing, alerts collected in `sent`. */
async function start(fill = () => {}) {
  const page = await voiceRadar();
  await page.evaluate(() => {
    window.ids = __fake.uids.slice(0, 4); window.A = ids[0];
    for (const id of __fake.uids) delete __fake.games[id];
    i.current.clear();
    Object.assign(i.cfg, { users: { [A]: { join: true, leave: false } }, channels: {}, squads: { sq1: { name: "Crew", color: "#5865f2", members: [...ids], minPresent: 3, enabled: true, scope: "channel" } }, quietOn: false, focusGame: false, focusVoice: false, skipDnd: false, snoozeUntil: 0 });
    i.trackedIds = null; i.history = []; i.missed.list = [];
    window.sent = []; i.emit = (msg, cid, type, uid, x) => sent.push({ msg, cid, type, title: x.title, figure: x.figure, game: x.game });
    window.play = (id, name, minutes = 0) => { if (name) __fake.games[id] = { name, created_at: Date.now() - minutes * 60e3 }; else delete __fake.games[id]; i.checkGames(); };
    i.gameNow = null; i.gameLeft.clear(); i.squadGames.clear(); i.checkGames();
  });
  await page.evaluate(fill);
  return page;
}
const done = async (page) => { assert.deepEqual(page.errors, []); assert.deepEqual(await page.evaluate(() => [...badTexts]), []); await page.context().close(); };

test("no game alert until it is turned on", async () => {
  const page = await start();
  assert.deepEqual(await page.evaluate(() => { for (const id of ids) play(id, "Star Harbor"); return [sent, i.history]; }), [[], []]);
  await done(page);
});

test("a person: one alert when a chosen game starts, whatever its case or trade mark", async () => {
  const page = await start(() => Object.assign(i.cfg.users[A], { game: true, games: ["star harbor"] }));
  assert.deepEqual(await page.evaluate(() => { play(A, "Iron Valley"); play(A, "Star  Harbor™"); i.checkGames(); return [sent.map((x) => [x.msg, x.type, x.cid]), i.history.map((e) => e.type)]; }), [[["Mira started Star  Harbor™", "game", null]], ["game"]]);
  assert.equal(await page.evaluate(() => { i.cfg.users[A].games = []; play(A, "Iron Valley"); return sent.length; }), 1, "left a moment ago: not a new game");
  assert.equal(await page.evaluate(() => { play(A, "Third Game"); return sent.length; }), 2, "no list: any game");
  await done(page);
});

test("a restart after a crash, a game already running and the first look raise nothing", async () => {
  const page = await start(() => { i.cfg.users[A].game = true; });
  assert.equal(await page.evaluate(() => { play(A, "Star Harbor", 45); return sent.length; }), 0, "started 45 minutes ago");
  assert.equal(await page.evaluate(() => { play(A, null); play(A, "Star Harbor"); return sent.length; }), 0, "started again at once");
  await page.evaluate(() => play(A, null));
  await page.clock.fastForward(31 * 60e3);
  assert.equal(await page.evaluate(() => { play(A, "Star Harbor"); return sent.length; }), 1, "half an hour later it is news");
  assert.equal(await page.evaluate(() => { play(A, null); i.gameLeft.clear(); __fake.games[A] = { name: "Star Harbor", created_at: Date.now() }; i.gameNow = null; i.checkGames(); return sent.length; }), 1, "Discord just started");
  await done(page);
});

test("a squad: one alert when enough members are on the same game", async () => {
  const page = await start(() => { i.cfg.squads.sq1.game = true; });
  assert.deepEqual(await page.evaluate(() => { play(ids[0], "Star Harbor"); play(ids[1], "Star Harbor"); play(ids[2], "Iron Valley"); return sent; }), []);
  assert.deepEqual(await page.evaluate(() => { play(ids[2], "Star Harbor"); play(ids[3], "Star Harbor"); play(ids[3], null); play(ids[2], null); play(ids[2], "Star Harbor"); return sent.map((x) => [x.title, x.figure, x.game]); }), [["Crew", "3/4", "Star Harbor"]]);
  await done(page);
});

test("a pause, hours and my own channel hold game alerts like the others", async () => {
  const page = await start(() => { i.cfg.users[A].game = true; });
  assert.deepEqual(await page.evaluate(() => { i.cfg.snoozeUntil = Date.now() + 6e5; play(A, "One"); return [sent.length, i.missed.list.map((m) => [m.type, m.reason])]; }), [0, [["game", "snooze"]]]);
  assert.equal(await page.evaluate(() => { i.cfg.users[A].vip = true; play(A, "Two"); return sent.length; }), 1, "priority gets through");
  assert.equal(await page.evaluate(() => { Object.assign(i.cfg, { snoozeUntil: 0 }); Object.assign(i.cfg.users[A], { from: "03:00", to: "04:00" }); play(A, "Three"); return sent.length; }), 1);
  assert.equal(await page.evaluate(() => { i.cfg.users[A].from = ""; i.cfg.skipOwnChannel = true; i.current.set(A, "800000000000000001"); i.SelectedChannelStore.getVoiceChannelId = () => "800000000000000001"; play(A, "Four"); return sent.length; }), 1);
  await done(page);
});

test("Radar: who is in a game has a block, stands once, and the game is read everywhere", async () => {
  const page = await voiceRadar();
  const seen = await page.evaluate(() => {
    i.goTab("live");
    const heads = all(".pc-live .pc-sect-title").map((e) => e.firstChild.textContent), rows = all(".pc-live [data-entry^='user:']").map((e) => e.dataset.entry), at = (id) => one(`.pc-live [data-entry='user:${id}'] .pc-frow-meta`).textContent;
    const u = __fake.uids, out = { heads, once: new Set(rows).size === rows.length, playing: at(u[5]), voice: at(u[1]), status: one(".pc-head-status").textContent };
    i.closeModal(); i.openPeek();
    return { ...out, peek: one(".pc-peek-box").innerText };
  });
  assert.ok(seen.heads.indexOf("In a game") > seen.heads.indexOf("In voice now") && seen.heads.indexOf("In a game") < seen.heads.indexOf("Missed alerts"), seen.heads.join());
  assert.ok(seen.once, "a person stands once");
  assert.match(seen.playing, /^Playing Star Harbor · for 25 min/);
  assert.match(seen.voice, /playing Star Harbor/);
  assert.match(seen.status, /in voice · 2 in a game · /);
  assert.match(seen.peek, /Star Harbor/);
  await done(page);
});

test("the panel: the switch shows the games, one is added by name and removed, and a toast shows it", async () => {
  const page = await voiceRadar();
  const A = await page.evaluate(() => { window.A = __fake.uids[0]; i.goTab("live"); i.openPerson(A); const row = all(".pc-sheet .pc-row").find((r) => r.innerText.includes("Notify on game start")); row.querySelector("input").click(); return A; });
  const box = page.locator(".pc-sheet input[placeholder='Name of a game']");
  await box.fill("harb");
  assert.deepEqual(await page.evaluate(() => all(".pc-sheet .pc-opt-name").map((e) => e.textContent)), ["Star Harbor", "Star Harbor II", "harb"]);
  await box.press("Enter");
  assert.deepEqual(await page.evaluate((A) => [i.cfg.users[A].game, i.cfg.users[A].games], A), [true, ["Star Harbor"]]);
  assert.equal(await page.evaluate(() => document.activeElement.placeholder), "Name of a game", "ready for the next one");
  assert.deepEqual(await page.evaluate(() => misfits()), []);
  await page.evaluate(() => one(".pc-sheet .pc-tag .pc-x").click());
  assert.deepEqual(await page.evaluate((A) => i.cfg.users[A].games, A), []);
  const toast = await page.evaluate((A) => { i.closeModal(); i.toastHost.replaceChildren(); Object.assign(i.cfg, { mode: "discord", sound: false, quietOn: false, focusGame: false, focusVoice: false, skipDnd: false }); __fake.games[A] = { name: "Star Harbor", created_at: Date.now() }; i.alertGame([A], i.gameOf(A), i.cfg.users[A], { name: "Mira" }); return one(".pc-toast").innerText; }, A);
  assert.match(toast, /Started a game[\s\S]*Mira[\s\S]*Star Harbor/);
  await done(page);
});

test("a shared rule keeps its games, checked", async () => {
  const page = await voiceRadar();
  assert.deepEqual(await page.evaluate(() => {
    const put = (map, id, v) => { const done = {}; i.cfg.syncOn = true; i.applyCfg({ cfg: { [`${map}:${id}`]: [Date.now(), v] } }, done); return i.cfg[map][id]; };
    const u = put("users", "300000000000000099", { join: true, game: true, games: ["Star Harbor", 5, ""] }), v = put("users", "300000000000000098", { join: true });
    return [u.game, u.games, "game" in v];
  }), [true, ["Star Harbor"], false]);
  await page.context().close();
});

test("panels start with the alerts; a squad being made asks for its members first and does not jump", async () => {
  const page = await voiceRadar();
  assert.deepEqual(await page.evaluate(() => {
    i.goTab("live");
    const order = () => all(".pc-sheet .pc-sect-title").map((e) => e.textContent).filter((x) => /^(Alerts|Members|Name)/.test(x)).map((x) => x.split(" ")[0]), out = [];
    i.openEntry("squad", "sqdemo1"); out.push(order());
    const id = i.createSquad(); i.openEntry("squad", id); out.push(order());
    i.cfg.squads[id].members.push(...__fake.uids.slice(0, 3)); i.drawSheet(); out.push(order());
    i.openEntry("squad", "sqdemo1"); i.openEntry("squad", id); out.push(order());
    return out;
  }), [["Alerts", "Members", "Name"], ["Members", "Name", "Alerts"], ["Members", "Name", "Alerts"], ["Alerts", "Members", "Name"]]);
  await done(page);
});
