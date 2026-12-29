// VoiceRadar: alerts when someone goes live (off until turned on), and who is really available in voice.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { closeBrowser, voiceRadar } from "./harness.mjs";

after(closeBrowser);

const LOUNGE = "800000000000000001", RAID = "800000000000000003";

/** Two followed people, nobody in voice, Discord open for a while. `voice(n, channel, state)` is what Discord tells about one of them. */
async function start(rule = { stream: true }) {
  const page = await voiceRadar();
  await page.evaluate((rule) => {
    window.ids = __fake.uids.slice(0, 3); window.A = ids[0];
    for (const c of Object.keys(__fake.live)) delete __fake.live[c];
    for (const k of Object.keys(__fake.voice)) delete __fake.voice[k];
    Object.assign(i.cfg, { users: { [A]: { join: false, leave: false, ...rule }, [ids[1]]: { join: false, leave: false } }, channels: {}, squads: {}, quietOn: false, focusGame: false, focusVoice: false, skipDnd: false, snoozeUntil: 0 });
    i.current.clear(); i.aloneSince.clear(); i.trackedIds = null; i.history = []; i.missed.list = []; i.startedAt = Date.now() - 6e5;
    window.sent = []; i.emit = (msg, cid, type, uid, x) => sent.push({ msg, cid, type, uid, x });
    window.voice = (n, channelId, state = {}) => {
      const userId = ids[n], live = __fake.live;
      for (const c of Object.keys(live)) if (!(live[c] = live[c].filter((u) => u !== userId)).length) delete live[c];
      if (channelId) (live[channelId] ??= []).push(userId);
      __fake.voice[userId] = state;
      i.handler({ voiceStates: [{ userId, channelId, ...state }] });
    };
  }, rule);
  return page;
}
const done = async (page) => { assert.deepEqual(page.errors, []); assert.deepEqual(await page.evaluate(() => [...badTexts]), []); await page.context().close(); };
const sent = (page) => page.evaluate(() => sent.map((s) => [s.type, s.msg, s.cid]));

test("no alert until it is turned on, nor for a stream that was already running", async () => {
  const off = await start({ stream: false });
  assert.deepEqual(await off.evaluate(([c]) => { voice(0, c); voice(0, c, { selfStream: true }); return [sent, i.history]; }, [RAID]), [[], []]);
  await done(off);
  const page = await start();
  await page.evaluate(([c]) => { i.startedAt = Date.now(); voice(0, c, { selfStream: true }); i.startedAt -= 6e5; voice(0, c, { selfStream: true, selfMute: true }); }, [RAID]);
  assert.deepEqual(await sent(page), []);
  await done(page);
});

test("one alert when a stream starts, none when it restarts at once, one again later", async () => {
  const page = await start();
  const go = () => page.evaluate(([c]) => { voice(0, c, { selfStream: true }); }, [RAID]), stop = () => page.evaluate(([c]) => voice(0, c), [RAID]);
  await stop(); await go();
  assert.deepEqual(await sent(page), [["stream", "Mira is live in Raid Room (Sunday Raid)", RAID]]);
  assert.deepEqual(await page.evaluate(() => i.history.map((e) => [e.type, e.uid === A])), [["stream", true]]);
  await stop(); await go();
  assert.equal((await sent(page)).length, 1, "restarted at once");
  await stop(); await page.clock.fastForward(11 * 60e3); await go();
  assert.equal((await sent(page)).length, 2, "ten minutes later it is news");
  await done(page);
});

test("a pause, hours, the chosen channel and priority apply", async () => {
  for (const [name, rule, cfg, count, missed] of [["pause", {}, { snoozeUntil: 4e12 }, 0, 1], ["priority", { vip: true }, { snoozeUntil: 4e12 }, 1, 0],
    ["hours", { from: "03:00", to: "04:00" }, {}, 0, 0], ["other channel", { onlyChannel: LOUNGE }, {}, 0, 0], ["chosen channel", { onlyChannel: RAID }, {}, 1, 0]]) {
    const page = await start({ stream: true, ...rule });
    assert.deepEqual(await page.evaluate(([cfg, c]) => { Object.assign(i.cfg, cfg); voice(0, c, { selfStream: true }); return [sent.length, i.missed.list.length]; }, [cfg, RAID]), [count, missed], name);
    await done(page);
  }
});

