// VoiceRadar: which voice events become an alert, which are held back, and what a problem report holds.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { closeBrowser, voiceRadar } from "./harness.mjs";

after(closeBrowser);

// ids of the invented data (tools/screenshots/bd-mock.js)
const CH = { lounge: "800000000000000001", game: "800000000000000002", raid: "800000000000000003", chill: "800000000000000004" };
const SABLE = 5, TANGO = 6, WREN = 7; // nobody of these is in voice at the start

/** A plugin that follows nobody; `rules` fills it in the page. Returns what the tests act with. */
async function setup(rules, arg) {
  const page = await voiceRadar();
  await page.clock.pauseAt(new Date("2026-01-15T21:31:00+01:00")); // past the first seconds, where events are ignored
  await page.evaluate(() => {
    Object.assign(i.cfg, { users: {}, channels: {}, squads: {}, mode: "discord", sound: false, quietOn: false, focusGame: false, focusVoice: false, skipDnd: false, cooldown: 30, batchSecs: 2 });
    i.history = []; i.missed.list = []; i.trackedIds = null;
    window.alerts = [];
    i.showToast = (msg, channel, type) => alerts.push(`${type}: ${msg}`);
    window.uid = (n) => __fake.uids[n];
    window.follow = (n, rule = {}) => { i.cfg.users[uid(n)] = { join: true, leave: false, ...rule }; };
    window.move = (n, to) => {
      const id = uid(n), from = i.current.get(id) ?? null;
      for (const list of Object.values(__fake.live)) if (list.includes(id)) list.splice(list.indexOf(id), 1);
      if (to) (__fake.live[to] ??= []).push(id);
      i.handler({ voiceStates: [{ userId: id, channelId: to, oldChannelId: from }] });
    };
  });
  await page.evaluate(rules, arg);
  await page.evaluate(() => { i.trackedIds = null; i.seedSquads(); });
  return {
    page,
    move: (n, to) => page.evaluate(([n, to]) => move(n, to), [n, to]),
    wait: (seconds) => page.clock.runFor(seconds * 1000),
    alerts: () => page.evaluate(() => alerts),
    missed: () => page.evaluate(() => i.missed.list.map((m) => m.reason)),
    done: async () => { assert.deepEqual(page.errors, []); await page.context().close(); },
  };
}

test("a followed person who joins gives one alert and one line of history", async () => {
  const p = await setup(() => follow(5));
  await p.move(SABLE, CH.chill); await p.wait(3);
  assert.deepEqual(await p.alerts(), ["join: Sable joined Chill (Sunday Raid)"]);
  assert.equal(await p.page.evaluate(() => i.history.length), 1);
  await p.done();
});

test("someone not followed gives nothing", async () => {
  const p = await setup(() => follow(5));
  await p.move(WREN, CH.chill); await p.wait(3);
  assert.deepEqual(await p.alerts(), []);
  await p.done();
});

test("leaving alerts only when asked", async () => {
  const p = await setup(() => { follow(5); follow(6, { leave: true }); });
  await p.move(SABLE, CH.chill); await p.move(TANGO, CH.game); await p.wait(3);
  await p.move(SABLE, null); await p.move(TANGO, null); await p.wait(3);
  assert.deepEqual((await p.alerts()).filter((x) => x.startsWith("leave")), ["leave: Tango left Game Night (Night Owls)"]);
  await p.done();
});

test("the repeat delay stops a flood, then lets alerts through again", async () => {
  const p = await setup(() => follow(5));
  await p.move(SABLE, CH.chill); await p.wait(3);
  await p.move(SABLE, null); await p.move(SABLE, CH.chill); await p.wait(3);
  assert.equal((await p.alerts()).length, 1);
  await p.wait(31); await p.move(SABLE, null); await p.move(SABLE, CH.chill); await p.wait(3);
  assert.equal((await p.alerts()).length, 2);
  await p.done();
});

test("people arriving together make one alert", async () => {
  const p = await setup(() => { follow(5); follow(6); });
  await p.move(SABLE, CH.chill); await p.wait(1); await p.move(TANGO, CH.chill); await p.wait(3);
  assert.deepEqual(await p.alerts(), ["join: Sable and Tango joined Chill (Sunday Raid)"]);
  await p.done();
});

const HOLDS = {
  snooze: () => { i.cfg.snoozeUntil = Date.now() + 3600000; },
  quiet: () => Object.assign(i.cfg, { quietOn: true, quietWeekend: false, quietAction: "mute", quietStart: "21:00", quietEnd: "08:00" }),
  dnd: () => { i.cfg.skipDnd = true; i.PresenceStore.getStatus = () => "dnd"; },
  focus: () => { Object.assign(i.cfg, { focusGame: true, focusAction: "mute" }); i.isPlaying = () => true; },
};
for (const [reason, hold] of Object.entries(HOLDS)) {
  test(`held back (${reason}): kept as missed, except for priority people`, async () => {
    const p = await setup(() => { follow(5); follow(6, { vip: true }); });
    await p.page.evaluate(hold);
    await p.move(SABLE, CH.chill); await p.move(TANGO, CH.game); await p.wait(3);
    assert.deepEqual(await p.missed(), [reason]);
    assert.deepEqual(await p.alerts(), ["join: Tango joined Game Night (Night Owls)"]);
    await p.done();
  });
}

