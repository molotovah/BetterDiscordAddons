// VoiceRadar squads: the "one missing" alert, off until turned on, and the best times drawn from habits.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { closeBrowser, voiceRadar } from "./harness.mjs";

after(closeBrowser);

const RAID = "800000000000000003", CHILL = "800000000000000004";

/** A squad of four that needs three, nobody in voice; `sent` collects what is shown. */
async function start(squad = { near: true }) {
  const page = await voiceRadar();
  await page.clock.pauseAt(new Date("2026-01-15T21:31:00+01:00")); // past the first seconds, where events are ignored
  await page.evaluate((squad) => {
    window.u = __fake.uids.slice(0, 4); window.seen = {}; window.sent = [];
    for (const list of Object.values(__fake.live)) list.length = 0;
    i.current.clear(); i.missed.list = [];
    Object.assign(i.cfg, { users: {}, channels: {}, squads: { sq1: { name: "Crew", color: "#5865f2", members: [...u], minPresent: 3, enabled: true, scope: "channel", sound: "", ...squad } }, sound: false, quietOn: false, focusGame: false, focusVoice: false, skipDnd: false, snoozeUntil: 0, skipOwnChannel: false });
    i.PresenceStore.getStatus = (id) => seen[id] ?? "offline";
    i.emit = (msg, cid, type, uid, x) => sent.push({ msg, cid, type, ask: x.ask?.map((id) => u.indexOf(id)), x });
    window.move = (n, to) => {
      const id = u[n], from = i.current.get(id) ?? null;
      for (const list of Object.values(__fake.live)) if (list.includes(id)) list.splice(list.indexOf(id), 1);
      if (to) (__fake.live[to] ??= []).push(id);
      i.handler({ voiceStates: [{ userId: id, channelId: to, oldChannelId: from }] });
    };
    i.trackedIds = null; i.seedSquads(); i.nearLast.clear();
  }, squad);
  const near = () => page.evaluate(() => sent.filter((x) => x.type === "near").map(({ msg, cid, ask }) => ({ msg, cid, ask })));
  return { page, near, move: (n, to) => page.evaluate(([n, to]) => move(n, to), [n, to]), wait: (s) => page.clock.runFor(s * 1000),
    done: async () => { assert.deepEqual(page.errors, []); assert.deepEqual(await page.evaluate(() => [...badTexts]), []); await page.context().close(); } };
}

test("one missing: off by default, silent at one of three", async () => {
  const p = await start({});
  await p.move(0, RAID); await p.move(1, RAID); await p.wait(60);
  assert.deepEqual(await p.near(), []);
  await p.done();
  const q = await start();
  await q.move(0, RAID); await q.wait(60);
  assert.deepEqual(await q.near(), []);
  await q.done();
});

test("one missing: tells who could come, online first, never who is on Do Not Disturb", async () => {
  const p = await start();
  await p.page.evaluate(() => { seen[u[2]] = "idle"; seen[u[3]] = "online"; });
  await p.move(0, RAID); await p.move(1, RAID); await p.wait(10);
  assert.deepEqual(await p.near(), [], "waits a moment");
  await p.wait(15);
  const [one, ...more] = await p.near();
  assert.equal(more.length, 0);
  assert.equal(one.cid, RAID);
  assert.deepEqual(one.ask, [3, 2]);
  assert.match(one.msg, /^Crew, one missing: Mira and Okami in Raid Room .*Online: Pixel and Juno$/);
  await p.page.evaluate(() => { seen[u[3]] = "dnd"; seen[u[2]] = "offline"; });
  assert.deepEqual(await p.page.evaluate(() => i.couldCome(i.cfg.squads.sq1, u.slice(0, 2))), []);
  await p.done();
});

test("one missing: nothing when the last person arrives in time, nor when a complete squad loses someone", async () => {
  const p = await start();
  await p.move(0, RAID); await p.move(1, RAID); await p.wait(5); await p.move(2, RAID); await p.wait(60);
  await p.move(2, null); await p.move(1, null); await p.move(1, RAID); await p.wait(60);
  assert.deepEqual(await p.near(), []);
  await p.done();
});

test("one missing: once per gathering, again another time", async () => {
  const p = await start();
  const gather = async () => { await p.move(0, RAID); await p.move(1, RAID); await p.wait(30); }, part = async () => { await p.move(0, null); await p.move(1, null); };
  await gather(); await p.move(1, null); await p.move(1, RAID); await p.wait(30);
  assert.equal((await p.near()).length, 1);
  await part(); await gather();
  assert.equal((await p.near()).length, 1, "told a moment ago");
  await part(); await p.wait(31 * 60); await gather();
  assert.equal((await p.near()).length, 2);
  await p.done();
});

test("one missing: a pause and the hours of the squad hold it back", async () => {
  const p = await start();
  await p.page.evaluate(() => { i.cfg.snoozeUntil = Date.now() + 36e5; });
  await p.move(0, RAID); await p.move(1, RAID); await p.wait(30);
  assert.deepEqual(await p.near(), []);
  assert.deepEqual(await p.page.evaluate(() => i.missed.list.map((m) => [m.type, m.reason])), [["near", "snooze"]]);
  await p.done();
  const q = await start({ near: true, from: "03:00", to: "04:00" });
  await q.move(0, CHILL); await q.move(1, CHILL); await q.wait(30);
  assert.deepEqual(await q.near(), []);
  await q.done();
});

