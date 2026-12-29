// Fills a started VoiceRadar instance with invented follows, squads, habits, stats and history. Nothing is saved.
(() => {
  const { users, uids, channels, chanList, guilds, live } = window.__fake;
  const inst = window.__inst;
  for (const k of ["save", "flush", "saveStats", "saveHistory", "scheduleFlush"]) inst[k] = () => {};
  inst.current = new Map(Object.entries(live).flatMap(([cid, us]) => us.map((u) => [u, cid])));
  const cfg = inst.cfg;
  cfg.language = "en";
  cfg.users = {
    [uids[0]]: { join: true, leave: false },
    [uids[1]]: { join: true, leave: true, vip: true, color: "#f0b232" },
    [uids[3]]: { join: true, leave: false, onlyChannel: chanList[2][0] },
    [uids[5]]: { join: true, leave: false },
  };
  cfg.channels = {
    [chanList[0][0]]: inst.newChannelRule({ join: true, leave: true }),
    [chanList[2][0]]: inst.newChannelRule({ join: true, filterMode: "deny", filterUsers: [uids[6]], minUsers: 2 }),
    [chanList[3][0]]: inst.newChannelRule({ join: true }),
  };
  cfg.squads = {
    sqdemo1: { name: "Raid crew", color: "#5865f2", members: [uids[1], uids[3], uids[4], uids[6]], minPresent: 3, sound: "", enabled: true, scope: "channel" },
    sqdemo2: { name: "Night owls", color: "#23a55a", members: [uids[0], uids[2], uids[5]], minPresent: 2, sound: "", enabled: true, scope: "server" },
  };
  cfg.watchOnce = {};
  // sync with an invented second PC, as it looks once both are linked
  Object.assign(cfg, { syncOn: true });
  Object.assign(inst, { syncState: "ok", syncedAt: Date.now() - 120e3, syncRun: () => {}, syncLast: () => {} });
  inst.syncPeers.set("laptop00", { name: "LAPTOP", at: Date.now() });
  // switch on a few options so their sub-settings show up in the pictures
  Object.assign(cfg, { quietOn: true, quietWeekend: true, focusGame: true, focusVoice: true, absenceOn: true, digest: "weekly" });

  // habits: evening players (deterministic pseudo-random numbers, so the picture is stable)
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const hab = { users: {} };
  [uids[0], uids[1], uids[3], uids[5]].forEach((uid, i) => {
    const slots = {}; let total = 0;
    for (let d = 0; d < 7; d++) for (let h = 0; h < 24; h++) {
      const peak = d === 5 || d === 6 || d === 0 ? 21 + (i % 2) : 20;
      const base = Math.max(0, 6 - Math.abs(h - peak) * 2);
      const n = base > 0 ? Math.round((base + (d >= 5 ? 2 : 0)) * (0.6 + rnd()) * (i === 3 ? 0.5 : 1)) : 0;
      if (n > 0) { slots[`${d}-${h}`] = n; total += n; }
    }
    hab.users[uid] = { name: users[uid].globalName, since: Date.now() - 45 * 864e5, total, slots, last: {}, lastSeen: Date.now() - 3600e3, lastLeft: Date.now() - (2 + i * 5) * 3600e3 };
  });
  hab.users[uids[2]] = { name: users[uids[2]].globalName, since: Date.now() - 20 * 864e5, total: 2, slots: { "2-21": 1, "6-22": 1 }, last: {}, lastSeen: Date.now() - 26 * 3600e3, lastLeft: Date.now() - 25 * 3600e3 };
  // Sable is usually here on Thursdays around 20:00 (the clock reads Thursday 21:30) and has not shown up: the "later than usual" badge
  hab.users[uids[5]] = { name: users[uids[5]].globalName, since: Date.now() - 45 * 864e5, total: 9, slots: { "4-20": 6, "5-21": 3 }, last: {}, lastSeen: Date.now() - 27 * 3600e3, lastLeft: Date.now() - 26 * 3600e3 };
  inst.habits = hab;
  // who is in voice right now, and since when (people already there at start-up have no start time)
  inst.voiceSince = new Map([[uids[0], Date.now() - 42 * 60e3], [uids[2], Date.now() - 9 * 60e3], [uids[1], Date.now() - 75 * 60e3], [uids[3], null], [uids[4], Date.now() - 20 * 60e3]]);

  const st = inst.emptyStats();
  st.since = Date.now() - 30 * 864e5;
  [[0, 34, 31, 41], [1, 28, 27, 33], [2, 17, 15, 19], [3, 22, 20, 26], [4, 12, 12, 9], [6, 8, 7, 6]]
    .forEach(([i, j, l, hrs]) => { st.byUser[uids[i]] = { name: users[uids[i]].globalName, join: j, leave: l, ms: hrs * 3600e3 }; });
  chanList.forEach(([id, name], i) => { st.byChannel[id] = { name, join: [41, 12, 52, 28][i], leave: [38, 11, 49, 27][i], ms: 3600e3 * [60, 14, 48, 12][i] }; });
  st.byHour = [1, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 4, 3, 3, 4, 5, 8, 14, 22, 31, 36, 28, 12];
  st.byDay = [22, 11, 9, 12, 14, 28, 31];
  st.time = { ms: 3600e3 * 134, n: 121 };
  st.together = { [uids[1]]: 3600e3 * 22, [uids[3]]: 3600e3 * 17, [uids[2]]: 3600e3 * 9 };
  st.togetherN = { [uids[1]]: 14, [uids[3]]: 11, [uids[2]]: 6 };
  st.togetherBy = { [uids[1]]: { [chanList[2][0]]: 3600e3 * 16, [chanList[1][0]]: 3600e3 * 6 }, [uids[3]]: { [chanList[2][0]]: 3600e3 * 13, [chanList[0][0]]: 3600e3 * 4 }, [uids[2]]: { [chanList[0][0]]: 3600e3 * 9 } };
  inst.stats = st;
  // long-term record: 90 days, one person getting busier and one fading out
  const trends = { days: {}, cs: inst.dayKey(Date.now() - 89 * 864e5) };
  for (let i = 89; i >= 0; i--) {
    const d = new Date(Date.now() - i * 864e5), key = inst.dayKey(d.getTime());
    const wk = d.getDay() === 5 || d.getDay() === 6 ? 1.8 : 1, day = { j: 0, ms: 0, u: {} };
    [[0, 1], [1, i < 20 ? 0.3 : 1.4], [2, 0.6], [3, i < 20 ? 2.2 : 0.8], [4, 0.7]].forEach(([n, w], k) => {
      const j = Math.round(wk * w * (0.5 + rnd() * 1.6));
      if (j) { day.u[uids[n]] = [j, j * (35 + Math.round(rnd() * 70)) * 60e3]; day.j += j; day.ms += day.u[uids[n]][1]; }
    });
    // where they went, and the evenings spent with them (same totals, split over the channels)
    const share = (list, n) => list.forEach(([c, part]) => { const y = (day.c[chanList[c][0]] ??= [0, 0]); y[0] += Math.round(day.j * part * n); y[1] += day.ms * part * n; });
    day.c = {}; day.w = {};
    share(i < 7 ? [[2, 0.5], [0, 0.3], [3, 0.2]] : [[2, 0.35], [0, 0.4], [1, 0.25]], 1);
    if (i % 2 === 0) { day.w[uids[3]] = { [chanList[2][0]]: (80 + (i % 5) * 15) * 60e3 }; day.w[uids[1]] = { [chanList[2][0]]: (i < 7 ? 60 : 95) * 60e3 }; }
    if (i % 3 === 0) day.w[uids[2]] = { [chanList[0][0]]: 50 * 60e3 };
    trends.days[key] = day;
  }
  inst.trends = trends;

  const ev = (mins, uid, cid, type, dur) => ({ ts: Date.now() - mins * 60e3, uid, name: users[uid].globalName, cid, channel: channels[cid].name, guild: guilds[channels[cid].guild_id].name, type, dur });
  inst.history = [ev(4, uids[2], chanList[0][0], "join"), ev(11, uids[4], chanList[2][0], "join"), ev(18, uids[3], chanList[2][0], "join"),
    ev(35, uids[6], chanList[1][0], "leave", 52 * 60e3), ev(52, uids[1], chanList[2][0], "join"), ev(74, uids[0], chanList[0][0], "join"),
    ev(130, uids[5], chanList[3][0], "leave", 95 * 60e3), ev(190, uids[6], chanList[1][0], "join"), ev(260, uids[3], chanList[2][0], "leave", 118 * 60e3)];
  st.pairs = {};
  [[1, 3, 19], [1, 4, 11], [1, 6, 5], [0, 2, 14], [0, 5, 8], [3, 4, 9]].forEach(([a, b, n]) => { st.pairs[[uids[a], uids[b]].sort().join("|")] = n; });
  // people who arrive later tonight, for the outer ring and the timeline (the clock reads Thursday 21:30)
  hab.users[uids[7]] = { name: users[uids[7]].globalName, since: Date.now() - 45 * 864e5, total: 11, slots: { "4-23": 5, "5-1": 6 }, last: {}, lastSeen: Date.now() - 30 * 3600e3, lastLeft: Date.now() - 29 * 3600e3 };
  hab.users[uids[6]] = { name: users[uids[6]].globalName, since: Date.now() - 45 * 864e5, total: 12, slots: { "4-22": 5, "5-20": 7 }, last: {}, lastSeen: Date.now() - 40 * 60e3, lastLeft: Date.now() - 35 * 60e3 };
  hab.users[uids[5]].slots = { "4-20": 6, "5-0": 3 };
  cfg.squads.sqdemo2.members.push(uids[7]);
  st.best = { uid: uids[1], cid: chanList[2][0], ms: 5.2 * 3600e3, ts: Date.now() - 6 * 864e5 };
  st.mine = Object.fromEntries([95, 0, 140, 60, 0, 210, 180, 45, 0, 120, 75, 0, 160, 50].map((m, i) => [inst.dayKey(Date.now() - (13 - i) * 864e5), m * 60e3]));
  cfg.notes = { [uids[1]]: "Raid leader, free on Fridays" };
  Object.assign(cfg.users[uids[5]], { from: "18:00", to: "23:30" });
  channels[chanList[0][0]].userLimit = 2;
  inst.missed = { recapAt: Date.now(), list: [
    { ts: Date.now() - 11 * 60e3, uid: uids[4], ids: [uids[4]], cid: chanList[2][0], type: "join", msg: "Rook joined Raid Room (Sunday Raid)", reason: "focus" },
    { ts: Date.now() - 35 * 60e3, uid: uids[6], ids: [uids[6]], cid: chanList[1][0], type: "leave", msg: "Tango left Game Night (Night Owls)", reason: "snooze" }] };
  // games with invented names: two people already in voice, two who are not
  Object.assign(window.__fake.voice, { [uids[1]]: { selfStream: true }, [uids[4]]: { selfMute: true, selfDeaf: true }, [uids[2]]: { selfMute: true } });
  for (const [n, name, mins] of [[1, "Star Harbor", 70], [3, "Star Harbor", 64], [5, "Star Harbor", 25], [7, "Iron Valley", 48]]) window.__fake.games[uids[n]] = { name, created_at: Date.now() - mins * 60e3 };
  Object.assign(cfg.squads.sqdemo1, { near: true, game: true, games: ["Star Harbor"] });
  Object.assign(cfg.users[uids[3]], { game: true, games: ["Star Harbor", "Iron Valley"] });
  inst.trackedIds = null;
  inst.ui = undefined;
})();