test("the toast of a stream has its actions on one row, and the eye does not join", async () => {
  const page = await start();
  for (const [lang, labels] of [["en", ["Join", "Join muted", "View", "Message"]], ["fr", ["Rejoindre", "Rejoindre muet", "Voir", "Message"]]]) {
    const seen = await page.evaluate(([lang, c]) => {
      i.cfg.language = lang; sent.length = 0; i.streamLeft.clear(); voice(0, c); i.streamLeft.clear(); voice(0, c, { selfStream: true });
      const s = sent.at(-1), went = [], joined = [];
      i.Transition = { transitionTo: (to) => went.push(to) }; i.ChannelActions = { selectVoiceChannel: (id) => joined.push(id) };
      i.toastHost.replaceChildren(); i.showToast(s.msg, s.cid, s.type, s.uid, s.x);
      const b = all(".pc-toast-actions .pc-btn"), out = { labels: b.map((e) => e.textContent || e.title.split(":")[0]), rows: new Set(b.map((e) => e.offsetTop)).size };
      b[2].click();
      return { ...out, went: went.length, joined: joined.length };
    }, [lang, RAID]);
    assert.deepEqual(seen, { labels, rows: 1, went: 1, joined: 0 });
  }
  await done(page);
});

test("who is alone: bots do not count, and it shows after ten minutes", async () => {
  const page = await start(), note = (n = 0) => page.evaluate((n) => i.voiceNote(ids[n]), n);
  await page.evaluate(([c]) => { __fake.users[ids[2]].bot = true; voice(0, c); voice(2, c); }, [RAID]);
  assert.equal(await note(), "");
  await page.clock.fastForward(12 * 60e3);
  assert.equal(await note(), "nobody else for 12 min");
  await page.evaluate(([c]) => voice(1, c), [RAID]);
  assert.equal(await note(), "", "someone came");
  await page.evaluate(([c]) => voice(1, c), [LOUNGE]);
  assert.equal(await note(), "", "the time starts again");
  await page.clock.fastForward(12 * 60e3);
  assert.deepEqual([await note(0), await note(1)], ["nobody else for 12 min", "nobody else for 12 min"]);
  await page.evaluate(() => { i.aloneSince.clear(); i.trackAlone(new Set(i.current.values()), null); });
  assert.equal(await note(), "nobody else", "before Discord was opened: no time");
  await done(page);
});

test("muted, deafened and AFK are written on the line and in the panel, live has its badge", async () => {
  const page = await start();
  const seen = await page.evaluate(([c]) => {
    const meta = () => { i.goTab("live"); const row = one(`.pc-live [data-entry='user:${A}']`); return [row.querySelector(".pc-frow-meta").textContent, !!row.querySelector(".pc-badge.live")]; }, out = {};
    voice(1, c); voice(0, c, { selfMute: true }); out.mute = meta();
    voice(0, c, { selfMute: true, selfDeaf: true, selfStream: true }); out.deaf = meta();
    i.openEntry("user", A); out.panel = one(".pc-sheet-state").textContent; out.rows = all(".pc-sheet .pc-row-title").map((e) => e.textContent).includes("Notify when they go live"); out.misfits = misfits();
    const g = Object.values(__fake.guilds).find((x) => x.id === __fake.channels[c].guild_id); g.afkChannelId = c; out.afk = meta();
    voice(0, null); out.gone = i.voiceNote(A);
    return out;
  }, [RAID]);
  assert.match(seen.mute[0], / · muted/); assert.equal(seen.mute[1], false);
  assert.match(seen.deaf[0], / · deafened/); assert.doesNotMatch(seen.deaf[0], /muted/); assert.equal(seen.deaf[1], true);
  assert.match(seen.panel, /^Live · Raid Room .*deafened$/);
  assert.match(seen.afk[0], /in the AFK channel · deafened/);
  assert.deepEqual([seen.rows, seen.misfits, seen.gone], [true, [], ""]);
  await done(page);
});

test("the option survives a copy between PCs and keeps the person followed", async () => {
  const page = await start();
  assert.deepEqual(await page.evaluate(() => { i.setUserFlag(A, "join"); i.setUserFlag(A, "join"); return [i.cfg.users[A]?.stream, i.ruleState(i.cfg.users[A]) === i.t("menu.stFollowing")]; }), [true, true]);
  assert.deepEqual(await page.evaluate(() => {
    const put = (id, v) => { i.cfg.syncOn = true; i.applyCfg({ cfg: { [`users:${id}`]: [Date.now(), v] } }, {}); return i.cfg.users[id]; };
    return [put("300000000000000099", { join: true, stream: true }).stream, "stream" in put("300000000000000098", { join: true, stream: "yes" })];
  }), [true, false]);
  await done(page);
});