test("quiet hours end at the hour set", async () => {
  const p = await setup(() => { follow(5); Object.assign(i.cfg, { quietOn: true, quietWeekend: false, quietAction: "mute", quietStart: "20:00", quietEnd: "21:31" }); });
  await p.move(SABLE, CH.chill); await p.wait(3);
  assert.equal((await p.alerts()).length, 1);
  await p.done();
});

test("my own channel is ignored when asked", async () => {
  const p = await setup((chill) => { follow(5); i.cfg.skipOwnChannel = true; i.SelectedChannelStore.getVoiceChannelId = () => chill; }, CH.chill);
  await p.move(SABLE, CH.chill); await p.wait(3);
  assert.deepEqual(await p.alerts(), []);
  await p.done();
});

test("a person limited to one channel or to some hours", async () => {
  const p = await setup((raid) => { follow(5, { onlyChannel: raid }); follow(6, { from: "08:00", to: "12:00" }); }, CH.raid);
  await p.move(SABLE, CH.chill); await p.move(TANGO, CH.chill); await p.wait(3);
  assert.deepEqual(await p.alerts(), []);
  await p.move(SABLE, CH.raid); await p.wait(3);
  assert.equal((await p.alerts()).length, 1);
  await p.done();
});

test("a followed channel: ignored people and minimum number", async () => {
  const p = await setup(([chill, game]) => {
    i.cfg.channels[chill] = i.newChannelRule({ join: true, filterMode: "deny", filterUsers: [uid(6)] });
    i.cfg.channels[game] = i.newChannelRule({ join: true, minUsers: 2 });
  }, [CH.chill, CH.game]);
  await p.move(TANGO, CH.chill); await p.wait(3);
  assert.deepEqual(await p.alerts(), [], "ignored person");
  await p.move(SABLE, CH.game); await p.wait(3);
  assert.deepEqual(await p.alerts(), [], "alone in the channel");
  await p.move(WREN, CH.game); await p.wait(3);
  assert.deepEqual(await p.alerts(), ["join: Wren joined Game Night (Night Owls)"]);
  await p.done();
});

test("a squad alerts once, when enough members are together", async () => {
  const p = await setup(() => { i.cfg.squads.s = { name: "Crew", members: [uid(5), uid(6), uid(7)], minPresent: 2, enabled: true, scope: "channel", sound: "" }; });
  await p.move(SABLE, CH.chill); await p.wait(3);
  assert.equal((await p.alerts()).length, 0);
  await p.move(TANGO, CH.chill); await p.move(WREN, CH.chill); await p.wait(3);
  assert.equal((await p.alerts()).length, 1);
  await p.done();
});

test("the daily record keeps joins, time, channels and time with me", async () => {
  const p = await setup(() => { follow(5, { leave: true }); follow(6, { leave: true }); i.trends = { days: {}, cs: i.dayKey() }; });
  await p.move(SABLE, CH.chill); await p.move(TANGO, CH.game);
  const me = (to) => p.page.evaluate((to) => { const id = __fake.me.id; i.handler({ voiceStates: [{ userId: id, channelId: to, oldChannelId: i.current.get(id) ?? null }] }); }, to);
  await p.wait(600); await me(CH.chill); // Sable is there, Tango is not
  await p.wait(1200); await me(CH.game); // now with Tango
  await p.wait(300); await p.move(TANGO, null); await p.move(SABLE, null);
  const [day, u, c, w] = await p.page.evaluate(() => { const min = (ms) => Math.round(ms / 60000), d = i.trends.days[i.dayKey()], pair = ([j, ms]) => [j, min(ms)];
    return [[d.j, min(d.ms)], [pair(d.u[uid(5)]), pair(d.u[uid(6)])], d.c, d.w].map((x, n) => (n === 2 ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, pair(v)])) : n === 3 ? Object.entries(x).map(([k, v]) => [i.userName(k), Object.fromEntries(Object.entries(v).map(([a, b]) => [a, min(b)]))]) : x)); });
  assert.deepEqual(day, [2, 70]);
  assert.deepEqual(u, [[1, 35], [1, 35]]);
  assert.deepEqual(c, { [CH.chill]: [1, 35], [CH.game]: [1, 35] });
  assert.deepEqual(w, [["Sable", { [CH.chill]: 20 }], ["Tango", { [CH.game]: 5 }]]);
  await p.done();
});

test("a problem report holds no name and no ID", async () => {
  const p = await setup(() => { follow(5, { vip: true }); follow(6); });
  await p.move(SABLE, CH.chill); await p.move(TANGO, CH.raid); await p.wait(3);
  const leaks = await p.page.evaluate(() => {
    i.noteError("test", new Error(`Sable in "Chill" ${uid(5)} at https://example.com/x`));
    const f = __fake, secret = [...Object.values(f.users).flatMap((u) => [u.id, u.globalName, u.username]), ...Object.values(f.channels).flatMap((c) => [c.id, c.name]), ...Object.values(f.guilds).flatMap((g) => [g.id, g.name])].filter((x) => x !== "You" && x !== "you");
    return ["alert", "sound", "look", "action", "stats", "other", "idea"].flatMap((kind) => {
      const r = i.buildIssue({ kind, what: "Nothing happens", exp: "", log: true }), text = `${r.body}\n${decodeURIComponent(r.url.replace(/\+/g, " "))}`;
      return secret.filter((x) => text.includes(x)).map((x) => `${kind}: ${x}`);
    });
  });
  assert.deepEqual(leaks, []);
  await p.done();
});
