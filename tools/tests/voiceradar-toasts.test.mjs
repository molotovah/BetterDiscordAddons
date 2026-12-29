// VoiceRadar: a toast says who is in the channel, and looking at the channel does not cost the Join button.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { closeBrowser, voiceRadar } from "./harness.mjs";

after(closeBrowser);

const LOUNGE = "800000000000000001", RAID = "800000000000000003";

/** An empty Discord. `put(n, channel)` moves an invented person, `toast(n)` shows the alert of their arrival. */
async function start(lang = "en") {
  const page = await voiceRadar();
  await page.evaluate(([lang, RAID]) => {
    window.u = __fake.uids; window.went = []; window.joined = [];
    Object.assign(i.cfg, { language: lang, users: { [u[0]]: { join: false, leave: false } }, channels: {}, squads: {}, toastSecs: 8, mode: "discord", sound: false });
    i.current.clear(); i.trackedIds = null; i.toastHost.replaceChildren();
    i.Transition = { transitionTo: (to) => went.push(to) }; i.ChannelActions = { selectVoiceChannel: (id) => joined.push(id) };
    window.put = (n, channelId) => i.handler({ voiceStates: [{ userId: n === "me" ? __fake.me.id : u[n], channelId }] });
    window.toast = (n, type = "join", cid = RAID) => i.showToast("x", cid, type, u[n], { names: i.userName(u[n]), single: true });
    window.who = (e = one(".pc-toast")) => [...e.querySelectorAll(".pc-toast-who span")].map((s) => s.textContent).join(" ");
    window.eye = (e = one(".pc-toast")) => e.querySelectorAll(".pc-toast-ic")[0];
  }, [lang, RAID]);
  return page;
}
const done = async (page) => { assert.deepEqual(page.errors, []); assert.deepEqual(await page.evaluate(() => [...badTexts]), []); await page.context().close(); };

test("who is there: alone, then named, counted, and gone, while the toast is on screen", async () => {
  for (const [lang, alone, two, many, still, gone] of [["en", "Nobody else for now", /^With \S+ and \S+$/, /^With \S+, \S+, \S+ and 2 others$/, /^Still there: /, "No longer there"],
    ["fr", "Personne d'autre pour l'instant", /^Avec \S+ et \S+$/, /^Avec \S+, \S+, \S+ et 2 autres$/, /^Encore là : /, "N'y est plus"]]) {
    const page = await start(lang), step = (list) => page.evaluate(([list, c]) => { for (const [n, on] of list) put(n, on ? c : null); return who(); }, [list, RAID]);
    await page.evaluate((c) => { put(1, c); toast(1); }, RAID);
    assert.equal(await step([]), alone);
    assert.match(await step([[2, 1], [3, 1]]), two);
    assert.match(await step([[4, 1], [5, 1], [0, 1]]), many);
    assert.ok(await page.evaluate(() => who().includes(i.userName(u[0]))), "a followed person is named first");
    assert.match(await step([[1, 0]]), still);
    assert.equal(await step([[0, 0], [2, 0], [3, 0], [4, 0], [5, 0]]), gone);
    await done(page);
  }
});

test("bots are not company, and people Discord does not know are counted, never shown as numbers", async () => {
  const page = await start();
  assert.equal(await page.evaluate((c) => { __fake.users[u[2]].bot = true; put(1, c); put(2, c); toast(1); return who(); }, RAID), "Nobody else for now");
  assert.equal(await page.evaluate((c) => { i.handler({ voiceStates: [{ userId: "999999999999999999", channelId: c }] }); return who(); }, RAID), "1 person");
  assert.match(await page.evaluate((c) => { put(3, c); return who(); }, RAID), /^With \S+ and 1 other$/);
  await done(page);
});

test("a departure names nobody and has no eye", async () => {
  const page = await start();
  assert.deepEqual(await page.evaluate((c) => { put(2, c); put(3, c); toast(1, "leave"); return [who(), all(".pc-toast-ic").length, one(".pc-toast-actions").innerText]; }, RAID), ["", 0, "Message"]);
  await done(page);
});

test("the eye shows the channel, does not join, and the toast waits with its Join button", async () => {
  const page = await start();
  await page.evaluate((c) => { put(1, c); toast(1); eye().click(); }, RAID);
  assert.deepEqual(await page.evaluate(() => [went.length, joined.length, all(".pc-toast-bar").length]), [1, 0, 0]);
  await page.evaluate(() => { const e = one(".pc-toast"); e.dispatchEvent(new MouseEvent("mouseenter")); e.dispatchEvent(new MouseEvent("mouseleave")); });
  await page.clock.fastForward(60e3);
  assert.equal(await page.evaluate(() => all(".pc-toast").length), 1, "still there a minute later");
  await page.evaluate(() => one(".pc-toast-actions .pc-btn").click());
  assert.deepEqual(await page.evaluate(() => [joined, all(".pc-toast").length]), [[RAID], 0]);
  await done(page);
});

test("without a look the toast leaves by itself, and lets go of the voice events", async () => {
  const page = await start();
  const before = await page.evaluate(() => i.liveListeners.size);
  await page.evaluate((c) => { put(1, c); toast(1); }, RAID);
  await page.clock.fastForward(9e3);
  assert.deepEqual(await page.evaluate((b) => [all(".pc-toast").length, i.liveListeners.size - b], before), [0, 0]);
  await done(page);
});

test("a toast looked at goes when the channel empties or when I am in it", async () => {
  for (const last of [[1, null], ["me", RAID]]) {
    const page = await start();
    assert.deepEqual(await page.evaluate(([[n, to], c]) => { put(1, c); toast(1); eye().click(); const a = all(".pc-toast").length; put(n, to); return [a, all(".pc-toast").length]; }, [last, RAID]), [1, 0]);
    await done(page);
  }
});

test("newer alerts push out the others first, and one channel keeps one toast", async () => {
  const page = await start();
  assert.deepEqual(await page.evaluate(([a, b]) => {
    put(1, a); put(2, b); toast(1); const first = one(".pc-toast"); eye(first).click();
    for (let k = 0; k < 6; k++) toast(2, "join", b);
    const stays = first.isConnected, count = all(".pc-toast").length;
    toast(1); eye(all(".pc-toast").at(-1)).click();
    return [stays, count, first.isConnected];
  }, [RAID, LOUNGE]), [true, 4, false]);
  await done(page);
});

test("everything fits on one row with long names, in both languages", async () => {
  for (const lang of ["en", "fr"]) {
    const page = await start(lang);
    const out = await page.evaluate((c) => {
      i.userName = () => "InvincibleWarriorWWWWWWWW";
      for (const n of [1, 2, 3, 4, 5, 6]) put(n, c);
      toast(1);
      const e = one(".pc-toast"), edge = e.getBoundingClientRect().right - 12, b = [...e.querySelectorAll(".pc-toast-actions .pc-btn")], line = one(".pc-toast-who"), rest = line.lastChild;
      return { rows: new Set(b.map((x) => x.offsetTop)).size, heights: new Set(b.map((x) => x.offsetHeight)).size, inside: [...b, line, rest].every((x) => x.getBoundingClientRect().right <= edge + 1), rest: rest.scrollWidth <= rest.clientWidth, line: line.offsetHeight < 20, names: b.every((x) => x.textContent || x.getAttribute("aria-label")) };
    }, RAID);
    assert.deepEqual(out, { rows: 1, heights: 1, inside: true, rest: true, line: true, names: true });
    await done(page);
  }
});
