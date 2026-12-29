// Minimal stand-in for BetterDiscord and the Discord stores, just enough to run VoiceRadar and EclipseSwitch in a plain browser page.
// Everything here is fake: names, IDs, avatars, channels and activity are invented for the screenshots.
(() => {
  const data = new Map();
  const svg = (letter, hue) => "data:image/svg+xml;utf8," + encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='128' height='128'><rect width='128' height='128' fill='hsl(${hue},55%,45%)'/><text x='64' y='84' font-family='Arial' font-size='64' font-weight='700' fill='white' text-anchor='middle'>${letter}</text></svg>`);

  const people = [["Mira", "mira.fx", 210], ["Okami", "okami_", 15], ["Juno", "junoplays", 160], ["Pixel", "pixelwave", 280],
    ["Rook", "rook.gg", 35], ["Sable", "sable", 330], ["Tango", "tango42", 100], ["Wren", "wren.live", 190]];
  const users = {};
  people.forEach(([globalName, username, hue], i) => {
    const id = String(300000000000000000n + BigInt(i) * 1111111111111n + 17n);
    users[id] = { id, globalName, username, bot: false, getAvatarURL: () => svg(globalName[0], hue) };
  });
  const uids = Object.keys(users);
  users["310000000000000017"] = { id: "310000000000000017", globalName: "Mika", username: "mika.wav", bot: false, getAvatarURL: () => svg("M", 300) }; // someone not followed, for the search picture
  const me = { id: "300009999999999999", globalName: "You", username: "you", bot: false, getAvatarURL: () => svg("Y", 250) };
  users[me.id] = me;

  const guilds = { "900000000000000001": { id: "900000000000000001", name: "Night Owls" }, "900000000000000002": { id: "900000000000000002", name: "Sunday Raid" } };
  const chanList = [["800000000000000001", "Lounge", "900000000000000001"], ["800000000000000002", "Game Night", "900000000000000001"],
    ["800000000000000003", "Raid Room", "900000000000000002"], ["800000000000000004", "Chill", "900000000000000002"]];
  const channels = Object.fromEntries(chanList.map(([id, name, guild_id]) => [id, { id, name, guild_id, type: 2 }]));
  const live = { [chanList[0][0]]: [uids[0], uids[2]], [chanList[2][0]]: [uids[1], uids[3], uids[4]] };

  const voice = {}; // userId -> { selfStream, selfMute, selfDeaf }
  const games = {}; // userId -> { name, created_at }: what each one plays

  const stores = {
    UserStore: { getUser: (id) => users[id] ?? null, getUsers: () => users, getCurrentUser: () => me,
      _dispatcher: { subscribe() {}, unsubscribe() {}, dispatch() {} } },
    GuildStore: { getGuilds: () => guilds, getGuild: (id) => guilds[id] ?? null },
    ChannelStore: { getChannel: (id) => channels[id] ?? null,
      getMutableGuildChannelsForGuild: (gid) => Object.fromEntries(Object.values(channels).filter((c) => c.guild_id === gid).map((c) => [c.id, c])) },
    SelectedChannelStore: { getVoiceChannelId: () => null, getChannelId: () => null },
    VoiceStateStore: { getAllVoiceStates: () => ({}), getVoiceStatesForChannel: (cid) => Object.fromEntries((live[cid] ?? []).map((u) => [u, {}])), getVoiceStateForUser: (id) => { const channelId = Object.keys(live).find((c) => live[c].includes(id)); return channelId ? { userId: id, channelId, ...voice[id] } : null; } },
    PresenceStore: { getStatus: () => "online", getActivities: (id) => (games[id] ? [{ type: 0, ...games[id] }] : []), addChangeListener() {}, removeChangeListener() {} },
    GameStore: { games: ["Star Harbor", "Iron Valley", "Star Harbor II"].map((name) => ({ name })) },
    RelationshipStore: { getFriendIDs: () => uids.slice(0, 6) },
    LocaleStore: { locale: "en-US" },
  };

  window.BdApi = {
    Data: { load: (p, k) => (data.has(`${p}/${k}`) ? structuredClone(data.get(`${p}/${k}`)) : undefined), save: (p, k, v) => { data.set(`${p}/${k}`, structuredClone(v)); } },
    DOM: {
      addStyle(id, css) { document.getElementById(`bd-${id}`)?.remove(); const s = document.createElement("style"); s.id = `bd-${id}`; s.textContent = css; document.head.append(s); },
      removeStyle(id) { document.getElementById(`bd-${id}`)?.remove(); },
    },
    UI: { showToast() {} },
    ContextMenu: { buildItem: (o) => o, patch() {}, unpatch() {} },
    Net: { fetch: () => Promise.reject(new Error("offline")) },
    Themes: { get: () => ({ version: window.__theme ?? "0.0.0" }), isEnabled: () => true, folder: "" },
    Plugins: { get: () => ({ version: window.__version ?? "0.0.0" }), isEnabled: () => false, folder: "" },
    Webpack: { getStore: (n) => stores[n], getModule: () => undefined, getByKeys: () => undefined },
  };
  // a disk in memory, for the sync folder: path -> { text, mtimeMs }
  const disk = new Map(), base = (p) => p.split("\\").pop();
  const file = (p) => { const f = disk.get(p); if (!f) throw new Error(`ENOENT: ${base(p)}`); return f; };
  const fs = {
    existsSync: (p) => p === window.process.env.OneDrive || [...disk.keys()].some((k) => k === p || k.startsWith(`${p}\\`)),
    mkdirSync() {}, readdirSync: (d) => [...disk.keys()].filter((k) => k.startsWith(`${d}\\`)).map(base),
    statSync: (p) => ({ mtimeMs: file(p).mtimeMs, size: file(p).text.length }),
    writeFileSync: (p, text) => { disk.set(p, { text, mtimeMs: (disk.get(p)?.mtimeMs ?? Date.now()) + 1 }); },
    readFile: (p, enc, done) => { let f = null, err = null; try { f = file(p).text; } catch (e) { err = e; } Promise.resolve().then(() => done(err, f)); },
  };
  window.process = { env: { OneDrive: "C:\\Users\\you\\OneDrive", COMPUTERNAME: "DESKTOP" } };
  window.require = (m) => (m === "fs" ? fs : { join: (...x) => x.filter(Boolean).join("\\"), basename: base });
  window.__disk = disk;

  window.__fake = { games, voice, users, uids, channels, chanList, guilds, live, svg, me };
})();
