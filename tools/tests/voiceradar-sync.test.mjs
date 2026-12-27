// VoiceRadar on two PCs: two pages, each with its own plugin, and a shared folder copied by hand from one to the other.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { closeBrowser, voiceRadar } from "./harness.mjs";

after(closeBrowser);

const MIRA = "300000000000000017", OKAMI = "300001111111111128", LOUNGE = "800000000000000001";

/** A PC with an empty plugin that really saves, in the fake disk of its page. */
async function pc(name, fill = () => {}) {
  const page = await voiceRadar();
  await page.evaluate((name) => {
    for (const k of ["save", "flush", "saveStats", "saveHistory", "scheduleFlush", "syncRun", "syncLast"]) delete i[k];
    process.env.COMPUTERNAME = name;
    Object.assign(i.cfg, { users: {}, channels: {}, squads: {}, notes: {}, watchOnce: {}, syncOn: false, digest: "off" });
    i.stats = i.emptyStats(); i.trends = { days: {}, cs: i.dayKey() }; i.history = []; i.habits = { users: {} }; i.digest = null; i.current.clear(); i.sessions.clear();
    i.loadSync(null); i.save();
    window.quiet = () => new Promise((r) => { const at = () => (i.syncBusy ? Promise.resolve().then(at) : r()); at(); });
    window.sync = async () => { await quiet(); await i.syncRun(); };
    window.turnOn = async () => { i.cfg.syncOn = true; await i.syncJoin("syncFollows", "syncPrefs", "syncStats"); i.save(); await sync(); };
    /** Someone joins, stays and leaves, seen by this PC. */
    window.visit = (uid, cid, from, to) => {
      const now = Date.now; const at = (ts, run) => { Date.now = () => ts; try { run(); } finally { Date.now = now; } };
      at(from, () => { i.recordStats(uid, cid, "join"); i.record(uid, cid, "join"); i.learn(uid); i.sessions.set(uid, { cid, start: from }); });
      at(to, () => { const dur = i.endSession(uid, cid); i.recordStats(uid, cid, "leave"); i.record(uid, cid, "leave", dur); });
    };
    window.figures = () => ({ join: i.stats.byUser, time: i.stats.time, days: i.trends.days, hours: i.stats.byHour, history: i.history.map((e) => [e.type, e.uid]), habits: Object.fromEntries(Object.entries(i.habits.users).map(([k, u]) => [k, [u.total, u.slots]])) });
  }, name);
  await page.evaluate(fill);
  return page;
}
/** OneDrive: the files of each PC reach the other, which then reads them. */
async function carry(...pages) {
  for (let round = 0; round < 2; round++) for (const from of pages) {
    const files = await from.evaluate(async () => { await sync(); return [...__disk].filter(([p]) => p.includes(i.sync.id)); });
    for (const to of pages) if (to !== from) await to.evaluate(async (files) => { for (const [p, f] of files) __disk.set(p, f); await sync(); }, files);
  }
}
const both = (a, b, fn, arg) => Promise.all([a, b].map((p) => p.evaluate(fn, arg)));
const close = async (...pages) => { for (const p of pages) { assert.deepEqual(p.errors, []); assert.deepEqual(await p.evaluate(() => [i.syncState, i.errors.map((e) => e.m).filter((m) => !m.startsWith("update check")), [...badTexts]]), ["ok", [], []]); await p.context().close(); } };

test("sync off: no file is written", async () => {
  const a = await pc("A");
  assert.equal(await a.evaluate(async () => { i.cfg.users["300000000000000017"] = { join: true, leave: false }; i.save(); await sync(); return __disk.size; }), 0);
  await a.context().close();
});

test("a PC that joins: lists are put together, the settings of the folder win, some stay on each PC", async () => {
  const a = await pc("A", () => { i.cfg.users["300000000000000017"] = { join: true, leave: false }; Object.assign(i.cfg, { cooldown: 77, volume: 0.2 }); i.save(); });
  await a.evaluate(() => turnOn());
  const b = await pc("B", () => { i.cfg.users["300001111111111128"] = { join: true, leave: true }; Object.assign(i.cfg, { cooldown: 5, volume: 0.9 }); i.save(); });
  await b.clock.fastForward(3000);
  await b.evaluate(() => turnOn());
  await carry(a, b);
  for (const [p, volume] of [[a, 0.2], [b, 0.9]]) assert.deepEqual(await p.evaluate(() => [Object.keys(i.cfg.users).sort(), i.cfg.cooldown, i.cfg.volume]), [[MIRA, OKAMI], 77, volume]);
  assert.match(await a.evaluate(() => i.syncStatus()), /with B$/);
  await close(a, b);
});