test("one missing: the toast has three buttons with words and the eye, and Message only opens the conversation", async () => {
  const p = await start();
  await p.page.evaluate(() => { seen[u[2]] = seen[u[3]] = "online"; window.dm = []; i.openDM = (id) => dm.push(u.indexOf(id)); });
  await p.move(0, RAID); await p.move(1, RAID); await p.wait(30);
  const toast = await p.page.evaluate(() => { i.toastHost.replaceChildren(); const s = sent.at(-1); i.showToast(s.msg, s.cid, s.type, u[0], s.x); const e = one(".pc-toast"), tops = new Set(all(".pc-toast-actions .pc-btn").map((b) => b.offsetTop)); return { text: e.innerText, buttons: all(".pc-toast-actions .pc-btn").map((b) => b.textContent), rows: tops.size }; });
  assert.deepEqual(toast.buttons, ["Join", "Message Juno", "Message Pixel", ""]);
  assert.equal(toast.rows, 1);
  assert.match(toast.text, /Crew: one missing[\s\S]*Online: Juno and Pixel/);
  assert.deepEqual(await p.page.evaluate(() => {
    i.toastHost.replaceChildren(); i.cfg.language = "fr"; const name = i.userName; i.userName = () => "InvincibleWarriorWWWW"; const s = sent.at(-1); i.showToast(s.msg, s.cid, s.type, u[0], s.x); i.userName = name;
    const b = all(".pc-toast-actions .pc-btn").map((e) => e.getBoundingClientRect()), edge = one(".pc-toast").getBoundingClientRect().right;
    return [new Set(b.map((r) => r.top)).size, b.every((r) => r.right <= edge) && b.slice(0, 3).every((r) => r.width > 60)];
  }), [1, true], "long names stay on one row");
  await p.page.evaluate(() => all(".pc-toast-actions .pc-btn")[1].click());
  assert.deepEqual(await p.page.evaluate(() => [dm, all(".pc-toast").length]), [[2], 0]);
  await p.done();
});

test("best times: when enough members come around the same hour, as a chance, and never guessed", async () => {
  const p = await start();
  const got = await p.page.evaluate(() => {
    const sq = i.cfg.squads.sq1, since = Date.now() - 10 * 7 * 864e5, days = i.habitDays({ since });
    const person = (slots) => ({ name: "x", since, total: 20, slots, last: {} });
    i.habits.users = {};
    const none = i.squadSlots(sq);
    // Friday: two at 21:00 and one at 22:00, every week; Monday: two only
    i.habits.users = { [u[0]]: person({ "5-21": days[5], "1-20": days[1] }), [u[1]]: person({ "5-21": days[5], "1-20": days[1] }), [u[2]]: person({ "5-22": days[5] }) };
    const three = i.squadSlots(sq); sq.minPresent = 2; const two = i.squadSlots(sq);
    // around midnight: Saturday 23:00 and Sunday 00:00 are the same evening
    i.habits.users = { [u[0]]: person({ "6-23": days[6] }), [u[1]]: person({ "0-0": days[0] }) };
    const night = i.squadSlots(sq);
    i.habits.users[u[1]].total = 3;
    return { none, three, two: two.slots.map((s) => [s.d, s.hr]), night: night.slots, few: i.squadSlots(sq) };
  });
  assert.deepEqual(got.none, { known: 0, slots: [] });
  assert.deepEqual(got.three, { known: 3, slots: [{ d: 5, hr: 22, pct: 100 }] });
  assert.deepEqual(got.two, [[1, 20], [5, 21]]);
  assert.deepEqual(got.night, [{ d: 0, hr: 0, pct: 100 }]);
  assert.deepEqual(got.few, { known: 1, slots: [] });
  await p.done();
});

test("the panel of a squad shows its best times and the switch, in both languages", async () => {
  const page = await voiceRadar();
  for (const [lang, title, sw] of [["en", "When they are usually there", "Notify when one is missing"], ["fr", "Quand le groupe est là d'habitude", "Prévenir quand il manque 1 personne"]]) {
    const seen = await page.evaluate(([lang, sw]) => {
      i.closeModal?.(); i.cfg.language = lang; i.goTab("live"); i.openEntry("squad", "sqdemo1");
      const row = all(".pc-sheet .pc-row").find((r) => r.innerText.includes(sw)); row?.querySelector("input").click();
      return { text: one(".pc-sheet").textContent, near: i.cfg.squads.sqdemo1.near, misfits: misfits() };
    }, [lang, sw]);
    assert.ok(seen.text.includes(title) && seen.text.includes(sw), lang);
    assert.equal(seen.near, lang !== "en", "the switch writes the option");
    assert.deepEqual(seen.misfits, []);
  }
  assert.deepEqual(await page.evaluate(() => { i.cfg.syncOn = true; i.applyCfg({ cfg: { "squads:sqnew": [Date.now(), { name: "A", members: [], minPresent: 2, near: true }] } }, {}); return i.cfg.squads.sqnew.near; }), true, "shared between PCs");
  assert.deepEqual([page.errors, await page.evaluate(() => [...badTexts])], [[], []]);
  await page.context().close();
});