test("the latest change of each item wins, removals included, and both can change different things", async () => {
  const [a, b] = [await pc("A", () => { i.cfg.users["300000000000000017"] = { join: true, leave: false }; i.cfg.notes["300000000000000017"] = "old"; i.save(); }), await pc("B")];
  await a.evaluate(() => turnOn()); await b.evaluate(() => turnOn());
  await carry(a, b);
  await a.clock.fastForward(5000); await b.clock.fastForward(9000);
  await a.evaluate(() => { i.cfg.digestHour = 9; i.cfg.notes["300000000000000017"] = "from A"; i.createSquad(["300000000000000017"]); i.save(); });
  await b.evaluate(() => { i.cfg.toastPos = "tl"; i.cfg.notes["300000000000000017"] = "from B, later"; delete i.cfg.users["300000000000000017"]; i.save(); });
  await carry(a, b);
  const [x, y] = await both(a, b, () => ({ hour: i.cfg.digestHour, pos: i.cfg.toastPos, notes: i.cfg.notes, users: i.cfg.users, squads: i.cfg.squads }));
  assert.deepEqual(x, y);
  assert.deepEqual([x.hour, x.pos, x.notes[MIRA], x.users, Object.keys(x.squads).length], [9, "tl", "from B, later", {}, 1]);
  await close(a, b);
});

test("an event seen by both PCs is counted once, one seen by a single PC is added", async () => {
  const [a, b] = [await pc("A"), await pc("B")];
  await both(a, b, () => { i.cfg.users["300000000000000017"] = { join: true, leave: true }; i.save(); });
  await a.evaluate(() => turnOn()); await b.evaluate(() => turnOn());
  await carry(a, b);
  const H = 3600e3, t0 = await a.evaluate(() => Date.now() - 20 * 3600e3);
  await a.evaluate(([u, c, t, H]) => { visit(u, c, t, t + H); visit(u, c, t + 5 * H, t + 6 * H); }, [MIRA, LOUNGE, t0, H]); // both, then A alone
  await b.evaluate(([u, c, t, H]) => { visit(u, c, t + 700, t + H + 700); visit(u, c, t + 9 * H, t + 11 * H); }, [MIRA, LOUNGE, t0, H]); // both, then B alone
  await carry(a, b);
  const [x, y] = await both(a, b, () => figures());
  for (const f of [x, y]) {
    assert.equal(f.join[MIRA].join, 3); assert.equal(f.join[MIRA].leave, 3);
    assert.equal(f.join[MIRA].ms, 4 * H + 700); // the shared hour is the union of what each one saw
    assert.equal(f.time.n, 3);
    assert.equal(Object.values(f.days).reduce((n, d) => n + d.j, 0), 3);
    assert.equal(f.history.length, 6);
    assert.equal(f.habits[MIRA][0], 3);
  }
  // reading the same files again, or after a restart, changes nothing
  await a.evaluate(() => { i.syncFiles = {}; for (const p of Object.values(i.sync.peers)) p.marked = false; i.syncDirty = true; });
  await carry(a, b);
  assert.deepEqual(await both(a, b, () => figures()), [x, y]);
  await close(a, b);
});

test("a PC that joins late, or comes back after a month, gets the whole record without doubles", async () => {
  const a = await pc("A");
  await a.evaluate(() => turnOn());
  const H = 3600e3, t0 = await a.evaluate(() => Date.now());
  await a.evaluate(([u, c, t, H]) => { for (let n = 1; n < 6; n++) visit(u, c, t - n * 24 * H, t - n * 24 * H + H); }, [MIRA, LOUNGE, t0, H]);
  await a.evaluate(() => sync());
  const b = await pc("B");
  await b.evaluate(([u, c, t, H]) => { visit(u, c, t - 24 * H + 300, t - 23 * H + 300); }, [MIRA, LOUNGE, t0, H]); // seen here too, before sync was on
  await b.evaluate(() => turnOn());
  await carry(a, b);
  for (const f of await both(a, b, () => figures())) assert.deepEqual([f.join[MIRA].join, f.history.length], [5, 10]);
  // B is away; A goes on until its events of today have left the journal
  await a.evaluate(([u, c, t, H]) => { visit(u, c, t + H, t + 2 * H); }, [MIRA, LOUNGE, t0, H]);
  for (const p of [a, b]) await p.clock.setFixedTime(t0 + 40 * 24 * H);
  await both(a, b, () => { i.syncDirty = true; });
  await carry(a, b);
  assert.deepEqual(await both(a, b, () => [i.stats.byUser["300000000000000017"].join, i.sync.log.length]), [[6, 0], [6, 0]]);
  await close(a, b);
});

test("erasing goes to the other PC and does not come back", async () => {
  const follow = () => { for (const id of ["300000000000000017", "300001111111111128"]) i.cfg.users[id] = { join: true, leave: true }; i.save(); };
  const [a, b] = [await pc("A", follow), await pc("B", follow)];
  await a.evaluate(() => turnOn()); await b.evaluate(() => turnOn());
  const t0 = await a.evaluate(() => Date.now());
  await a.evaluate(([u, c, t]) => visit(u, c, t - 9e6, t - 5e6), [MIRA, LOUNGE, t0]);
  await carry(a, b);
  assert.equal(await b.evaluate(() => i.history.length), 2);
  await b.clock.fastForward(5000);
  await b.evaluate(() => { for (const k of ["stats", "habits", "history"]) i.eraseData(k); });
  await a.clock.fastForward(60000); await b.clock.fastForward(60000);
  await b.evaluate(([u, c]) => visit(u, c, Date.now() - 4000, Date.now()), [OKAMI, LOUNGE]);
  await carry(a, b);
  for (const f of await both(a, b, () => figures())) assert.deepEqual([Object.keys(f.join), f.history.length, Object.keys(f.habits)], [[OKAMI], 2, [OKAMI]]);
  await close(a, b);
});

test("a folder that is missing, a damaged file or a later format: nothing is lost", async () => {
  const a = await pc("A", () => { i.cfg.users["300000000000000017"] = { join: true, leave: false }; i.save(); });
  await a.evaluate(() => turnOn());
  const out = await a.evaluate(async () => {
    const dir = i.syncFolder(), put = (id, data) => __disk.set(`${dir}\\${id}.json`, { text: typeof data === "string" ? data : JSON.stringify(data), mtimeMs: 1 }), far = Date.now() + 1000;
    put("damaged0", '{"app":"VoiceRadar","id":"dam');
    put("later000", { app: "VoiceRadar", f: 99, id: "later000", cfg: { "set:cooldown": [far, 1] } });
    put("wrong000", { app: "VoiceRadar", f: 1, id: "wrong000", gen: 1, seq: 1, log: ["x", [1, "j", "<b>", "", 5, 0]], cfg: { "set:cooldown": [far, "1"], "set:syncDir": [far, "x"], "set:volume": [far, 0], "users:__proto__": [far, { join: true }], "users:12": [far, {}], "constructor:x": [far, {}], "set:toastPos": [far, "zz"] } });
    const before = JSON.stringify(i.cfg); await sync();
    const same = JSON.stringify(i.cfg) === before, state = i.syncState;
    i.cfg.syncDir = "C:\\gone"; i.syncDirty = true; await sync();
    const missing = [i.syncState, i.syncStatus()];
    i.cfg.syncDir = ""; await sync();
    return { same, state, missing };
  });
  assert.deepEqual(out, { same: true, state: "ok", missing: ["missing", "Folder not found. Choose it again."] });
  await close(a);
});

test("Settings: the switch shows the options of sync, the search finds them, and a problem report holds no folder", async () => {
  const page = await voiceRadar();
  const seen = await page.evaluate(() => {
    i.cfg.syncOn = false; i.goTab("settings");
    const titles = () => all('[data-cat="data"] .pc-row-title').map((e) => e.textContent), off = titles().length;
    one('[data-cat="data"] input').click();
    return { off, on: titles().length, first: titles().slice(0, 6), joined: i.sync.gen > 0, folder: one('[data-cat="data"] .pc-cut').textContent, report: i.buildIssue({ kind: "stats", what: "x" }).diag };
  });
  assert.equal(seen.on, seen.off + 5);
  assert.deepEqual(seen.first, ["Sync between my PCs", "Shared folder", "What I follow", "My settings", "My activity", "Status"]);
  assert.ok(seen.joined && seen.folder.endsWith("OneDrive\\VoiceRadar"));
  assert.ok(seen.report.includes("syncOn=on") && !/OneDrive|DESKTOP|LAPTOP/.test(seen.report));
  await page.evaluate(() => i.openPalette());
  await page.locator(".pc-pal-in").pressSequentially("sync");
  assert.ok(await page.evaluate(() => one(".pc-pal-back").innerText.includes("Sync between my PCs")));
  assert.deepEqual(page.errors, []);
  await page.context().close();
});
