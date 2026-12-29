/**
 * @name VoiceRadar
 * @author molotovah
 * @authorLink https://github.com/molotovah
 * @version 0.54.0
 * @license GPL-3.0-only
 * @description Know the moment friends join voice, even when you are not in it: alerts with one-click Join, squads, learned habits and forecasts, statistics and trends. / Sache dès qu'un ami rejoint un vocal, même sans y être : alertes avec Rejoindre en un clic, groupes, habitudes apprises et prévisions, statistiques et tendances.
 * @donate https://paypal.me/molotovah
 * @patreon https://www.patreon.com/molotovah
 * @website https://github.com/molotovah/BetterDiscordAddons/tree/main/Plugins/VoiceRadar
 * @source https://github.com/molotovah/BetterDiscordAddons/tree/main/Plugins/VoiceRadar/VoiceRadar.plugin.js
 */

// ───────────────────────── translations ─────────────────────────

const I18N = {
  en: {
    "quiet.mute": "No notification",
    "quiet.silent": "Silent toast",
    "toast.pos.br": "Bottom right",
    "toast.pos.bl": "Bottom left",
    "toast.pos.tr": "Top right",
    "toast.pos.tl": "Top left",
    "mode.discord": "In Discord",
    "mode.windows": "Windows",
    "mode.both": "Both",
    "nav.search": "Search",
    "pal.ph": "Search a person, a channel, a setting or an action",
    "pal.pages": "Pages",
    "pal.people": "People",
    "pal.channels": "Voice channels",
    "pal.squads": "Squads",
    "pal.settings": "Settings",
    "pal.actions": "Actions",
    "pal.join": "Join {name}",
    "pal.hint": "Arrows to move, Enter to open, Escape to close",
    "sheet.nobody": "Nobody is in this channel.",
    "sheet.about": "Good to know",
    "hours.on": "Only at certain hours",
    "hours.desc": "Outside these hours nothing pops up, the history still records it.",
    "note.label": "Private note",
    "note.ph": "Only you can read it, for example: plays support, free on Fridays",
    "room.full": "Full",
    "room.notify": "Tell me when there is room",
    "room.on": "Waiting for room",
    "room.title": "There is room",
    "room.alert": "A place opened in {where} ({n}/{max})",
    "mine.title": "Your voice time",
    "mine.week": "{t} in the last 7 days",
    "mine.empty": "Counted from this version on, the next time you join voice.",
    "rec.title": "Records",
    "rec.session": "Longest session",
    "rec.day": "Busiest day",
    "rec.streak": "Current best streak",
    "rec.dayN": "{n} joins",
    "rec.streakN": "{n} days in a row",
    "look.accent": "Accent colour",
    "look.accentDesc": "The first follows your Discord theme.",
    "look.auto": "Theme colour",
    "look.density": "Density",
    "look.dense": "Compact",
    "look.cosy": "Comfortable",
    "look.motion": "Animations",
    "look.motionDesc": "The radar sweep and transitions.",
    "tab.live": "Radar",
    "live.none": "None of the people you follow are in voice right now.",
    "live.here": "You are here",
    "live.count": "{n} people",
    "live.countOne": "1 person",
    "live.others": "+{n} others",
    "live.otherOne": "+1 other",
    "live.followed": "Followed",
    "stats.withYou": "With you",
    "stats.meet": "Where you meet",
    "stats.meetTip": "Time shared in this channel, added up over the people",
    "habits.off": "Learning is off: nothing new is recorded.",
    "habits.openSet": "Open the setting",
    "live.rest": "Others",
    "live.whoTip": "See who is here",
    "toast.k.join": "Joined voice",
    "toast.k.leave": "Left voice",
    "live.for": "for {t}",
    "live.next": "Next 12 hours",
    "live.nextDesc": "When the people you follow usually arrive, from their habits.",
    "live.nextNone": "No arrival to predict yet: forecasts start after {n} joins per person.",
    "live.nextEmpty": "None of the people you follow usually arrive in the next 12 hours.",
    "live.leg2": "Within 2 h",
    "live.leg12": "Within 12 h",
    "live.you": "You",
    "live.blipNow": "{name}: {where}",
    "live.blipSoon": "{name}: around {hour}, {pct}%",
    "live.start": "Follow someone",
    "st.voice": "{n} in voice",
    "st.game": "{n} in a game",
    "st.soon": "{n} expected soon",
    "st.snooze": "Alerts paused until {time}",
    "st.quiet": "Quiet hours: alerts are held back",
    "st.focus": "Focus mode: alerts are held back",
    "st.dnd": "Do Not Disturb: alerts are held back",
    "pause.title": "Pause alerts",
    "pause.30": "For 30 minutes",
    "pause.60": "For 1 hour",
    "pause.180": "For 3 hours",
    "pause.morning": "Until 8:00",
    "pause.resume": "Resume alerts",
    "pause.note": "Priority people still get through",
    "pause.on": "Alerts paused until {time}",
    "pause.off": "Alerts are back on",
    "pause.btnTip": "right-click to pause for 1 hour",
    "pause.btnTipOn": "alerts paused until {time}, right-click to resume",
    "missed.title": "Missed alerts",
    "missed.seen": "Mark as seen",
    "missed.snooze": "paused",
    "missed.quiet": "quiet hours",
    "missed.focus": "focus",
    "missed.dnd": "Do Not Disturb",
    "missed.recapTitle": "While alerts were off",
    "missed.recap": "{n} missed alerts: {names}",
    "missed.recapOne": "1 missed alert: {names}",
    "missed.view": "View",
    "recap.on": "Recap of missed alerts",
    "recap.desc": "One notification with what you missed, once alerts are back.",
    "toast.pos": "Toast position",
    "btn.count": "Live counter on the button",
    "btn.countDesc": "Shows how many people you follow are in voice.",
    "btn.peek": "Preview on hover",
    "btn.peekDesc": "Who is in voice, with a Join button, without opening the window.",
    "peek.next": "Next: {name}, around {hour}",
    "peek.pause": "Pause for 1 h",
    "person.open": "See their card",
    "person.follow": "Follow",
    "person.withYou": "With you",
    "person.often": "Often with",
    "person.oftenTip": "{n} times in the same channel",
    "person.sessions": "Latest events",
    "person.when": "When they connect",
    "person.last14": "Last 14 days",
    "lang.label": "Language",
    "upd.title": "Plugin update",
    "upd.now": "Install updates automatically",
    "upd.nowDesc": "As soon as one is found and this window is closed.",
    "upd.card": "Version {remote} is available",
    "upd.cardDesc": "You have v{local}. Your settings and everything you follow are kept.",
    "upd.brings": "What it brings",
    "upd.more": "and {n} more",
    "upd.ok": "VoiceRadar is up to date",
    "upd.mine": "VoiceRadar v{version}",
    "upd.checked": "v{version} · checked at {time}",
    "upd.never": "Not checked for updates yet",
    "upd.checkNow": "Check now",
    "upd.retry": "Try again",
    "upd.autoOn": "Installed automatically",
    "upd.autoOff": "Automatic installation: off",
    "upd.autoWait": "It installs by itself when you close this window.",
    "upd.badge": "Update",
    "upd.quiet": "VoiceRadar was updated to v{version}. See What's new in its window.",
    "upd.status": "Installed version: v{version}",
    "upd.available": "Update available: v{remote} (installed v{local})",
    "upd.latest": "Up to date (v{version})",
    "upd.check": "Check for updates",
    "upd.install": "Update now",
    "upd.busy": "Please wait…",
    "upd.done": "VoiceRadar updated to v{version}",
    "upd.checkFail": "Could not check for updates: {error}",
    "upd.fail": "Update failed: {error}",
    "lang.auto": "Auto (Discord)",
    "toast.join": "Join",
    "toast.close": "Close",
    "toast.joinMuted": "Join muted",
    "view.open": "View",
    "view.tip": "Show the channel without joining it",
    "who.with": "With {names}",
    "who.more": "and {n} others",
    "who.moreOne": "and 1 other",
    "who.alone": "Nobody else for now",
    "who.gone": "No longer there",
    "who.still": "Still there: {names}",
    "squads.new": "New squad",
    "squads.defaultName": "Squad {n}",
    "squads.namePh": "Squad name",
    "squads.members": "Members ({n})",
    "squads.noMembers": "No member yet. Search a name or paste an ID below.",
    "squads.addPh": "Add a member (name or ID)",
    "squads.fromFollowed": "Add my followed people",
    "squads.threshold": "Alert from",
    "squads.thresholdUnit": "people in the same voice channel",
    "squads.liveNone": "Nobody in voice",
    "squads.liveAt": "{n}/{total} in {where}",
    "squads.enabled": "Active",
    "squads.delete": "Delete",
    "squads.confirm": "Click again to confirm",
    "squads.color": "Colour",
    "squads.alert": "{names} in {where} ({n}/{total})",
    "menu.squad": "Squads",
    "menu.newSquad": "New squad with this person",
    "menu.addAll": "Add the {n} here to a squad",
    "menu.allIn": "all in",
    "menu.toAdd": "{n} to add",
    "menu.addedTo": "{n} added to {name}",
    "menu.newSquadHere": "New squad with these people",
    "habits.desc": "When the people you follow come by. Nothing leaves your PC.",
    "habits.learn": "Learn habits",
    "habits.unusual": "Flag unusual times",
    "habits.unusualDesc": "An “Unusual” badge when someone joins at a rare time.",
    "habits.seen": "Last seen {ago}",
    "habits.neverSeen": "Not seen yet",
    "habits.next": "Likely: {when} around {hour} · {pct}%",
    "habits.whenToday": "today",
    "habits.together": "Best times to find people",
    "habits.togetherItem": "{day} {hour}h · about {n} people",
    "ago.now": "just now",
    "ago.min": "{n} min ago",
    "ago.h": "{n} h ago",
    "ago.d": "{n} d ago",
    "habits.learning": "Still learning · {n}/{need} joins seen",
    "habits.summary": "Usually {from}–{to}h, mostly {days}",
    "habits.observed": "{n} joins over {d} days",
    "habits.former": "No longer followed",
    "habits.formerDesc": "Their habits are kept in case you follow them again, and left out of every chart and forecast.",
    "habits.formerClear": "Clear all",
    "habits.cell": "{day} {hour}h · {pct}%",
    "habits.expected": "Expected now",
    "habits.inVoice": "In voice",
    "habits.today": "Today",
    "badge.unusual": "Unusual",
    "badge.unusualTip": "They rarely join at this time",

    "rule.minUsersDesc": "0 = always. Counts the person who just joined.",
    "rule.only": "Only in this voice channel (name or ID, optional)",
    "rule.sound": "Sound",
    "rule.soundDefault": "Default sound",
    "sec.quiet": "Quiet hours",
    "quiet.desc": "Events are still saved in the history, but nothing pops up.",
    "quiet.weekend": "Different hours on weekends",
    "quiet.action": "Action",
    "stats.desc": "Counted from every matching event since {date}.",
    "stats.people": "Most active people",
    "stats.channels": "Busiest channels",
    "stats.empty": "Nothing yet: stats fill up as followed events happen.",
    "stats.joins": "Joins",
    "stats.peopleN": "People",
    "stats.count": "{join} joins · {leave} leaves",
    "stats.d.fav": "Favourite channel",
    "stats.d.ofTheirs": "Their voice time with you",
    "stats.d.meet": "Where you meet",
    "stats.d.sessions": "Sessions together",
    "stats.d.sessionsVal": "{n} · {t} on average",
    "sync.on": "Sync between my PCs",
    "sync.desc": "Through a folder that OneDrive copies.",
    "sync.dir": "Shared folder",
    "sync.choose": "Choose…",
    "sync.follows": "What I follow",
    "sync.followsDesc": "People, channels, squads and notes.",
    "sync.prefs": "My settings",
    "sync.prefsDesc": "Except volume, pause and updates.",
    "sync.stats": "My activity",
    "sync.statsDesc": "Statistics, habits and history.",
    "sync.state": "Status",
    "sync.now": "Sync now",
    "sync.with": "Synced at {time} with {names}",
    "sync.alone": "Ready at {time}. Now turn it on on your other PC.",
    "sync.noDir": "No OneDrive on this PC: choose a folder.",
    "sync.missing": "Folder not found. Choose it again.",
    "sync.fail": "This folder cannot be used right now.",
    "erase.descSync": "Erasing cannot be undone and applies to all your synced PCs. Everything you follow is kept.",
    "erase.desc": "Erasing cannot be undone. Everything you follow is kept.",
    "erase.stats": "Erase statistics",
    "erase.habits": "Erase habits",
    "erase.history": "Erase history",
    "erase.statsDesc": "The All period starts again. The daily record is kept.",
    "erase.habitsDesc": "Forecasts start again from nothing, for everyone.",
    "erase.historyDesc": "Every event of the list.",
    "erase.go": "Erase",
    "data.follows": "What you follow",
    "data.desc": "To move to another PC, or restore.",
    "data.export": "Export (copy)",
    "data.import": "Import…",
    "data.exported": "Followed channels and people copied to the clipboard",
    "data.importTitle": "Paste the exported text",
    "data.importGo": "Import and merge",
    "data.imported": "Imported {c} channels and {u} people",
    "data.invalid": "This is not a valid VoiceRadar export",
    "btn.tip": "Followed channels and people",
    "btn.title": "Radar button",
    "btn.desc": "Opens VoiceRadar from the title bar of Discord.",
    "msg.join.one": "{names} joined {where}",
    "msg.join.many": "{names} joined {where}",
    "msg.leave.one": "{names} left {where}",
    "msg.leave.many": "{names} left {where}",
    "names.and": "and",
    "names.andOthers": "{list} and {n} others",
    "dm": "Direct message",
    "unknownChannel": "Unknown channel (server not loaded?)",
    "unit.s": "s",

    "notif.test": "Test notification",
    "notif.testDesc": "Shows an alert with these settings.",
    "notif.type": "Type",
    "notif.typeDesc": "In Discord: with a Join button.",
    "sound.enable": "Play a sound",
    "sound.source": "Sound source",
    "sound.sourceDesc": "Silent? Use the built-in beep.",
    "source.discord": "Discord sound",
    "source.builtin": "Built-in beep",
    "sound.join": "Join sound",
    "sound.leave": "Leave sound",
    "sound.test": "Test",
    "sound.stop": "Stop",
    "tab.activity": "Activity",
    "act.p7": "7 days",
    "act.p30": "30 days",
    "act.pall": "All",
    "act.period": "Period",
    "act.metric": "Ranked by",
    "act.vs": "Compared with the {n} days before",
    "act.chart": "Day by day",
    "act.chartAll": "Over time",
    "act.quiet": "Nobody joined during this period.",
    "act.soon": "Nothing counted yet: it fills in as people come and go in voice.",
    "act.quietYou": "No time shared in voice during this period.",
    "act.from": "Channels and time with you are counted since {date}.",
    "act.always": "Below: the whole record, whatever the period.",
    "act.formerN": "{n} people",
    "tab.settings": "Settings",
    "about.nav.credits": "Credits and license",
    "cl.title": "What's new",
    "tab.news": "What's new",
    "cl.lead": "What was added to VoiceRadar, latest first. Fixes are not listed.",
    "cl.unread": "New since your last visit: {n}",
    "cl.new": "New",
    "cl.upTo": "to v{v}",
    "cl.versions": "Versions",
    "cl.find": "Search the new features",
    "cl.t.all": "All",
    "cl.t.radar": "Radar",
    "cl.t.alerts": "Alerts",
    "cl.t.activity": "Activity",
    "cl.t.squads": "Squads",
    "cl.t.window": "Window",
    "cl.open": "Open {page}",
    "stats.rhythm": "When they come",
    "rh.desc": "How many times the people you follow came into voice, since the start. Click a box, a day or a time to see who.",
    "rh.empty": "Nobody has come yet. The map fills up with each join.",
    "rh.total": "Total",
    "rh.now": "Now",
    "rh.best": "the busiest time",
    "rh.at": "{day}, {time}",
    "rh.day": "{day}, all day",
    "rh.week": "Every day, {time}",
    "rh.one": "1 join",
    "rh.n": "{n} joins",
    "rh.often": "{n}× · around {hour}h",
    "tr.avg": "average {v}",
    "tr.running": "in progress",
    "tr.new": "new",
    "tr.tip": "{j} joins, {time}",
    "tr.none": "Nothing to note yet.",
    "tr.since": "Kept since {date} ({n} days with activity), for up to a year.",
    "tr.collecting": "Collecting from today.",
    "tr.empty": "The long-term record fills in as people join voice. Come back in a few days.",
    "habits.late": "Later than usual",
    "habits.lateDesc": "Usually here around {hour}, not seen yet",
    "habits.why": "{day} {hour}: present {n} weeks out of {weeks}",
    "habits.moreActive": "More active",
    "habits.lessActive": "Less active",
    "habits.shiftUp": "More active lately: {cur} joins in 14 days, {prev} in the 14 before",
    "habits.shiftDown": "Less active lately: {cur} joins in 14 days, {prev} in the 14 before",
    "squads.share": "Copy share code",
    "squads.shared": "Share code copied: send it to a friend",
    "squads.importShort": "Import",
    "squads.importPh": "Paste a squad share code",
    "squads.importGo": "Import",
    "squads.importOk": "Squad \"{name}\" imported",
    "squads.importBad": "This is not a valid share code",
    "list.searchShort": "Search",
    "list.showAll": "Show all {n}",
    "list.showLess": "Show less",
    "cl.installed": "Installed",
    "cl.updated": "VoiceRadar was updated to v{version}. Here is what changed.",
    "sup.desc": "If it saves you from missing a call, a donation pays for the time spent on updates and new features. Every bit helps and is never expected.",
    "sup.patreon": "Support on Patreon",
    "sup.paypal": "Donate with PayPal",
    "sup.bar": "Free and made by one person.",
    "sup.barBtn": "Support",
    "cred.title": "Credits",
    "cred.author": "Created and maintained by molotovah.",
    "cred.bd": "Built for BetterDiscord, thanks to its developers and the plugin community.",
    "cred.source": "Source code and guide",
    "lic.title": "License",
    "lic.desc": "Free software under the GNU GPL v3. You may use, modify and share it; a version you share must stay under the same license, with its source code.",
    "lic.full": "Read the full license",
    "flt.all": "All",
    "flt.users": "People",
    "flt.channels": "Channels",
    "flt.squads": "Squads",
    "live.title": "In voice now",
    "live.around": "Around you",
    "live.expected": "Expected within 12 hours",
    "live.offline": "Not in voice",
    "live.chance": "{pct}% likely",
    "row.bellOn": "Alert on arrival: on",
    "row.bellOff": "Alert on arrival: off",
    "row.leaves": "leaves too",
    "row.leavesOnly": "leaves only",
    "sheet.alerts": "Alerts",
    "squads.looks": "Name and colour",
    "squads.when": "When they are usually there",
    "squads.whenDesc": "Chance that {n} members or more are in voice around the same time, from the habits of {known} of {total}.",
    "squads.whenNone": "No regular time yet. It shows once {n} members come often enough around the same hour.",
    "near.row": "Notify when one is missing",
    "near.desc": "One alert at {n} of {need}, with who is online to message.",
    "near.title": "{name}: one missing",
    "near.msg": "{squad}, one missing: {names} in {where}.",
    "near.online": "Online: {names}",
    "near.nobody": "No other member is online",
    "near.ask": "Message {name}",
    "sheet.more": "More options",
    "sheet.moreSet": "{n} in use",
    "pal.new": "Not followed yet",
    "pal.id": "Follow this ID",
    "game.on": "playing {game}",
    "game.now": "Playing {game}",
    "game.row": "Notify on game start",
    "game.rowDesc": "One alert when they start a game, even outside voice.",
    "game.rowFar": "Not your friend: only when Discord shows you what they play.",
    "game.squad": "Notify when they play together",
    "game.squadDesc": "One alert when {n} members are on the same game, even outside voice.",
    "game.which": "Only these games",
    "game.any": "None chosen: any game.",
    "game.ph": "Name of a game",
    "game.playedNow": "Being played now",
    "game.typed": "Add as typed",
    "live.playing": "In a game",
    "squads.playing": "{n}/{total} on {game}",
    "toast.k.game": "Started a game",
    "toast.k.stream": "Went live",
    "msg.stream.one": "{names} is live in {where}",
    "stream.on": "Live",
    "stream.tip": "Sharing their screen",
    "stream.row": "Notify when they go live",
    "stream.desc": "One alert when they share their screen in voice.",
    "av.deaf": "deafened",
    "av.mute": "muted",
    "av.afk": "in the AFK channel",
    "av.alone": "nobody else",
    "av.aloneFor": "nobody else for {t}",
    "msg.game.one": "{names} started {game}",
    "msg.game.many": "{names} are on {game}",
    "tour.name": "Guided tour",
    "tour.desc": "The essentials in one minute, on the real screens.",
    "tour.step": "Step {n} of {total}",
    "tour.next": "Next",
    "tour.back": "Back",
    "tour.skip": "Skip",
    "tour.end": "Done",
    "tour.hello": "Welcome to VoiceRadar",
    "tour.hello.text": "It tells you when your friends are in voice, even when you are not. This tour shows the essentials in one minute.",
    "tour.hello.tip": "The arrow keys move from step to step, Escape leaves.",
    "tour.follow": "Choose who to follow",
    "tour.follow.text": "Press this button, then type the name of a person or a voice channel. You are only told about what you follow.",
    "tour.follow.tip": "Even faster: right-click a person or a voice channel in Discord, then VoiceRadar.",
    "tour.now": "See who is in voice",
    "tour.now.text": "Whoever is in voice comes first, then whoever is in a game, then whoever is expected soon. Join takes you to their channel, the eye shows it without joining.",
    "tour.now.tip": "The bell at the end of a line turns the arrival alert on or off.",
    "tour.radar": "Read the radar",
    "tour.radar.text": "The closer to the centre, the sooner: in voice now, then within 2 hours, then within 12 hours.",
    "tour.radar.tip": "Forecasts come from habits: they show after a few joins.",
    "tour.panel": "Click a line for its options",
    "tour.panel.text": "Everything about a person, a channel or a squad is in this panel: alerts first, then figures and habits.",
    "tour.panel.tip": "It can also tell you when they start a game or go live: two switches, off at first.",
    "tour.search": "Find anything",
    "tour.search.text": "One search for people, channels, squads, settings and actions. It is also where you follow someone new.",
    "tour.search.tip": "Shortcut in this window: Ctrl+K or /.",
    "tour.activity": "Look back",
    "tour.activity.text": "Who came, how often and for how long, over 7 days, 30 days or everything. The history is on the same page.",
    "tour.activity.tip": "Further down, a map of the week shows when they come: click a box to see who.",
    "tour.settings": "Choose how you are told",
    "tour.settings.text": "In Discord, through Windows, or both. The Test button of this block shows what an alert looks like.",
    "tour.settings.tip": "Discord on several PCs? Further down, in Data, sync keeps them alike through OneDrive.",
    "tour.pause": "Take a break",
    "tour.pause.text": "This button holds every alert for a while. What you missed waits for you on the Radar page.",
    "tour.pause.tip": "Quiet hours and focus do it by themselves: Settings, Quiet & focus.",
    "tour.bye": "You are ready",
    "tour.bye.text": "Click the radar icon at the top of Discord to come back here. Point at it to see who is in voice without opening the window.",
    "tour.bye.tip": "At the bottom of the menu on the left: this tour again, and what is new in each version.",
    "onb.title": "Get started",
    "onb.1": "Press Follow someone and type a name, or right-click a person or a voice channel in Discord.",
    "onb.2": "Click its line to choose sounds, priority and filters.",
    "onb.3": "Test the sound, then wait for the first alert.",
    "empty.channels": "No channel followed.",
    "empty.squads": "No squad yet. Create one to know when your friends gather.",
    "act.habits": "Habits",
    "act.history": "History",
    "set.cat.notif": "Notifications",
    "set.cat.sound": "Sounds",
    "set.cat.calm": "Quiet & focus",
    "set.cat.smart": "Smart alerts",
    "set.cat.look": "Appearance",
    "set.cat.bar": "Title bar",
    "set.cat.data": "Data",
    "set.cat.about": "About",
    "bd.desc": "VoiceRadar has its own window: follow people and channels, see the activity and tune the settings.",
    "bd.open": "Open VoiceRadar",
    "bd.openSettings": "Open the settings",
    "quiet.range": "Hours",
    "quiet.weRange": "Weekend",
    "unit.d": "days",
    "btn.tipUpdate": "Followed channels and people · update available (v{version})",
    "upd.pill": "Update to v{version}",
    "upd.pillTip": "Download and install the new version now",
    "upd.auto": "Check for updates automatically",
    "upd.autoDesc": "At startup, then every 6 hours. Nothing is installed.",
    "stats.time": "Time in voice",
    "stats.avg": "Avg. session",
    "stats.byTime": "Duration",
    "stats.together": "Time with you",
    "watch.alert": "{name} is here: {where}",
    "watch.title": "You wanted a heads-up",
    "watch.row": "Notify once",
    "watch.rowDesc": "One alert on their next connection in the next 12 hours, whatever the rules.",
    "vip.label": "Priority",
    "vip.desc": "Always alert, even during quiet hours, focus mode or Do Not Disturb.",
    "vip.color": "Colour",
    "rule.filter": "Filter",
    "squads.name": "Name",
    "squads.part": "{n} in {where}",
    "squads.scope": "Count members",
    "squads.scope.channel": "In the same channel",
    "squads.scope.guild": "On the same server",
    "squads.scopeDesc": "On the same server: members in different voice channels of one server count together; the Join button goes to the fullest channel.",
    "rule.minShort": "Min. people",
    "absence.on": "Absence alert",
    "absence.desc": "Warns when a regular has stopped coming.",
    "absence.days": "Days without a connection",
    "absence.alert": "{name} has not been in voice for {days} days",
    "absence.title": "Absence",
    "focus.game": "Focus while I am playing",
    "focus.voice": "Focus while I am in a voice channel",
    "focus.desc": "Followed people with the Priority option still get through.",
    "focus.action": "Action",
    "hotkey.on": "Join shortcut",
    "hotkey.desc": "Joins the latest alert from anywhere in Discord.",
    "hotkey.key": "Keys",
    "hotkey.keyDesc": "Click, then press the new keys.",
    "hotkey.none": "No recent alert to join",
    "digest.label": "Activity summary",
    "digest.desc": "Joins, time in voice and peak.",
    "digest.off": "Off",
    "digest.daily": "Daily",
    "digest.weekly": "Weekly",
    "digest.hour": "Send after",
    "digest.title.daily": "Daily summary",
    "digest.title.weekly": "Weekly summary",
    "digest.joins": "{n} connections",
    "digest.time": "{t} in voice",
    "digest.top": "Most active: {name}",
    "digest.peak": "Peak: {when}",
    "digest.view": "View summary",
    "digest.preview": "Preview",
    "digest.range": "{from} to {to}",
    "digest.k.joins": "Connections",
    "digest.k.time": "In voice",
    "digest.k.people": "People",
    "digest.vsDay": "vs yesterday",
    "digest.vsWeek": "vs last week",
    "digest.new": "first summary",
    "digest.people": "Most active",
    "digest.channels": "Busiest channels",
    "digest.hours": "Connections by hour",
    "digest.days": "Connections by day",
    "digest.insight": "Busiest slot: {when}",
    "digest.quiet": "A quiet period: nothing to report.",
    "digest.open": "Open statistics",
    "digest.joinsN": "{n} joins",
    "data.csv": "Spreadsheet",
    "data.csvDesc": "To the clipboard, as CSV.",
    "data.csvStats": "Statistics",
    "data.csvHistory": "History",
    "data.csvCopied": "CSV copied to the clipboard",
    "sound.volume": "Volume",
    "test.discord": "Sound played through the Discord module",
    "test.builtin": "Built-in beep played",
    "test.fallback": "Discord module unusable → built-in beep played",
    "test.none": "No sound could be played",
    "snd.user_join": "Voice join",
    "snd.user_leave": "Voice leave",
    "snd.message1": "Message",
    "snd.discodo": "Discodo",
    "snd.call_ringing": "Call",
    "snd.user_moved": "Moved",
    "snd.reconnect": "Reconnect",

    "beh.skipOwn": "Ignore my current voice channel",
    "beh.skipOwnDesc": "No notification for the channel I am already connected to.",
    "beh.skipDnd": "Ignore while on “Do Not Disturb”",
    "beh.cooldown": "Repeat delay",
    "beh.cooldownDesc": "Same person, same channel, same event.",
    "beh.batch": "Grouping",
    "beh.batchDesc": "Events close together (0 = off).",
    "beh.toastSecs": "Discord toast duration",
    "beh.toastSecsDesc": "0 = stays until closed.",

    "remove": "Remove",
    "msg.open": "Message",
    "msg.tip": "Open the private conversation (nothing is sent)",
    "msg.fail": "Could not open the conversation",
    "msg.self": "This test alert is about you: real alerts open the conversation with the person",
    "add": "Add",
    "invalidId": "Invalid ID",
    "filter.off": "All users",
    "filter.allow": "Only some users",
    "filter.deny": "Everyone except some users",
    "filter.empty": "Empty list",
    "ph.filterUser": "Name or ID of a user to add",
    "list.search": "Search by name or ID",
    "search.none": "No match: type a name or part of an ID, or paste a full ID",
    "filter.none": "No result for \u201c{q}\u201d",
    "filter.clear": "Clear the search",
    "ph.channelId": "Voice channel name or ID",


    "history.desc": "Last events matching your rules (kept even if a notification was muted).",
    "history.empty": "No activity yet.",
    "history.yesterday": "Yesterday",
    "history.k.all": "All",
    "history.k.join": "Joins",
    "history.k.leave": "Leaves",
    "history.k.other": "Other",
    "list.showMore": "Show {n} more",

    "menu.joins": "Notify on joins",
    "menu.leaves": "Notify on leaves",
    "menu.joinCh": "Join {channel}",
    "menu.viewCh": "View {channel}",
    "menu.view": "View without joining",
    "menu.conn": "Notify on join",
    "menu.disc": "Notify on leave",
    "menu.once": "Notify once (12 h)",
    "menu.channelCard": "See its card",
    "menu.unfollow": "Stop following",
    "menu.stNone": "Not followed",
    "menu.stFollowing": "Followed",
    "menu.stOff": "Alerts off",
    "menu.roomOff": "Stop waiting for room",
    "about.nav.report": "Report a problem",
    "rep.short": "Opens a GitHub issue, already filled in.",
    "rep.desc": "Opens an issue on GitHub, already filled in. Nothing is sent until you press Create there. You need a free GitHub account, and issues are public.",
    "rep.kind": "What is it about?",
    "rep.k.alert": "Missing or wrong alert",
    "rep.k.sound": "Sound",
    "rep.k.look": "Window or display",
    "rep.k.action": "Join or message button",
    "rep.k.stats": "Statistics or habits",
    "rep.k.other": "Something else",
    "rep.k.idea": "An idea",
    "rep.what": "What happened?",
    "rep.whatPh": "What you did, then what went wrong",
    "rep.idea": "What would you like to see?",
    "rep.names": "In English or French. Leave out names and servers: this text is public.",
    "rep.exp": "What did you expect?",
    "rep.optional": "Optional",
    "rep.log": "Add technical details",
    "rep.logDesc": "Versions, settings and recent events. Never a name, an ID, a server, a message or a note.",
    "rep.preview": "See exactly what is attached",
    "rep.open": "Open the issue on GitHub",
    "rep.copy": "Copy the report",
    "rep.copied": "Report copied to the clipboard",
    "rep.opened": "Check the issue in your browser, then press Create",
    "rep.cut": "Your text was too long for the link: the full report is copied, paste it in the issue",
    "rep.empty": "Describe the problem in a few words first",
  },
  fr: {
    "quiet.mute": "Aucune notification",
    "quiet.silent": "Toast silencieux",
    "toast.pos.br": "En bas à droite",
    "toast.pos.bl": "En bas à gauche",
    "toast.pos.tr": "En haut à droite",
    "toast.pos.tl": "En haut à gauche",
    "mode.discord": "Dans Discord",
    "mode.windows": "Windows",
    "mode.both": "Les deux",
    "nav.search": "Rechercher",
    "pal.ph": "Chercher une personne, un salon, un réglage ou une action",
    "pal.pages": "Pages",
    "pal.people": "Personnes",
    "pal.channels": "Salons vocaux",
    "pal.squads": "Groupes",
    "pal.settings": "Réglages",
    "pal.actions": "Actions",
    "pal.join": "Rejoindre {name}",
    "pal.hint": "Flèches pour bouger, Entrée pour ouvrir, Échap pour fermer",
    "sheet.nobody": "Personne dans ce salon.",
    "sheet.about": "Bon à savoir",
    "hours.on": "Seulement à certaines heures",
    "hours.desc": "Hors de ces heures rien ne s'affiche, l'historique garde la trace.",
    "note.label": "Note privée",
    "note.ph": "Toi seul peux la lire, par exemple : joue support, libre le vendredi",
    "room.full": "Complet",
    "room.notify": "Me prévenir quand une place se libère",
    "room.on": "En attente d'une place",
    "room.title": "Une place s'est libérée",
    "room.alert": "Une place est libre dans {where} ({n}/{max})",
    "mine.title": "Ton temps en vocal",
    "mine.week": "{t} sur les 7 derniers jours",
    "mine.empty": "Compté à partir de cette version, dès ta prochaine connexion en vocal.",
    "rec.title": "Records",
    "rec.session": "Plus longue session",
    "rec.day": "Journée la plus active",
    "rec.streak": "Meilleure série en cours",
    "rec.dayN": "{n} connexions",
    "rec.streakN": "{n} jours d'affilée",
    "look.accent": "Couleur d'accent",
    "look.accentDesc": "La première suit ton thème Discord.",
    "look.auto": "Couleur du thème",
    "look.density": "Densité",
    "look.dense": "Compacte",
    "look.cosy": "Confortable",
    "look.motion": "Animations",
    "look.motionDesc": "Le balayage du radar et les transitions.",
    "tab.live": "Radar",
    "live.none": "Aucune des personnes que tu suis n'est en vocal pour le moment.",
    "live.here": "Tu es ici",
    "live.count": "{n} présents",
    "live.countOne": "1 présent",
    "live.others": "+{n} autres",
    "live.otherOne": "+1 autre",
    "live.followed": "Suivis",
    "stats.withYou": "Avec toi",
    "stats.meet": "Où vous vous retrouvez",
    "stats.meetTip": "Temps partagé dans ce salon, additionné par personne",
    "habits.off": "L'apprentissage est coupé : rien de nouveau n'est enregistré.",
    "habits.openSet": "Ouvrir le réglage",
    "live.rest": "Autres",
    "live.whoTip": "Voir qui est là",
    "toast.k.join": "Arrivée en vocal",
    "toast.k.leave": "Départ du vocal",
    "live.for": "depuis {t}",
    "live.next": "12 prochaines heures",
    "live.nextDesc": "Quand les personnes que tu suis arrivent en général, d'après leurs habitudes.",
    "live.nextNone": "Aucune arrivée à prévoir pour l'instant : les prévisions commencent après {n} connexions par personne.",
    "live.nextEmpty": "Aucune des personnes que tu suis n'arrive en général dans les 12 prochaines heures.",
    "live.leg2": "D'ici 2 h",
    "live.leg12": "D'ici 12 h",
    "live.you": "Toi",
    "live.blipNow": "{name} : {where}",
    "live.blipSoon": "{name} : vers {hour}, {pct} %",
    "live.start": "Suivre quelqu'un",
    "st.voice": "{n} en vocal",
    "st.game": "{n} en jeu",
    "st.soon": "{n} à venir bientôt",
    "st.snooze": "Alertes en pause jusqu'à {time}",
    "st.quiet": "Heures calmes : alertes retenues",
    "st.focus": "Mode concentration : alertes retenues",
    "st.dnd": "Ne pas déranger : alertes retenues",
    "pause.title": "Mettre en pause",
    "pause.30": "Pendant 30 minutes",
    "pause.60": "Pendant 1 heure",
    "pause.180": "Pendant 3 heures",
    "pause.morning": "Jusqu'à 8:00",
    "pause.resume": "Reprendre les alertes",
    "pause.note": "Les personnes prioritaires passent quand même",
    "pause.on": "Alertes en pause jusqu'à {time}",
    "pause.off": "Les alertes sont de retour",
    "pause.btnTip": "clic droit pour une pause d'une heure",
    "pause.btnTipOn": "alertes en pause jusqu'à {time}, clic droit pour reprendre",
    "missed.title": "Alertes manquées",
    "missed.seen": "Marquer comme vues",
    "missed.snooze": "en pause",
    "missed.quiet": "heures calmes",
    "missed.focus": "concentration",
    "missed.dnd": "Ne pas déranger",
    "missed.recapTitle": "Pendant la coupure",
    "missed.recap": "{n} alertes manquées : {names}",
    "missed.recapOne": "1 alerte manquée : {names}",
    "missed.view": "Voir",
    "recap.on": "Récapitulatif des alertes manquées",
    "recap.desc": "Une notification avec ce que tu as manqué, au retour des alertes.",
    "toast.pos": "Position des toasts",
    "btn.count": "Compteur en direct sur le bouton",
    "btn.countDesc": "Affiche combien de personnes suivies sont en vocal.",
    "btn.peek": "Aperçu au survol",
    "btn.peekDesc": "Qui est en vocal, avec Rejoindre, sans ouvrir la fenêtre.",
    "peek.next": "Prochain : {name}, vers {hour}",
    "peek.pause": "Pause d'1 h",
    "person.open": "Voir sa fiche",
    "person.follow": "Suivre",
    "person.withYou": "Avec toi",
    "person.often": "Souvent avec",
    "person.oftenTip": "{n} fois dans le même salon",
    "person.sessions": "Derniers événements",
    "person.when": "Quand cette personne se connecte",
    "person.last14": "14 derniers jours",
    "lang.label": "Langue",
    "upd.title": "Mise à jour du plugin",
    "upd.now": "Installer les mises à jour automatiquement",
    "upd.nowDesc": "Dès qu'une est trouvée et que cette fenêtre est fermée.",
    "upd.card": "La version {remote} est disponible",
    "upd.cardDesc": "Tu as la v{local}. Tes réglages et tout ce que tu suis sont gardés.",
    "upd.brings": "Ce qu'elle apporte",
    "upd.more": "et {n} de plus",
    "upd.ok": "VoiceRadar est à jour",
    "upd.mine": "VoiceRadar v{version}",
    "upd.checked": "v{version} · vérifié à {time}",
    "upd.never": "Mises à jour pas encore vérifiées",
    "upd.checkNow": "Vérifier",
    "upd.retry": "Réessayer",
    "upd.autoOn": "Installation automatique",
    "upd.autoOff": "Installation automatique : non",
    "upd.autoWait": "Elle s'installe toute seule quand tu fermes cette fenêtre.",
    "upd.badge": "MAJ",
    "upd.quiet": "VoiceRadar est passé en v{version}. Vois les Nouveautés dans sa fenêtre.",
    "upd.status": "Version installée : v{version}",
    "upd.available": "Mise à jour disponible : v{remote} (installée v{local})",
    "upd.latest": "À jour (v{version})",
    "upd.check": "Vérifier les mises à jour",
    "upd.install": "Mettre à jour",
    "upd.busy": "Patiente…",
    "upd.done": "VoiceRadar mis à jour en v{version}",
    "upd.checkFail": "Impossible de vérifier les mises à jour : {error}",
    "upd.fail": "Échec de la mise à jour : {error}",
    "lang.auto": "Auto (Discord)",
    "toast.join": "Rejoindre",
    "toast.close": "Fermer",
    "toast.joinMuted": "Rejoindre muet",
    "view.open": "Voir",
    "view.tip": "Afficher le salon sans le rejoindre",
    "who.with": "Avec {names}",
    "who.more": "et {n} autres",
    "who.moreOne": "et 1 autre",
    "who.alone": "Personne d'autre pour l'instant",
    "who.gone": "N'y est plus",
    "who.still": "Encore là : {names}",
    "squads.new": "Nouveau groupe",
    "squads.defaultName": "Groupe {n}",
    "squads.namePh": "Nom du groupe",
    "squads.members": "Membres ({n})",
    "squads.noMembers": "Aucun membre. Cherche un pseudo ou colle un ID ci-dessous.",
    "squads.addPh": "Ajouter un membre (pseudo ou ID)",
    "squads.fromFollowed": "Ajouter mes personnes suivies",
    "squads.threshold": "Alerter à partir de",
    "squads.thresholdUnit": "personnes dans le même salon vocal",
    "squads.liveNone": "Personne en vocal",
    "squads.liveAt": "{n}/{total} dans {where}",
    "squads.enabled": "Actif",
    "squads.delete": "Supprimer",
    "squads.confirm": "Re-clique pour confirmer",
    "squads.color": "Couleur",
    "squads.alert": "{names} dans {where} ({n}/{total})",
    "menu.squad": "Groupes",
    "menu.newSquad": "Nouveau groupe avec cette personne",
    "menu.addAll": "Ajouter les {n} présents à un groupe",
    "menu.allIn": "déjà tous",
    "menu.toAdd": "{n} à ajouter",
    "menu.addedTo": "{n} ajouté(s) à {name}",
    "menu.newSquadHere": "Nouveau groupe avec ces personnes",
    "habits.desc": "Quand viennent les personnes suivies. Rien ne quitte ton PC.",
    "habits.learn": "Apprendre les habitudes",
    "habits.unusual": "Signaler les horaires inhabituels",
    "habits.unusualDesc": "Un badge « Inhabituel » quand quelqu'un vient à une heure rare.",
    "habits.seen": "Vu {ago}",
    "habits.neverSeen": "Pas encore vu",
    "habits.next": "Probable : {when} vers {hour} · {pct} %",
    "habits.whenToday": "aujourd'hui",
    "habits.together": "Meilleurs moments pour trouver du monde",
    "habits.togetherItem": "{day} {hour} h · environ {n} personnes",
    "ago.now": "à l'instant",
    "ago.min": "il y a {n} min",
    "ago.h": "il y a {n} h",
    "ago.d": "il y a {n} j",
    "habits.learning": "Apprentissage en cours · {n}/{need} connexions vues",
    "habits.summary": "Plutôt de {from} h à {to} h, surtout {days}",
    "habits.observed": "{n} connexions sur {d} jours",
    "habits.former": "Plus suivies",
    "habits.formerDesc": "Leurs habitudes sont gardées si tu les suis de nouveau, et exclues de tous les graphiques et prévisions.",
    "habits.formerClear": "Tout vider",
    "habits.cell": "{day} {hour} h · {pct} %",
    "habits.expected": "Attendu maintenant",
    "habits.inVoice": "En vocal",
    "habits.today": "Aujourd'hui",
    "badge.unusual": "Inhabituel",
    "badge.unusualTip": "Cette personne se connecte rarement à cette heure",

    "rule.minUsersDesc": "0 = toujours. Compte la personne qui vient d'arriver.",
    "rule.only": "Seulement dans ce salon vocal (nom ou ID, facultatif)",
    "rule.sound": "Son",
    "rule.soundDefault": "Son par défaut",
    "sec.quiet": "Heures calmes",
    "quiet.desc": "Les événements restent dans l'historique, mais rien ne s'affiche.",
    "quiet.weekend": "Horaires différents le week-end",
    "quiet.action": "Action",
    "stats.desc": "Comptées sur chaque événement suivi depuis le {date}.",
    "stats.people": "Personnes les plus actives",
    "stats.channels": "Salons les plus fréquentés",
    "stats.empty": "Rien pour l'instant : les stats se remplissent au fil des événements suivis.",
    "stats.joins": "Connexions",
    "stats.peopleN": "Personnes",
    "stats.count": "{join} connexions · {leave} déconnexions",
    "stats.d.fav": "Salon préféré",
    "stats.d.ofTheirs": "Son temps vocal avec toi",
    "stats.d.meet": "Salon commun",
    "stats.d.sessions": "Sessions ensemble",
    "stats.d.sessionsVal": "{n} · {t} en moyenne",
    "sync.on": "Synchroniser mes PC",
    "sync.desc": "Par un dossier que OneDrive recopie.",
    "sync.dir": "Dossier partagé",
    "sync.choose": "Choisir…",
    "sync.follows": "Ce que je suis",
    "sync.followsDesc": "Personnes, salons, groupes et notes.",
    "sync.prefs": "Mes réglages",
    "sync.prefsDesc": "Sauf volume, pause et mises à jour.",
    "sync.stats": "Mon activité",
    "sync.statsDesc": "Statistiques, habitudes et historique.",
    "sync.state": "État",
    "sync.now": "Synchroniser",
    "sync.with": "Synchronisé à {time} avec {names}",
    "sync.alone": "Prêt à {time}. Active-la aussi sur ton autre PC.",
    "sync.noDir": "Pas de OneDrive sur ce PC : choisis un dossier.",
    "sync.missing": "Dossier introuvable. Choisis-le de nouveau.",
    "sync.fail": "Ce dossier est inutilisable pour l'instant.",
    "erase.descSync": "Effacer est définitif et vaut pour tous tes PC synchronisés. Tout ce que tu suis est gardé.",
    "erase.desc": "Effacer est définitif. Tout ce que tu suis est gardé.",
    "erase.stats": "Effacer les statistiques",
    "erase.habits": "Effacer les habitudes",
    "erase.history": "Effacer l'historique",
    "erase.statsDesc": "La période Tout repart de zéro. Le relevé quotidien est gardé.",
    "erase.habitsDesc": "Les prévisions repartent de zéro, pour tout le monde.",
    "erase.historyDesc": "Tous les évènements de la liste.",
    "erase.go": "Effacer",
    "data.follows": "Ce que tu suis",
    "data.desc": "Vers un autre PC, ou restaurer.",
    "data.export": "Exporter (copier)",
    "data.import": "Importer…",
    "data.exported": "Salons et personnes suivis copiés dans le presse-papiers",
    "data.importTitle": "Colle le texte exporté",
    "data.importGo": "Importer et fusionner",
    "data.imported": "{c} salons et {u} personnes importés",
    "data.invalid": "Ce n'est pas un export VoiceRadar valide",
    "btn.tip": "Salons et personnes suivis",
    "btn.title": "Bouton radar",
    "btn.desc": "Ouvre VoiceRadar depuis la barre de titre de Discord.",
    "msg.join.one": "{names} a rejoint {where}",
    "msg.join.many": "{names} ont rejoint {where}",
    "msg.leave.one": "{names} a quitté {where}",
    "msg.leave.many": "{names} ont quitté {where}",
    "names.and": "et",
    "names.andOthers": "{list} et {n} autres",
    "dm": "Message privé",
    "unknownChannel": "Salon inconnu (serveur non chargé ?)",
    "unit.s": "s",

    "notif.test": "Notification de test",
    "notif.testDesc": "Montre une alerte avec ces réglages.",
    "notif.type": "Type",
    "notif.typeDesc": "Discord : bouton Rejoindre.",
    "sound.enable": "Jouer un son",
    "sound.source": "Source du son",
    "sound.sourceDesc": "Muet ? Prends le bip intégré.",
    "source.discord": "Son Discord",
    "source.builtin": "Bip intégré",
    "sound.join": "Son d'arrivée",
    "sound.leave": "Son de départ",
    "sound.test": "Tester",
    "sound.stop": "Stop",
    "tab.activity": "Activité",
    "act.p7": "7 jours",
    "act.p30": "30 jours",
    "act.pall": "Tout",
    "act.period": "Période",
    "act.metric": "Classement par",
    "act.vs": "Comparé aux {n} jours d'avant",
    "act.chart": "Jour par jour",
    "act.chartAll": "Au fil du temps",
    "act.quiet": "Personne n'est venu sur cette période.",
    "act.soon": "Rien de compté pour l'instant : ça se remplit au fil des passages en vocal.",
    "act.quietYou": "Aucun temps partagé en vocal sur cette période.",
    "act.from": "Les salons et le temps avec toi sont comptés depuis le {date}.",
    "act.always": "Ci-dessous : depuis le début, quelle que soit la période.",
    "act.formerN": "{n} personnes",
    "tab.settings": "Réglages",
    "about.nav.credits": "Crédits et licence",
    "cl.title": "Nouveautés",
    "tab.news": "Nouveautés",
    "cl.lead": "Ce qui a été ajouté à VoiceRadar, du plus récent au plus ancien. Les corrections n'y sont pas.",
    "cl.unread": "Nouveautés depuis ta dernière visite : {n}",
    "cl.new": "Nouveau",
    "cl.upTo": "à v{v}",
    "cl.versions": "Versions",
    "cl.find": "Chercher une nouveauté",
    "cl.t.all": "Tout",
    "cl.t.radar": "Radar",
    "cl.t.alerts": "Alertes",
    "cl.t.activity": "Activité",
    "cl.t.squads": "Groupes",
    "cl.t.window": "Fenêtre",
    "cl.open": "Ouvrir {page}",
    "stats.rhythm": "Quand ils viennent",
    "rh.desc": "Combien de fois les personnes que tu suis sont arrivées en vocal, depuis le début. Clique sur une case, un jour ou une heure pour voir qui.",
    "rh.empty": "Personne n'est encore venu. La carte se remplit à chaque connexion.",
    "rh.total": "Total",
    "rh.now": "Maintenant",
    "rh.best": "le moment le plus actif",
    "rh.at": "{day}, {time}",
    "rh.day": "{day}, toute la journée",
    "rh.week": "Tous les jours, {time}",
    "rh.one": "1 connexion",
    "rh.n": "{n} connexions",
    "rh.often": "{n}× · vers {hour}h",
    "tr.avg": "moyenne {v}",
    "tr.running": "en cours",
    "tr.new": "nouveau",
    "tr.tip": "{j} connexions, {time}",
    "tr.none": "Rien à signaler pour l'instant.",
    "tr.since": "Conservé depuis le {date} ({n} jours avec activité), jusqu'à un an.",
    "tr.collecting": "Collecte à partir d'aujourd'hui.",
    "tr.empty": "L'historique long terme se remplit au fil des connexions. Reviens dans quelques jours.",
    "habits.late": "Plus tard que d'habitude",
    "habits.lateDesc": "D'habitude là vers {hour}, pas encore vu",
    "habits.why": "{day} {hour} : présent {n} semaines sur {weeks}",
    "habits.moreActive": "Plus active",
    "habits.lessActive": "Moins active",
    "habits.shiftUp": "Plus active ces derniers temps : {cur} connexions en 14 jours, {prev} les 14 jours d'avant",
    "habits.shiftDown": "Moins active ces derniers temps : {cur} connexions en 14 jours, {prev} les 14 jours d'avant",
    "squads.share": "Copier le code de partage",
    "squads.shared": "Code de partage copié : envoie-le à un ami",
    "squads.importShort": "Importer",
    "squads.importPh": "Colle un code de partage de groupe",
    "squads.importGo": "Importer",
    "squads.importOk": "Groupe « {name} » importé",
    "squads.importBad": "Ce code de partage n'est pas valide",
    "list.searchShort": "Rechercher",
    "list.showAll": "Tout afficher ({n})",
    "list.showLess": "Réduire",
    "cl.installed": "Installée",
    "cl.updated": "VoiceRadar est passé en v{version}. Voici ce qui a changé.",
    "sup.desc": "S'il t'évite de rater un appel, un don finance le temps passé sur les mises à jour et les nouveautés. Chaque geste aide et n'est jamais attendu.",
    "sup.patreon": "Soutenir sur Patreon",
    "sup.paypal": "Donner avec PayPal",
    "sup.bar": "Gratuit et fait par une seule personne.",
    "sup.barBtn": "Soutenir",
    "cred.title": "Crédits",
    "cred.author": "Créé et maintenu par molotovah.",
    "cred.bd": "Conçu pour BetterDiscord, merci à ses développeurs et à la communauté des plugins.",
    "cred.source": "Code source et guide",
    "lic.title": "Licence",
    "lic.desc": "Logiciel libre sous licence GNU GPL v3. Tu peux l'utiliser, le modifier et le partager ; une version que tu partages doit rester sous la même licence, avec son code source.",
    "lic.full": "Lire la licence complète",
    "flt.all": "Tout",
    "flt.users": "Personnes",
    "flt.channels": "Salons",
    "flt.squads": "Groupes",
    "live.title": "En vocal maintenant",
    "live.around": "Autour de toi",
    "live.expected": "Attendus d'ici 12 heures",
    "live.offline": "Pas en vocal",
    "live.chance": "probable à {pct} %",
    "row.bellOn": "Alerte à l'arrivée : active",
    "row.bellOff": "Alerte à l'arrivée : inactive",
    "row.leaves": "départs aussi",
    "row.leavesOnly": "départs seulement",
    "sheet.alerts": "Alertes",
    "squads.looks": "Nom et couleur",
    "squads.when": "Quand le groupe est là d'habitude",
    "squads.whenDesc": "Probabilité que {n} membres ou plus soient en vocal vers la même heure, d'après les habitudes de {known} sur {total}.",
    "squads.whenNone": "Pas encore de moment régulier. Il s'affiche quand {n} membres viennent assez souvent vers la même heure.",
    "near.row": "Prévenir quand il manque 1 personne",
    "near.desc": "Une alerte à {n} sur {need}, avec qui est en ligne pour lui écrire.",
    "near.title": "{name} : il manque 1 personne",
    "near.msg": "{squad}, il manque 1 personne : {names} dans {where}.",
    "near.online": "En ligne : {names}",
    "near.nobody": "Aucun autre membre en ligne",
    "near.ask": "Écrire à {name}",
    "sheet.more": "Plus d'options",
    "sheet.moreSet": "{n} en place",
    "pal.new": "Pas encore suivis",
    "pal.id": "Suivre cet ID",
    "game.on": "joue à {game}",
    "game.now": "Joue à {game}",
    "game.row": "Prévenir au lancement d'un jeu",
    "game.rowDesc": "Une alerte au lancement d'un jeu, même hors vocal.",
    "game.rowFar": "Pas dans tes amis : seulement si Discord te montre son activité.",
    "game.squad": "Prévenir quand ils jouent ensemble",
    "game.squadDesc": "Une alerte quand {n} membres sont sur le même jeu, même hors vocal.",
    "game.which": "Seulement ces jeux",
    "game.any": "Aucun choisi : tous les jeux.",
    "game.ph": "Nom d'un jeu",
    "game.playedNow": "En cours en ce moment",
    "game.typed": "Ajouter tel quel",
    "live.playing": "En jeu",
    "squads.playing": "{n}/{total} sur {game}",
    "toast.k.game": "Jeu lancé",
    "toast.k.stream": "En direct",
    "msg.stream.one": "{names} est en direct dans {where}",
    "stream.on": "En direct",
    "stream.tip": "Partage son écran",
    "stream.row": "Prévenir au début d'un direct",
    "stream.desc": "Une alerte au partage d'écran en vocal.",
    "av.deaf": "casque coupé",
    "av.mute": "micro coupé",
    "av.afk": "dans le salon AFK",
    "av.alone": "personne d'autre",
    "av.aloneFor": "personne d'autre depuis {t}",
    "msg.game.one": "{names} a lancé {game}",
    "msg.game.many": "{names} sont sur {game}",
    "tour.name": "Visite guidée",
    "tour.desc": "L'essentiel en une minute, sur les vrais écrans.",
    "tour.step": "Étape {n} sur {total}",
    "tour.next": "Suivant",
    "tour.back": "Retour",
    "tour.skip": "Passer",
    "tour.end": "Terminer",
    "tour.hello": "Bienvenue dans VoiceRadar",
    "tour.hello.text": "Il te prévient quand tes amis sont en vocal, même quand tu n'y es pas. Cette visite montre l'essentiel en une minute.",
    "tour.hello.tip": "Les flèches du clavier changent d'étape, Échap quitte la visite.",
    "tour.follow": "Choisis qui suivre",
    "tour.follow.text": "Clique sur ce bouton, puis tape le nom d'une personne ou d'un salon vocal. Seul ce que tu suis te prévient.",
    "tour.follow.tip": "Encore plus vite : clic droit sur une personne ou un salon vocal dans Discord, puis VoiceRadar.",
    "tour.now": "Vois qui est en vocal",
    "tour.now.text": "Les personnes en vocal sont en premier, puis celles en jeu, puis celles attendues bientôt. Rejoindre t'emmène dans leur salon, l'œil le montre sans te connecter.",
    "tour.now.tip": "La cloche au bout d'une ligne active ou coupe l'alerte d'arrivée.",
    "tour.radar": "Lis le radar",
    "tour.radar.text": "Plus c'est près du centre, plus c'est tôt : en vocal maintenant, puis d'ici 2 heures, puis d'ici 12 heures.",
    "tour.radar.tip": "Les prévisions viennent des habitudes : elles apparaissent après quelques connexions.",
    "tour.panel": "Clique sur une ligne pour ses options",
    "tour.panel.text": "Tout sur une personne, un salon ou un groupe est dans ce panneau : les alertes d'abord, puis les chiffres et les habitudes.",
    "tour.panel.tip": "Il peut aussi te prévenir quand un jeu ou un direct commence : deux options, coupées au départ.",
    "tour.search": "Trouve tout",
    "tour.search.text": "Une seule recherche pour les personnes, les salons, les groupes, les réglages et les actions. C'est aussi là que tu suis quelqu'un de nouveau.",
    "tour.search.tip": "Raccourci dans cette fenêtre : Ctrl+K ou /.",
    "tour.activity": "Regarde en arrière",
    "tour.activity.text": "Qui est venu, combien de fois et combien de temps, sur 7 jours, 30 jours ou tout. L'historique est sur la même page.",
    "tour.activity.tip": "Plus bas, une carte de la semaine montre quand ils viennent : clique sur une case pour voir qui.",
    "tour.settings": "Choisis comment être prévenu",
    "tour.settings.text": "Dans Discord, par Windows, ou les deux. Le bouton Tester de ce bloc montre à quoi ressemble une alerte.",
    "tour.settings.tip": "Discord sur plusieurs PC ? Plus bas, dans Données, la synchronisation les garde identiques par OneDrive.",
    "tour.pause": "Fais une pause",
    "tour.pause.text": "Ce bouton retient toutes les alertes pendant un moment. Ce que tu as manqué t'attend sur la page Radar.",
    "tour.pause.tip": "Les heures calmes et la concentration le font toutes seules : Réglages, Calme et concentration.",
    "tour.bye": "C'est prêt",
    "tour.bye.text": "Clique sur l'icône radar en haut de Discord pour revenir ici. Pointe-la pour voir qui est en vocal sans ouvrir la fenêtre.",
    "tour.bye.tip": "En bas du menu de gauche : cette visite, et les nouveautés de chaque version.",
    "onb.title": "Pour commencer",
    "onb.1": "Clique sur Suivre quelqu'un et tape un nom, ou fais un clic droit sur une personne ou un salon vocal dans Discord.",
    "onb.2": "Clique sur sa ligne pour choisir les sons, la priorité et les filtres.",
    "onb.3": "Teste le son, puis attends la première alerte.",
    "empty.channels": "Aucun salon suivi.",
    "empty.squads": "Aucun groupe. Crées-en un pour savoir quand tes amis se retrouvent.",
    "act.habits": "Habitudes",
    "act.history": "Historique",
    "set.cat.notif": "Notifications",
    "set.cat.sound": "Sons",
    "set.cat.calm": "Calme et concentration",
    "set.cat.smart": "Alertes intelligentes",
    "set.cat.look": "Apparence",
    "set.cat.bar": "Barre de titre",
    "set.cat.data": "Données",
    "set.cat.about": "À propos",
    "bd.desc": "VoiceRadar a sa propre fenêtre : suivi des personnes et des salons, activité et réglages.",
    "bd.open": "Ouvrir VoiceRadar",
    "bd.openSettings": "Ouvrir les réglages",
    "quiet.range": "Horaires",
    "quiet.weRange": "Week-end",
    "unit.d": "jours",
    "btn.tipUpdate": "Salons et personnes suivis · mise à jour disponible (v{version})",
    "upd.pill": "Mettre à jour vers v{version}",
    "upd.pillTip": "Télécharger et installer la nouvelle version maintenant",
    "upd.auto": "Vérifier les mises à jour automatiquement",
    "upd.autoDesc": "Au démarrage, puis toutes les 6 h. Rien n'est installé.",
    "stats.time": "Temps en vocal",
    "stats.avg": "Session moyenne",
    "stats.byTime": "Durée",
    "stats.together": "Temps avec toi",
    "watch.alert": "{name} est là : {where}",
    "watch.title": "Tu voulais être prévenu",
    "watch.row": "Prévenir une fois",
    "watch.rowDesc": "Une alerte à sa prochaine connexion dans les 12 heures, quelles que soient les règles.",
    "vip.label": "Prioritaire",
    "vip.desc": "Alerte toujours, même pendant les heures calmes, le mode concentration ou Ne pas déranger.",
    "vip.color": "Couleur",
    "rule.filter": "Filtre",
    "squads.name": "Nom",
    "squads.part": "{n} dans {where}",
    "squads.scope": "Compter les membres",
    "squads.scope.channel": "Dans le même salon",
    "squads.scope.guild": "Sur le même serveur",
    "squads.scopeDesc": "Sur le même serveur : les membres répartis dans plusieurs salons vocaux d'un même serveur comptent ensemble ; le bouton Rejoindre va vers le salon le plus peuplé.",
    "rule.minShort": "Min. de personnes",
    "absence.on": "Alerte d'absence",
    "absence.desc": "Prévient quand une personne régulière ne vient plus.",
    "absence.days": "Jours sans connexion",
    "absence.alert": "{name} n'est pas venu en vocal depuis {days} jours",
    "absence.title": "Absence",
    "focus.game": "Concentration quand je joue",
    "focus.voice": "Concentration quand je suis en vocal",
    "focus.desc": "Les personnes suivies avec l'option Prioritaire passent quand même.",
    "focus.action": "Action",
    "hotkey.on": "Raccourci pour rejoindre",
    "hotkey.desc": "Rejoint la dernière alerte depuis n'importe où dans Discord.",
    "hotkey.key": "Touches",
    "hotkey.keyDesc": "Clique, puis tape les touches.",
    "hotkey.none": "Aucune alerte récente à rejoindre",
    "digest.label": "Résumé d'activité",
    "digest.desc": "Connexions, temps et pic.",
    "digest.off": "Désactivé",
    "digest.daily": "Quotidien",
    "digest.weekly": "Hebdo",
    "digest.hour": "Envoyer après",
    "digest.title.daily": "Résumé du jour",
    "digest.title.weekly": "Résumé de la semaine",
    "digest.joins": "{n} connexions",
    "digest.time": "{t} en vocal",
    "digest.top": "Plus actif : {name}",
    "digest.peak": "Pic : {when}",
    "digest.view": "Voir le résumé",
    "digest.preview": "Aperçu",
    "digest.range": "Du {from} au {to}",
    "digest.k.joins": "Connexions",
    "digest.k.time": "En vocal",
    "digest.k.people": "Personnes",
    "digest.vsDay": "vs hier",
    "digest.vsWeek": "vs semaine dernière",
    "digest.new": "premier résumé",
    "digest.people": "Les plus actifs",
    "digest.channels": "Salons les plus fréquentés",
    "digest.hours": "Connexions par heure",
    "digest.days": "Connexions par jour",
    "digest.insight": "Créneau le plus actif : {when}",
    "digest.quiet": "Période calme : rien à signaler.",
    "digest.open": "Ouvrir les statistiques",
    "digest.joinsN": "{n} connexions",
    "data.csv": "Tableur",
    "data.csvDesc": "Dans le presse-papiers, en CSV.",
    "data.csvStats": "Statistiques",
    "data.csvHistory": "Historique",
    "data.csvCopied": "CSV copié dans le presse-papiers",
    "sound.volume": "Volume",
    "test.discord": "Son joué via le module Discord",
    "test.builtin": "Bip intégré joué",
    "test.fallback": "Module Discord inutilisable → bip intégré joué",
    "test.none": "Aucun son n'a pu être joué",
    "snd.user_join": "Arrivée vocale",
    "snd.user_leave": "Départ vocal",
    "snd.message1": "Message",
    "snd.discodo": "Discodo",
    "snd.call_ringing": "Appel",
    "snd.user_moved": "Déplacement",
    "snd.reconnect": "Reconnexion",

    "beh.skipOwn": "Ignorer mon salon vocal actuel",
    "beh.skipOwnDesc": "Pas de notification pour le salon où je suis déjà connecté.",
    "beh.skipDnd": "Ignorer en mode « Ne pas déranger »",
    "beh.cooldown": "Délai anti-répétition",
    "beh.cooldownDesc": "Même personne, même salon, même évènement.",
    "beh.batch": "Regroupement",
    "beh.batchDesc": "Évènements rapprochés (0 = désactivé).",
    "beh.toastSecs": "Durée du toast Discord",
    "beh.toastSecsDesc": "0 = reste affiché jusqu'à la fermeture.",

    "remove": "Retirer",
    "msg.open": "Message",
    "msg.tip": "Ouvrir la conversation privée (rien n'est envoyé)",
    "msg.fail": "Impossible d'ouvrir la conversation",
    "msg.self": "Cette alerte de test te concerne : les vraies alertes ouvrent la conversation avec la personne",
    "add": "Ajouter",
    "invalidId": "ID invalide",
    "filter.off": "Tous les utilisateurs",
    "filter.allow": "Seulement certains",
    "filter.deny": "Tous sauf certains",
    "filter.empty": "Liste vide",
    "ph.filterUser": "Pseudo ou ID d'un utilisateur à ajouter",
    "list.search": "Rechercher par nom ou ID",
    "search.none": "Aucun résultat : tape un pseudo ou un bout d'ID, ou colle un ID complet",
    "filter.none": "Aucun résultat pour \u00ab {q} \u00bb",
    "filter.clear": "Effacer la recherche",
    "ph.channelId": "Nom ou ID du salon vocal",


    "history.desc": "Derniers évènements correspondant à tes règles (conservés même si la notification était coupée).",
    "history.empty": "Aucune activité pour l'instant.",
    "history.yesterday": "Hier",
    "history.k.all": "Tout",
    "history.k.join": "Connexions",
    "history.k.leave": "Déconnexions",
    "history.k.other": "Autres",
    "list.showMore": "Afficher {n} de plus",

    "menu.joins": "Prévenir aux arrivées",
    "menu.leaves": "Prévenir aux départs",
    "menu.joinCh": "Rejoindre {channel}",
    "menu.viewCh": "Voir {channel}",
    "menu.view": "Voir sans rejoindre",
    "menu.conn": "Prévenir à l'arrivée",
    "menu.disc": "Prévenir au départ",
    "menu.once": "Prévenir une fois (12 h)",
    "menu.channelCard": "Voir sa fiche",
    "menu.unfollow": "Arrêter de suivre",
    "menu.stNone": "Non suivi",
    "menu.stFollowing": "Suivi",
    "menu.stOff": "Alertes coupées",
    "menu.roomOff": "Ne plus attendre une place",
    "about.nav.report": "Signaler un problème",
    "rep.short": "Ouvre un ticket GitHub déjà rempli.",
    "rep.desc": "Ouvre un ticket sur GitHub, déjà rempli. Rien n'est envoyé tant que tu n'as pas cliqué sur Create là-bas. Il faut un compte GitHub gratuit, et les tickets sont publics.",
    "rep.kind": "De quoi s'agit-il ?",
    "rep.k.alert": "Alerte absente ou fausse",
    "rep.k.sound": "Son",
    "rep.k.look": "Fenêtre ou affichage",
    "rep.k.action": "Bouton Rejoindre ou message",
    "rep.k.stats": "Statistiques ou habitudes",
    "rep.k.other": "Autre chose",
    "rep.k.idea": "Une idée",
    "rep.what": "Que s'est-il passé ?",
    "rep.whatPh": "Ce que tu as fait, puis ce qui n'a pas marché",
    "rep.idea": "Qu'aimerais-tu voir ?",
    "rep.names": "En français ou en anglais. Ne cite ni personne ni serveur : ce texte est public.",
    "rep.exp": "À quoi t'attendais-tu ?",
    "rep.optional": "Facultatif",
    "rep.log": "Joindre les détails techniques",
    "rep.logDesc": "Versions, réglages et événements récents. Jamais de nom, d'ID, de serveur, de message ni de note.",
    "rep.preview": "Voir exactement ce qui est joint",
    "rep.open": "Ouvrir le ticket sur GitHub",
    "rep.copy": "Copier le rapport",
    "rep.copied": "Rapport copié dans le presse-papiers",
    "rep.opened": "Vérifie le ticket dans ton navigateur, puis clique sur Create",
    "rep.cut": "Texte trop long pour le lien : le rapport complet est copié, colle-le dans le ticket",
    "rep.empty": "Décris d'abord le problème en quelques mots",
  },
};

// The plugin file itself, read from the official repository to look for an update. It is installed on a click, or by itself when the option is on
const PLUGIN_ID = "VoiceRadar";
const PLUGIN_URL = "https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/VoiceRadar/VoiceRadar.plugin.js";
const newer = (a, b) => { // is version a newer than b?
  const pa = String(a).split(".").map(Number), pb = String(b).split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0);
  return false;
};
const SOUND_IDS = ["user_join", "user_leave", "message1", "discodo", "call_ringing", "user_moved", "reconnect"];
const MODE_IDS = ["discord", "windows", "both"];
const FILTER_IDS = ["off", "allow", "deny"];
const HISTORY_MAX = 300;
const MISSED_MAX = 30;
const TOASTS_MAX = 4;
const TOAST_POS = ["br", "bl", "tr", "tl"];
const SQUAD_COLORS = ["#5865f2", "#eb459e", "#f0b232", "#23a55a", "#00a8fc", "#f23f43"];
const HABIT_MIN_JOINS = 5; // below this the model stays quiet instead of guessing
const QUIET_ACTIONS = ["mute", "silent"];

const toMinutes = (hhmm) => {
  const [hh, mm] = String(hhmm).split(":").map(Number);
  return (hh || 0) * 60 + (mm || 0);
};

/** "Ctrl+Shift+J"-style description of a keyboard event; empty until a modifier and a real key are pressed. */
const comboOf = (e) => {
  if (["Control", "Shift", "Alt", "Meta"].includes(e.key)) return "";
  const mods = [e.ctrlKey && "Ctrl", e.altKey && "Alt", e.shiftKey && "Shift", e.metaKey && "Meta"].filter(Boolean);
  if (!mods.length) return "";
  return [...mods, e.key.length === 1 ? e.key.toUpperCase() : e.key].join("+");
};

const DEFAULTS = {
  channels: {}, // channelId -> { join, leave, filterMode, filterUsers[] }
  users: {}, // userId -> { join, leave, game: tell when they play, games: only these names }
  language: "auto", // "auto" | "en" | "fr"
  mode: "both",
  sound: true,
  soundSource: "discord", // "discord" | "builtin"
  soundJoin: "user_join",
  soundLeave: "user_leave",
  volume: 0.6,
  skipOwnChannel: true,
  skipDnd: true,
  cooldown: 30, // seconds, per person / channel / event type
  batchSecs: 2, // grouping window for events close together (0 = off)
  toastSecs: 8, // in-app toast duration (0 = sticky)
  showButton: true, // quick access button in the title bar
  squads: {}, // id -> { name, color, members[], minPresent, sound, enabled }
  habitLearn: true, // learn when followed people usually join voice
  habitUnusual: true, // badge a join that happens at a rare time
  quietOn: false, // quiet hours: events are recorded but nothing pops up
  quietStart: "23:00",
  quietEnd: "08:00",
  quietWeekend: false, // use the weekend hours below on Saturday and Sunday
  quietWeStart: "00:00",
  quietWeEnd: "10:00",
  quietAction: "mute", // "mute" | "silent" (toast without sound)
  watchOnce: {}, // userId -> expiry timestamp: one alert on their next connection
  absenceOn: false, // warn when a followed regular has not joined voice for a while
  absenceDays: 7,
  focusGame: false, // focus mode: no alerts while I am playing a game
  focusVoice: false, // focus mode: no alerts while I am in a voice channel
  focusAction: "silent", // "mute" | "silent"
  lastVersion: "", // version seen at the previous start: the release notes open when it changes
  newsSeen: "", // newest version whose news were read: the ones after it are marked in the navigation
  updateCheck: true, // look for a newer published version at startup and every 6 hours, to show a dot on the radar button
  autoUpdate: false, // install it too, while the window is closed
  quietUpdate: "", // version installed that way: it is announced without opening the window
  hotkeyOn: true, // join the latest alert with a keyboard shortcut
  hotkey: "Ctrl+Shift+J",
  digest: "off", // "off" | "daily" | "weekly"
  digestHour: 20,
  snoozeUntil: 0, // timestamp: alerts are paused until then
  recap: true, // one notification listing what was held back, once alerts are back
  toastPos: "br", // corner of the toasts: "br" | "bl" | "tr" | "tl"
  notes: {}, // userId -> private note
  accent: "", // "" follows the Discord theme, else a hex colour
  density: "cosy", // "cosy" | "dense"
  motion: true, // radar sweep and transitions
  showCount: true, // number of followed people in voice on the title bar button
  tourSeen: false, // the guided tour opens by itself once, when nothing is followed yet
  btnPeek: true, // pointing at the title bar button shows who is in voice
  syncOn: false, // keep several PCs alike through a shared folder
  syncDir: "", // "" is the OneDrive folder of this PC
  syncFollows: true, // people, channels, squads and notes
  syncPrefs: true, // settings, except those of SYNC_LOCAL
  syncStats: true, // statistics, habits and history
};

// ── sync between PCs: what is shared, and how text from a shared file is checked before it is used ──
const SYNC_FORMAT = 1, SYNC_DAYS = 30, SYNC_MAX = 4000;
const SYNC_NEAR = 90000; // the same event seen by two PCs: their clocks can differ a little
const SYNC_MAPS = ["users", "channels", "squads", "notes", "watchOnce"];
// what stays on each PC: its speakers, its pause, its updates and what was read in its window
const SYNC_LOCAL = ["volume", "snoozeUntil", "lastVersion", "newsSeen", "updateCheck", "autoUpdate", "quietUpdate", "tourSeen", "syncOn", "syncDir", "syncFollows", "syncPrefs", "syncStats"];
const SYNC_PREFS = Object.keys(DEFAULTS).filter((k) => !SYNC_MAPS.includes(k) && !SYNC_LOCAL.includes(k));
const SYNC_KINDS = ["syncFollows", "syncPrefs", "syncStats"];
const NEAR_WAIT = 20000, NEAR_GAP = 30 * 60000; // "one missing" waits a moment, the last person may be on their way, and is not repeated within NEAR_GAP
const short = (text, max) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);
const GAME_GAP = 30 * 60000, GAME_FRESH = 10 * 60000, GAMES_MAX = 20, STREAM_GAP = 10 * 60000, ALONE_MIN = 10 * 60000; // a stream back within STREAM_GAP is the same one; a game left for less than GAME_GAP is not a new one; one started more than GAME_FRESH ago is no news
/** A game name to compare: Discord and the games themselves do not write it the same way every time. */
const gameKey = (name) => String(name ?? "").replace(/[™®©]/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
const cleanGames = (r) => {
  const games = (Array.isArray(r.games) ? r.games : []).filter((x) => typeof x === "string" && gameKey(x)).slice(0, GAMES_MAX).map((x) => x.slice(0, 100));
  return { ...(r.game === true ? { game: true } : {}), ...(games.length ? { games } : {}) };
};
const syncKind = (path) => (path.startsWith("set:") ? "syncPrefs" : "syncFollows");
const ENV = () => globalThis.process?.env ?? {};
const hostName = () => ENV().COMPUTERNAME || ENV().HOSTNAME || "PC";
const isId = (v) => /^\d{15,22}$/.test(v);
const isHour = (v) => /^\d\d:\d\d$/.test(v);
const hoursOf = (x) => (isHour(x.from) && isHour(x.to) ? { from: x.from, to: x.to } : {});

/** A rule, a squad or a note read from a file or a pasted text: known fields only. Undefined when it is not valid. */
const cleanFollow = (map, id, r) => {
  if (map === "squads" ? !/^sq\w{1,20}$/.test(id) : !isId(id)) return undefined;
  if (map === "notes") return typeof r === "string" && r ? r.slice(0, 160) : undefined;
  if (map === "watchOnce") return Number.isFinite(r) ? r : undefined;
  if (typeof r !== "object" || !r) return undefined;
  const sound = SOUND_IDS.includes(r.sound) ? r.sound : "", color = SQUAD_COLORS.includes(r.color) ? r.color : "";
  if (map === "users") return { join: !!r.join, leave: !!r.leave, onlyChannel: isId(r.onlyChannel) ? r.onlyChannel : "", sound, vip: r.vip === true, color, ...(r.stream === true ? { stream: true } : {}), ...hoursOf(r), ...cleanGames(r) };
  if (map === "channels") return { join: !!r.join, leave: !!r.leave, filterMode: FILTER_IDS.includes(r.filterMode) ? r.filterMode : "off", filterUsers: Array.isArray(r.filterUsers) ? r.filterUsers.filter(isId) : [],
    minUsers: Math.min(99, Math.max(0, Number(r.minUsers) || 0)), sound, ...hoursOf(r) };
  return { name: String(r.name ?? "").slice(0, 100), color: color || SQUAD_COLORS[0], members: Array.isArray(r.members) ? [...new Set(r.members.filter(isId))] : [], minPresent: Math.max(2, Number(r.minPresent) | 0), sound,
    enabled: r.enabled !== false, scope: r.scope === "guild" ? "guild" : "channel", vip: r.vip === true, ...(r.near === true ? { near: true } : {}), ...hoursOf(r), ...cleanGames(r) };
};
const SETTING_IDS = { language: ["auto", "en", "fr"], mode: MODE_IDS, soundSource: ["discord", "builtin"], soundJoin: SOUND_IDS, soundLeave: SOUND_IDS, quietAction: QUIET_ACTIONS, focusAction: QUIET_ACTIONS, digest: ["off", "daily", "weekly"],
  toastPos: TOAST_POS, accent: ["", ...SQUAD_COLORS], density: ["cosy", "dense"] };
const cleanSetting = (key, v) => {
  if (typeof v !== typeof DEFAULTS[key]) return undefined;
  if (typeof v === "number") return Number.isFinite(v) ? Math.min(3600, Math.max(0, v)) : undefined;
  if (typeof v === "boolean") return v;
  return (SETTING_IDS[key]?.includes(v) ?? (key.startsWith("quiet") ? isHour(v) : v.length <= 40)) ? v : undefined;
};

/** Data from a file, cut to a known shape: 0 is a number, "" a text, [..] a list of that length, { "*": x } a table by ID, date or hour. */
const fit = (v, shape) => {
  if (shape === 0) return Number.isFinite(v) && v > 0 ? v : 0;
  if (shape === "") return typeof v === "string" ? v.slice(0, 400) : "";
  if (Array.isArray(shape)) return shape.map((x, i) => fit(v?.[i], x));
  const out = {}, has = v && typeof v === "object";
  if ("*" in shape) { for (const k of Object.keys(has ? v : {})) if (/^\d[\d|-]{0,60}$/.test(k)) out[k] = fit(v[k], shape["*"]); }
  else for (const k of Object.keys(shape)) if (typeof shape[k] !== "object" || (has && v[k] != null)) out[k] = fit(has ? v[k] : null, shape[k]);
  return out;
};
const COUNT_SHAPE = { "*": { name: "", join: 0, leave: 0, ms: 0 } }, SUM_SHAPE = { "*": 0 }, PAIR_SHAPE = { "*": [0, 0] };
const STATS_SHAPE = { since: 0, byUser: COUNT_SHAPE, byChannel: COUNT_SHAPE, byHour: Array(24).fill(0), byDay: Array(7).fill(0), time: { ms: 0, n: 0 }, together: SUM_SHAPE, togetherBy: { "*": SUM_SHAPE }, togetherN: SUM_SHAPE, pairs: SUM_SHAPE, mine: SUM_SHAPE, best: { uid: "", cid: "", ms: 0, ts: 0 } };
const DAYS_SHAPE = { "*": { j: 0, ms: 0, u: PAIR_SHAPE, c: PAIR_SHAPE, w: { "*": SUM_SHAPE } } };
const HABITS_SHAPE = { "*": { name: "", since: 0, total: 0, slots: SUM_SHAPE, last: SUM_SHAPE, lastSeen: 0, lastLeft: 0, absentFor: 0 } };
/** The larger of two records of the same shape, figure by figure. Tables are completed in place. */
const most = (a, b) => {
  if (typeof b === "number") return Math.max(a ?? 0, b);
  if (typeof b !== "object") return a || b;
  if (Array.isArray(b)) return b.map((x, i) => Math.max(a?.[i] ?? 0, x));
  a ??= {};
  for (const k of Object.keys(b)) a[k] = k in a ? most(a[k], b[k]) : b[k];
  return a;
};
/** The part of [from, to] that no known stretch of the same kind covers. */
const uncovered = (list, k, u, c, from, to) => {
  const over = list.filter((e) => e.k === k && e.u === u && e.c === c).map((e) => [Math.max(from, e.t), Math.min(to, e.t + e.d)]).filter(([a, b]) => b > a).sort((x, y) => x[0] - y[0]);
  let ms = to - from, at = from;
  for (const [a, b] of over) { if (b > at) { ms -= b - Math.max(a, at); at = b; } }
  return { ms, first: !over.length };
};

const CSS = `
:root{
--pc-text:var(--text-default,var(--text-normal,#dbdee1));
--pc-strong:var(--text-strong,var(--header-primary,#fff));
--pc-bg:var(--background-base-low,var(--background-primary,#313338));
--pc-card:var(--background-base-lowest,var(--background-tertiary,#1e1f22));
--pc-card2:var(--background-base-lower,var(--background-secondary,#2b2d31));
--pc-float:var(--background-surface-higher,var(--background-floating,#111214));
--pc-line:var(--border-normal,var(--background-modifier-accent,#4e5058));
--pc-hover:var(--background-mod-subtle,var(--background-modifier-hover,rgba(255,255,255,.06)));
--pc-sel:var(--background-mod-strong,var(--background-modifier-selected,rgba(255,255,255,.1)));
--pc-icon:var(--interactive-icon-default,var(--interactive-normal,#b5bac1));
--pc-icon-hover:var(--interactive-icon-hover,var(--interactive-hover,#fff));
--pc-accent:var(--brand-500,#5865f2);
--pc-edge:color-mix(in srgb,var(--pc-line) 55%,transparent);
}
/* every card-like surface gets the same hairline, so it stays visible when its fill matches the page */
.pc-soon-chip,.pc-hrow,.pc-kpi,.pc-chart,.pc-group{border:1px solid var(--pc-edge)}
.pc-li{outline:1px solid color-mix(in srgb,var(--ac) 55%,transparent);outline-offset:-1px} /* --ac: the colour chosen for a person or a squad */
#molotovah-toolbar{position:fixed;top:4px;right:219px;height:32px;z-index:9999;display:flex;-webkit-app-region:no-drag}
.pc-bar-btn{position:relative;height:32px;width:36px;display:flex;align-items:center;justify-content:center;border:0;background:transparent;color:var(--pc-icon);cursor:pointer;border-radius:6px}
.pc-bar-btn:hover{color:var(--pc-icon-hover);background:var(--pc-hover)}
.pc-bar-btn svg{width:20px;height:20px}
.pc-modal-back{position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;animation:pc-in .15s ease}
.pc-modal{color:var(--pc-text);position:relative;width:min(1100px,94vw);height:min(780px,88vh);display:flex;flex-direction:column;background:var(--pc-bg);border:1px solid var(--border-subtle,rgba(255,255,255,.08));border-radius:16px;overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,.45)}
.pc-modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px 10px;font-weight:700;font-size:16px;color:var(--pc-strong)}
.pc-dg .pc-modal-head{padding-bottom:14px;border-bottom:1px solid var(--pc-edge)}
.pc-stat-list{display:flex;flex-direction:column;gap:10px}
.pc-stat-row{display:flex;align-items:center;gap:10px}
.pc-guild{border-radius:8px}
.pc-stat-row .pc-avatar{width:28px;height:28px}
.pc-hrow .pc-avatar{width:24px;height:24px;flex:none}
.pc-stat-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.pc-stat-line{display:flex;justify-content:space-between;gap:10px;align-items:baseline}
.pc-stat-name{font-size:14px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-stat-track{height:5px;border-radius:3px;background:var(--pc-card);overflow:hidden}
.pc-stat-track i{display:block;height:100%;border-radius:3px;background:var(--pc-accent)}
.pc-cols{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.pc-cols.rk{grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr))} /* a name, its figure and its change need this much */
@media (max-width:640px){.pc-cols{grid-template-columns:1fr}}
.pc-sect{display:flex;flex-direction:column;gap:10px;min-width:0}
.pc-sect-title{font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text-muted,#949ba4)}
.pc-chart{background:var(--pc-card);border-radius:8px;padding:12px 12px 6px}
.pc-bars{display:flex;align-items:flex-end;gap:3px;height:90px;border-bottom:1px solid var(--pc-line)}
.pc-bar-col{flex:1;height:100%;display:flex;align-items:flex-end}
.pc-bar{width:100%;min-height:2px;border-radius:3px 3px 0 0;background:var(--pc-accent);opacity:.55}
.pc-bar.peak{opacity:1}
.pc-bars.pc-days{height:70px;gap:6px;padding:0 4px}
.pc-axis.pc-days{gap:6px;padding:0 4px}
.pc-axis.pc-days span{text-align:center;overflow:hidden;text-transform:capitalize}
.pc-axis{display:flex;gap:3px;margin-top:4px;font-size:10px;color:var(--text-muted,#949ba4)}
.pc-axis span{flex:1;text-align:left;white-space:nowrap;overflow:visible}
.pc-modal,.pc-root{--pc-ease:cubic-bezier(.2,.7,.3,1);--pc-dur:140ms;--pc-r1:6px;--pc-r2:10px;--pc-r3:16px}
.pc-ico{display:inline-flex;align-items:center;justify-content:center;flex:none}
.pc-modal-title{font-weight:700;font-size:16px}
.pc-pill{border:0;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:600;cursor:pointer;background:var(--pc-accent);color:var(--pc-on-accent,#fff)}
.pc-pill:hover{filter:brightness(1.1)}
.pc-bar-dot{position:absolute;top:4px;right:5px;width:9px;height:9px;border-radius:50%;background:#f23f43;box-shadow:0 0 0 2px var(--pc-bg);animation:pc-pulse 2.4s ease-in-out infinite}
@keyframes pc-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
.pc-modal :focus-visible,.pc-root :focus-visible{outline:2px solid var(--pc-accent);outline-offset:2px}
.pc-test{display:inline-flex;align-items:center;gap:6px}
.pc-stats,.pc-host{display:flex;flex-direction:column;gap:14px}
.pc-find{position:relative;margin:2px 0 4px}
.pc-find>.pc-ico{position:absolute;left:12px;top:9px;color:var(--text-muted,#949ba4);pointer-events:none}
.pc-find .pc-input{width:100%;box-sizing:border-box;height:34px;padding-left:36px;padding-right:34px;border-radius:var(--pc-r2)}
.pc-filters{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.pc-fchip{display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;color:var(--text-muted,#949ba4);padding:5px 12px;border-radius:999px;font-size:13px;font-weight:600;cursor:pointer;transition:background var(--pc-dur) var(--pc-ease),color var(--pc-dur)}
.pc-fchip:hover{background:var(--pc-hover);color:var(--pc-text)}
.pc-fchip.on{background:var(--pc-sel);color:var(--pc-strong)}
.pc-fchip b{font-size:11px;font-weight:500}
.pc-onb{display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:12px;border:1px dashed var(--pc-line)}
.pc-onb-title{font-weight:700;font-size:15px;color:var(--pc-strong)}
.pc-onb-step{display:flex;align-items:center;gap:12px;color:var(--text-muted,#949ba4);font-size:13px}
.pc-onb-step span{flex:none;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--pc-accent);color:var(--pc-on-accent,#fff);font-weight:700;font-size:12px}
.pc-opt-ico{display:inline-flex;color:var(--text-muted,#949ba4);width:32px;justify-content:center}
.pc-find-x{display:none;position:absolute;right:8px;top:50%;transform:translateY(-50%);width:24px;height:24px;border:0;border-radius:50%;background:transparent;color:var(--pc-icon);cursor:pointer;align-items:center;justify-content:center}
.pc-find.has-text .pc-find-x{display:flex}
.pc-find-x:hover{background:var(--pc-hover);color:var(--pc-icon-hover)}
.pc-opt-head{padding:8px 12px 4px;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text-muted,#949ba4)}
.pc-opt-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.pc-opt-name{font-size:14px;font-weight:500;color:var(--pc-strong);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-opt-name b{color:var(--pc-accent);font-weight:700}
.pc-opt-sub{font-size:12px;color:var(--text-muted,#949ba4);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-group{background:var(--pc-card);border-radius:12px;overflow:hidden}
.pc-group-h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px 6px;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text-muted,#949ba4)}
.pc-group-b{display:flex;flex-direction:column}
.pc-group-b>*+*{border-top:1px solid var(--border-subtle,rgba(255,255,255,.06))}
.pc-group .pc-row{box-sizing:border-box;padding:11px 16px;min-height:52px}
.pc-group .pc-row.sub{padding-left:32px;background:color-mix(in srgb,var(--pc-text) 4%,transparent)}
.pc-group-note{padding:10px 16px;color:var(--text-muted,#949ba4);font-size:13px}
.pc-pad{padding:12px 16px}
.pc-modal input[type=range]{accent-color:var(--pc-accent)}
.pc-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px}
.pc-kpi{display:flex;flex-direction:column;gap:2px;padding:14px 16px;border-radius:12px;background:var(--pc-card)}
.pc-kpi b{font-size:24px;line-height:1.1;color:var(--pc-strong)}
.pc-kpi span{font-size:12px;color:var(--text-muted,#949ba4)}
.pc-stat-fig{flex:none;font-size:13px;color:var(--pc-strong)}
.pc-cols.wide-left{grid-template-columns:2fr 1fr}
@media (max-width:700px){.pc-cols.wide-left{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.pc-modal *,.pc-root *,.pc-bar-dot,.pc-toast{animation:none!important;transition:none!important}}
.pc-modal-body{flex:1;min-height:0;overflow:auto;padding:16px 18px}
.pc-root{display:flex;flex-direction:column;gap:16px;padding:4px 2px;color:var(--pc-text)}
.pc-card{background:var(--pc-card2);border-radius:8px;padding:16px;display:flex;flex-direction:column;gap:14px}
.pc-card>h3{margin:0;font-size:16px;font-weight:700;color:var(--pc-strong)}
.pc-desc{color:var(--text-muted,#949ba4);font-size:13px}
.pc-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.pc-row-label{display:flex;flex-direction:column;gap:2px;min-width:0}
.pc-row-title{font-size:14px;font-weight:500;color:var(--pc-strong)}
.pc-row-label .pc-desc{font-size:12px}
.pc-row>:last-child{flex:none}
.pc-switch{position:relative;width:40px;height:24px;flex:none}
.pc-switch input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:1}
.pc-switch span{position:absolute;inset:0;background:var(--pc-line);border-radius:12px;transition:background .15s}
.pc-switch span::after{content:"";position:absolute;width:18px;height:18px;left:3px;top:3px;background:#fff;border-radius:50%;transition:transform .15s}
.pc-switch input:checked+span{background:var(--status-positive,#23a55a)}
.pc-switch input:checked+span::after{transform:translateX(16px)}
.pc-seg{display:flex;background:color-mix(in srgb,var(--pc-text) 6%,var(--pc-card));border-radius:8px;padding:2px;gap:2px}
.pc-seg button{white-space:nowrap;border:0;background:transparent;color:var(--text-muted,#949ba4);padding:5px 11px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:500;transition:background var(--pc-dur) var(--pc-ease),color var(--pc-dur)}
.pc-seg button:hover{color:var(--pc-text)}
.pc-seg button.on{background:var(--pc-bg);color:var(--pc-strong);box-shadow:0 0 0 1px var(--pc-edge)}
.pc-select,.pc-input{background:var(--pc-card);color:var(--pc-text);border:1px solid var(--pc-line);border-radius:8px;padding:6px 8px;font-size:14px;outline:none}
.pc-input:focus,.pc-select:focus{border-color:var(--pc-accent)}
.pc-input[type=number]{width:72px}
.pc-grow{flex:1;min-width:0}
.pc-combo{position:relative}
.pc-combo .pc-input{width:100%;box-sizing:border-box}
.pc-pop{position:fixed;max-height:300px;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--pc-line) transparent;padding:4px 0;z-index:3000;background:var(--pc-float);border:1px solid var(--pc-line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.4)}
.pc-swatch{width:16px;height:16px;border-radius:50%;border:2px solid transparent;padding:0;cursor:pointer}
.pc-swatch.none{background:var(--pc-line)}
.pc-swatch.on{border-color:var(--pc-text);box-shadow:0 0 0 2px var(--pc-card) inset}
.pc-sec-head{display:flex;align-items:center;gap:8px}
.pc-sec-head .pc-btn{flex:none;white-space:nowrap}
.pc-sec-head h3{margin:0;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text-muted,#949ba4)}
.pc-count{background:var(--pc-card);color:var(--text-muted,#949ba4);border-radius:999px;padding:1px 9px;font-size:12px;font-weight:600}
.pc-list{display:flex;flex-direction:column;gap:6px}
.pc-list.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:8px;align-items:start}
.pc-list.grid .pc-li.open{grid-column:1/-1}
.pc-more{grid-column:1/-1;display:flex;justify-content:center}
.pc-import{margin:-4px 0 4px}
.pc-filters{flex-wrap:nowrap}
.pc-filters .pc-find{flex:1 1 170px;min-width:120px;max-width:240px}
.pc-filters .pc-btn,.pc-filters .pc-fchip{flex:none;white-space:nowrap}
.pc-li{--ac:var(--pc-line);background:var(--pc-card);border-radius:12px;overflow:hidden;transition:opacity .15s}
.pc-li.off{opacity:.55}
.pc-li-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.pc-li-meta{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--text-muted,#949ba4);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-li-meta:empty{display:none}
.pc-li-meta.live{color:var(--pc-text)}
.pc-stat-row.clickable{cursor:pointer;border-radius:8px;padding:4px 6px;margin:-4px -6px}
.pc-stat-row.clickable:hover,.pc-hrow.clickable:hover{background:var(--pc-hover)}
.pc-hrow.clickable{cursor:pointer}
.clickable>.pc-ico:last-child{color:var(--text-muted,#949ba4);opacity:.7}
.clickable:hover>.pc-ico:last-child,.clickable:focus-visible>.pc-ico:last-child{opacity:1;color:var(--pc-strong)}
.pc-fold{display:flex;align-items:center;gap:8px;background:none;border:0;padding:6px 0;color:var(--text-muted,#949ba4);font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;cursor:pointer}
.pc-fold .pc-ico{transition:transform var(--pc-dur) var(--pc-ease)}
.pc-fold.open .pc-ico{transform:rotate(90deg)}
.pc-li-act{display:flex;align-items:center;gap:6px;flex:none}
.pc-li-act:empty{display:none}
.pc-li-foot{display:flex;align-items:center;justify-content:space-between;gap:10px}
/* the options of an open row: one settings table, label on the left and control on the right, every row on the same level */
.pc-mini-stack{display:flex;flex:none}
.pc-mini-stack .pc-avatar{box-sizing:border-box;margin-left:-10px;outline:2px solid var(--pc-card)}
.pc-mini-stack .pc-avatar:first-child{margin-left:0}
.pc-mini-stack .pc-initial{margin-left:-10px}
.pc-members{display:flex;flex-wrap:wrap;gap:8px}
.pc-member{display:flex;align-items:center;gap:8px;background:var(--pc-card2);border-radius:999px;padding:3px 10px 3px 3px;font-size:13px}
.pc-member b{cursor:pointer;color:var(--text-muted,#949ba4);font-weight:400;padding:0 2px}
.pc-member b:hover{color:var(--status-danger,#f23f43)}
.pc-avatar.sm{width:26px;height:26px;border:2px solid transparent;box-sizing:content-box}
.pc-avatar.sm.live{border-color:#23a55a}
.pc-stepper{display:inline-flex;align-items:center;background:var(--pc-card2);border-radius:8px;overflow:hidden}
.pc-stepper button{border:0;background:transparent;color:var(--pc-text);width:32px;height:30px;font-size:16px;cursor:pointer}
.pc-stepper button:hover{background:var(--pc-hover)}
.pc-step-val{min-width:28px;text-align:center;font-weight:700}
.pc-soon{display:grid;gap:8px}
.pc-soon.slots{grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
.pc-soon-chip{display:flex;align-items:center;gap:8px;min-width:0;background:var(--pc-card);border-radius:10px;padding:6px 12px 6px 6px}
.pc-soon-chip>div{min-width:0}
.pc-soon-chip .pc-badge{margin-left:0;flex:none}
.pc-soon-chip .pc-desc{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-soon-chip.slot{padding:8px 12px;font-size:14px;font-weight:500;color:var(--pc-strong)}
.pc-soon-chip.slot small{font-size:12px;font-weight:400;color:var(--text-muted,#949ba4)}
.pc-progress{height:6px;border-radius:3px;background:var(--pc-line);overflow:hidden}
.pc-progress i{display:block;height:100%;background:var(--pc-accent);border-radius:3px}
.pc-heat{display:grid;grid-template-columns:34px repeat(24,1fr);gap:2px;align-items:center}
.pc-heat-h{font-size:10px;color:var(--text-muted,#949ba4);line-height:1}
.pc-heat-d{font-size:11px;color:var(--text-muted,#949ba4)}
.pc-heat-d.today{color:var(--pc-text);font-weight:700}
.pc-cell{height:12px;border-radius:3px;background:color-mix(in srgb,var(--pc-text) 9%,transparent)}
.pc-cell.now{outline:2px solid var(--pc-text);outline-offset:1px}
.pc-kpi-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.pc-delta{font-size:12px;font-weight:700;line-height:18px;padding:0 7px;border-radius:999px;white-space:nowrap;color:var(--pc-text);background:color-mix(in srgb,var(--pc-text) 10%,transparent)}
.pc-delta.up{color:var(--status-positive,#23a55a);background:color-mix(in srgb,var(--status-positive,#23a55a) 16%,transparent)}
.pc-delta.down{color:var(--status-danger,#f23f43);background:color-mix(in srgb,var(--status-danger,#f23f43) 16%,transparent)}
.pc-mv-ab{flex:none;font-size:12px;color:var(--text-muted,#949ba4);white-space:nowrap}
.pc-rh{display:grid;grid-template-columns:44px repeat(8,minmax(0,1fr)) 40px;gap:4px;align-items:center}
.pc-rh button{border:0;font-family:inherit;cursor:pointer}
.pc-rh-l{height:24px;padding:0;border-radius:6px;background:transparent;color:var(--text-muted,#949ba4);font-size:11px;line-height:24px;text-align:center;white-space:nowrap}
.pc-rh-l.day{padding-left:4px;text-align:left}
.pc-rh-l.today{color:var(--pc-text);font-weight:700}
.pc-rh-l.on{background:color-mix(in srgb,var(--pc-accent) 20%,transparent);color:var(--pc-strong)}
.pc-rh button.pc-rh-l:hover{background:var(--pc-hover);color:var(--pc-text)}
.pc-rh-c{box-sizing:border-box;display:block;height:30px;padding:0;border-radius:6px;background:color-mix(in srgb,var(--pc-text) 6%,transparent);color:var(--pc-strong);font-size:13px;font-weight:700;line-height:30px;text-align:center}
.pc-rh-c.l1{background:color-mix(in srgb,var(--pc-accent) 18%,transparent)}
.pc-rh-c.l2{background:color-mix(in srgb,var(--pc-accent) 34%,transparent)}
.pc-rh-c.l3{background:color-mix(in srgb,var(--pc-accent) 50%,transparent)}
.pc-rh-c.l4{background:var(--pc-accent);color:var(--pc-on-accent,#fff)}
.pc-rh button.pc-rh-c:hover{box-shadow:0 0 0 2px color-mix(in srgb,var(--pc-text) 45%,transparent)}
.pc-rh-c.now{outline:1px dashed var(--pc-text);outline-offset:-1px}
.pc-rh button.pc-rh-c.on{box-shadow:0 0 0 2px var(--pc-bg),0 0 0 4px var(--pc-text)}
.pc-rh button:focus-visible{outline:2px solid var(--pc-accent);outline-offset:3px}
.pc-rh-t{font-size:12px;font-weight:600;text-align:right;color:var(--text-muted,#949ba4)}
.pc-chart.pc-rh-box{padding:12px}
.pc-legend .pc-rh-c{width:14px;height:14px;border-radius:4px}
.pc-rh-who{display:flex;flex-direction:column;gap:10px;margin-top:10px;padding-top:12px;border-top:1px solid var(--pc-edge)}
.pc-rh-head{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 10px}
.pc-rh-head b{font-size:14px;font-weight:600;color:var(--pc-strong)}
.pc-rh-people{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:6px}
.pc-rh-p{display:flex;align-items:center;gap:10px;min-width:0;padding:6px 8px;border:1px solid var(--pc-edge);border-radius:10px;background:transparent;color:inherit;font-family:inherit;text-align:left;cursor:pointer}
.pc-rh-p:hover{background:var(--pc-hover)}
.pc-rh-n{display:flex;flex-direction:column;min-width:0}
.pc-rh-n b{font-size:14px;font-weight:500;color:var(--pc-strong);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-rh-n .pc-desc{font-size:12px}
.pc-legend{display:flex;align-items:center;justify-content:flex-end;gap:6px;margin-top:10px;font-size:11px;color:var(--text-muted,#949ba4)}
.pc-bars{position:relative}
.pc-bar.partial{background:repeating-linear-gradient(-45deg,var(--pc-accent) 0 5px,color-mix(in srgb,var(--pc-accent) 55%,transparent) 5px 10px)}
.pc-avg{position:absolute;left:0;right:0;border-top:1px dashed color-mix(in srgb,var(--pc-text) 45%,transparent);pointer-events:none}
.pc-initial{display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--pc-on-accent,#fff);background:var(--pc-accent)}
.pc-stack{display:flex;flex:none}
.pc-stack img{width:30px;height:30px;border:2px solid var(--pc-float);margin-left:-10px}
.pc-stack img:first-child{margin-left:0}
.pc-badge{display:inline-block;margin-left:8px;padding:1px 7px;border-radius:999px;font-size:10px;font-weight:700;letter-spacing:.03em;text-transform:none;background:var(--pc-line);color:var(--pc-text)}
.pc-badge.warn{background:#f0b232;color:#1a1300}
.pc-badge.ok{background:#23a55a;color:#fff}
.pc-badge.live{background:#c9303a;color:#fff}
.pc-badge.soft{background:color-mix(in srgb,var(--pc-accent) 30%,transparent);color:var(--pc-text)}
.pc-opt{display:flex;align-items:center;gap:10px;padding:7px 12px;margin:2px 6px;border-radius:6px;cursor:pointer;font-size:14px}
.pc-opt.on,.pc-opt:hover{background:var(--pc-hover)}
.pc-opt .pc-avatar{width:30px;height:30px;flex:none}
.pc-card>.pc-row:not(:last-child){padding-bottom:12px;border-bottom:1px solid var(--pc-line)}
.pc-card input[type=range]{accent-color:var(--pc-accent);width:150px}
/* a number and its unit in one box: the boxes line up whatever the length of the unit */
.pc-num{display:flex;align-items:center;box-sizing:border-box;width:120px;padding-right:10px;background:var(--pc-card);border:1px solid var(--pc-line);border-radius:8px}
.pc-num .pc-input{flex:1;width:0;min-width:0;border:0;background:transparent}
.pc-num:focus-within{border-color:var(--pc-accent)}
.pc-modal .pc-num .pc-input:focus-visible{outline:none}
.pc-num:has(:focus-visible){outline:2px solid var(--pc-accent);outline-offset:2px}
.pc-btn{border:0;border-radius:8px;padding:7px 14px;font-size:13px;font-weight:500;cursor:pointer;background:var(--pc-accent);color:var(--pc-on-accent,#fff)}
.pc-btn:hover{filter:brightness(1.1)}
.pc-btn.ghost{background:color-mix(in srgb,var(--pc-text) 12%,transparent);color:var(--pc-text)}
.pc-btn.ghost:hover{filter:none;background:color-mix(in srgb,var(--pc-text) 19%,transparent)}
.pc-btn:active{transform:translateY(1px)}
.pc-btn.danger{background:var(--status-danger,#da373c);color:#fff}
.pc-rep{display:flex;flex-direction:column;gap:14px}
.pc-rep .pc-group{margin:0}
.pc-rep-area{width:100%;box-sizing:border-box;resize:vertical;min-height:38px;line-height:1.4;font-size:13px}
.pc-rep-area.bad{border-color:#f23f43}
.pc-rep-more summary{padding:11px 16px;cursor:pointer;font-size:13px;color:var(--pc-muted)}
.pc-rep-more summary:hover{color:var(--pc-text)}
.pc-rep-log{margin:0;padding:0 16px 12px;max-height:200px;overflow:auto;font-size:12px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--pc-muted);user-select:text}
.pc-rep-foot{display:flex;justify-content:flex-end;gap:8px}
.pc-credits{display:flex;flex-direction:column;gap:4px;font-size:13px}
a.pc-btn{display:inline-block;text-decoration:none;color:var(--pc-on-accent,#fff)}
a.pc-btn.ghost{color:var(--pc-text)}
.pc-sup-wrap{position:relative}
.pc-sup-menu{position:absolute;bottom:calc(100% + 8px);right:0;min-width:190px;display:flex;flex-direction:column;padding:4px;background:var(--pc-float);border:1px solid var(--pc-edge);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.35);z-index:5}
.pc-sup-menu[hidden]{display:none}
.pc-sup-item{display:block;padding:8px 12px;border-radius:6px;color:var(--pc-text);font-size:13px;font-weight:500;text-decoration:none;white-space:nowrap}
.pc-sup-item:hover,.pc-sup-item:focus-visible{background:var(--pc-hover);color:var(--pc-strong);outline:none}
.pc-btn.sm{padding:4px 10px;font-size:12px}
.pc-sub{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.pc-avatar{width:32px;height:32px;border-radius:50%;flex:none;background:var(--pc-line)}
.pc-chip{border:1px solid var(--pc-line);background:transparent;color:var(--text-muted,#949ba4);border-radius:999px;padding:3px 12px;font-size:12px;cursor:pointer}
.pc-chip.on{background:color-mix(in srgb,var(--pc-accent) 20%,transparent);border-color:color-mix(in srgb,var(--pc-accent) 65%,transparent);color:var(--pc-strong)}
.pc-chip{display:inline-flex;align-items:center;gap:5px}
.pc-chip .pc-ico{display:none}
.pc-chip.on .pc-ico{display:inline-flex}
.pc-kv{display:grid;grid-template-columns:max-content 1fr;gap:4px 14px;align-items:baseline}
.pc-kv-l{font-size:12px;color:var(--text-muted,#949ba4)}
.pc-kv-v{font-size:13px;color:var(--pc-strong);min-width:0;overflow-wrap:anywhere}
.pc-iconbtn{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border:0;border-radius:8px;background:transparent;color:var(--text-muted,#949ba4);cursor:pointer}
.pc-iconbtn:hover,.pc-iconbtn:focus-visible{background:var(--pc-hover);color:var(--pc-strong)}
.pc-tag{display:inline-flex;gap:6px;align-items:center;background:var(--pc-card2);border-radius:999px;padding:3px 6px 3px 10px;font-size:12px}
.pc-tag b{cursor:pointer;color:var(--text-muted,#949ba4);font-weight:700}
.pc-tag b:hover{color:var(--status-danger,#da373c)}
.pc-empty{color:var(--text-muted,#949ba4);font-size:13px;font-style:italic}
.pc-history{display:flex;flex-direction:column;gap:14px}
.pc-history .pc-hrow{border:0;border-radius:0;background:transparent;min-height:28px;padding:5px 12px 5px 16px}
.pc-history .pc-hrow-time{width:auto;min-width:44px;white-space:nowrap}
.pc-hdot{width:8px;height:8px;border-radius:50%;flex:none;background:var(--status-positive,#23a55a)}
.pc-hrow.leave .pc-hdot{background:var(--status-danger,#da373c)}
.pc-hrow:is(.absence,.digest,.game,.near,.stream) .pc-hdot{background:var(--pc-accent)}
.pc-hrow{display:flex;align-items:center;gap:10px;background:var(--pc-card);border-radius:10px;min-height:44px;padding:7px 12px;border-left:3px solid var(--status-positive,#23a55a)}
.pc-hrow.leave{border-left-color:var(--status-danger,#da373c)}
.pc-dg{height:auto;max-height:90vh;width:min(640px,92vw)}
.pc-dg-head{display:flex;align-items:center;gap:12px}
.pc-dg-titles{display:flex;flex-direction:column;line-height:1.25}
.pc-dg-range{font-size:12px;font-weight:500;color:var(--text-muted,#949ba4)}
.pc-dg-body{padding:18px;display:flex;flex-direction:column;gap:18px;overflow-y:auto;min-height:0}
.pc-dg .pc-kpi{gap:3px}
.pc-dg-trend small{display:block;font-weight:500;color:var(--text-muted,#949ba4)}
.pc-dg-trend{font-style:normal;font-size:11px;font-weight:600;color:var(--text-muted,#949ba4)}
.pc-dg-trend.up{color:var(--status-positive,#23a55a)}
.pc-dg-trend.down{color:var(--status-danger,#da373c)}
.pc-dg-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;border-top:1px solid var(--border-subtle,rgba(255,255,255,.08));font-size:13px;color:var(--pc-text)}
.pc-dg-insight{font-weight:600}
.pc-dg .pc-heart{display:inline-flex;color:var(--pc-accent)}
.pc-hrow:is(.absence,.digest,.game,.near,.stream){border-left-color:var(--pc-accent)}
.pc-hrow-time{color:var(--text-muted,#949ba4);font-size:12px;flex:none;width:76px;font-variant-numeric:tabular-nums}
.pc-hrow .pc-ph{width:24px;height:24px;flex:none}
.pc-hrow-msg{flex:1;min-width:0;font-size:13px;word-break:break-word}
.pc-toasts{position:fixed;right:16px;bottom:88px;z-index:100000;display:flex;flex-direction:column;gap:8px;pointer-events:none}
.pc-toasts.bl{right:auto;left:16px}
.pc-toasts.tr{bottom:auto;top:56px}
.pc-toasts.tl{right:auto;left:16px;bottom:auto;top:56px}
.pc-toast{--tc:var(--status-positive,#23a55a);--tk:var(--status-positive,#23a55a);--pc-ease:cubic-bezier(.2,.7,.3,1);position:relative;overflow:hidden;pointer-events:auto;display:grid;grid-template-columns:44px minmax(0,1fr) 28px;column-gap:12px;align-items:start;width:384px;max-width:calc(100vw - 32px);box-sizing:border-box;padding:12px 12px 15px;border-radius:14px;background:var(--pc-float);color:var(--pc-text);border:1px solid color-mix(in srgb,var(--tc) 40%,var(--pc-edge));box-shadow:0 12px 32px rgba(0,0,0,.4);animation:pc-in .22s var(--pc-ease)}
.pc-toast.leave{--tc:var(--status-danger,#da373c);--tk:var(--status-danger,#da373c)}
.pc-toast:is(.info,.game,.near,.stream){--tc:var(--pc-accent);--tk:var(--pc-accent)}
.pc-toast-bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--tc);transform-origin:left;animation:pc-left linear forwards}
.pc-toast.held .pc-toast-bar{animation-play-state:paused}
@keyframes pc-left{to{transform:scaleX(0)}}
.pc-toast-lead{position:relative;display:flex;align-items:center;justify-content:center;align-self:center;width:44px;height:44px;border-radius:50%;color:var(--pc-accent);background:color-mix(in srgb,var(--pc-accent) 16%,transparent)}
.pc-toast-lead .pc-avatar{box-sizing:border-box;width:44px;height:44px;font-size:16px}
.pc-toast-lead.many{display:grid;grid-template-columns:21px 21px;gap:2px;border-radius:0;background:none}
.pc-toast-lead.many .pc-avatar{width:21px;height:21px;font-size:10px}
.pc-toast-lead.two{display:block}
.pc-toast-lead.two .pc-avatar{position:absolute;left:0;top:0;width:28px;height:28px;font-size:12px}
.pc-toast-lead.two .pc-avatar+.pc-avatar{left:auto;top:auto;right:0;bottom:0;box-shadow:0 0 0 2px var(--pc-float)}
.pc-toast-lead .pc-avatar.rest{display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:var(--pc-strong);background:color-mix(in srgb,var(--pc-text) 16%,transparent)}
.pc-toast-body{min-width:0;display:flex;flex-direction:column;gap:2px;align-self:center}
.pc-toast-title{display:flex;align-items:center;gap:6px;min-width:0;font-size:12px;font-weight:500;color:var(--text-muted,#949ba4)}
.pc-toast-title>i{flex:none;width:8px;height:8px;border-radius:50%;background:var(--tk)}
.pc-toast-title>.pc-ico{color:#f0b232}
.pc-toast-title>span:not(.pc-ico):not(.pc-badge){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-toast-title>.pc-badge{flex:none;margin-left:0}
.pc-toast-msg{font-size:14px;font-weight:600;line-height:1.3;color:var(--pc-strong);overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.pc-toast.info .pc-toast-msg{font-weight:500;-webkit-line-clamp:4}
.pc-toast-where{font-size:12px;color:var(--text-muted,#949ba4);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-toast-who{display:flex;gap:4px;min-width:0;font-size:12px;color:var(--pc-text);white-space:nowrap}
.pc-toast-who>span{min-width:0;overflow:hidden;text-overflow:ellipsis}
.pc-toast-who>span+span{flex:none}
.pc-toast-who:empty,.pc-toast-where:empty{display:none}
.pc-gameline{display:flex;align-items:center;gap:5px;min-width:0;font-size:12px;color:var(--pc-text)}
.pc-gameline>.pc-ico{flex:none}
.pc-gameline>span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-sheet .pc-gameline{font-size:13px}
.pc-toast-actions{grid-column:2/-1;margin-top:10px;display:flex;flex-wrap:wrap;gap:6px}
.pc-toast-actions .pc-btn{flex:1 1 auto;min-height:30px;white-space:nowrap}
.pc-toast-actions .pc-btn.pc-toast-ic{flex:none;display:inline-flex;align-items:center;justify-content:center;width:34px;padding:0}
.pc-toast.near .pc-toast-actions{grid-column:1/-1;flex-wrap:nowrap}
.pc-toast.near .pc-btn{flex:0 0 auto}
.pc-toast.near .pc-btn.ask{display:block;flex:1 1 0;min-width:0;overflow:hidden;text-overflow:ellipsis}
.pc-toast-x{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;margin:-4px -4px 0 0;justify-self:end;padding:0;border:0;border-radius:8px;background:transparent;color:var(--text-muted,#949ba4);cursor:pointer}
.pc-toast :focus-visible{outline:2px solid var(--pc-accent);outline-offset:2px}
.pc-toast-x:hover{color:var(--pc-strong);background:var(--pc-hover,color-mix(in srgb,var(--pc-text) 10%,transparent))}
.pc-modal button,.pc-modal input,.pc-modal select,.pc-modal textarea,.pc-root button,.pc-root input,.pc-root select,.pc-root textarea,.pc-toast button,.pc-bar-btn{font-family:inherit} /* form controls do not inherit the font by themselves */
.pc-bar-btn.paused svg{opacity:.4}
.pc-bar-btn.paused::after{content:"";position:absolute;left:9px;right:9px;top:50%;height:2px;border-radius:1px;background:currentColor;transform:rotate(-45deg)}
.pc-bar-n{position:absolute;right:0;bottom:1px;min-width:14px;height:14px;box-sizing:border-box;padding:0 3px;border-radius:7px;background:#1f8b4c;color:#fff;font-size:10px;font-weight:700;line-height:14px;text-align:center}
.pc-logo{display:flex;align-items:center;justify-content:center;flex:none;width:38px;height:38px;border-radius:10px;color:var(--pc-accent);background:color-mix(in srgb,var(--pc-accent) 16%,transparent)}
.pc-logo.big{width:64px;height:64px;border-radius:16px}
.pc-head-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.pc-head-status{font-size:12px;font-weight:400;color:var(--text-muted,#949ba4);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pc-head-status.held{color:var(--status-warning,#f0b232)}
.theme-light .pc-head-status.held{color:#8a5a00}
.pc-pause{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.pc-sup-menu.down{bottom:auto;top:calc(100% + 8px);min-width:210px;z-index:30}
button.pc-sup-item{border:0;background:transparent;text-align:left;cursor:pointer}
.pc-menu-note{padding:8px 12px 6px;margin-top:4px;border-top:1px solid var(--pc-edge);font-size:12px;font-weight:400;color:var(--text-muted,#949ba4)}
.pc-sect-title .pc-count{margin-left:8px;padding:0 7px;font-size:11px;letter-spacing:0;background:color-mix(in srgb,var(--pc-text) 10%,transparent)}
.pc-sect-title{display:flex;align-items:center}
.pc-sect-title .pc-count{display:inline-flex;align-items:center;height:16px;line-height:1}
.pc-avatar.pc-guild{border-radius:10px}
.pc-avatar.pc-initial{background:var(--pc-accent)}
.pc-avatar.pc-guild.pc-initial{background:color-mix(in srgb,var(--pc-text) 14%,var(--pc-card));color:var(--pc-strong)}
.pc-li-meta.hot{padding-left:3px}
.pc-av-btn{display:inline-flex;align-items:center;flex:none;padding:0;border:0;border-radius:999px;background:transparent;color:inherit;cursor:pointer}
.pc-av-btn .pc-avatar{transition:box-shadow var(--pc-dur) var(--pc-ease)}
.pc-av-btn:hover .pc-avatar{box-shadow:0 0 0 2px var(--pc-accent)}
.pc-hrow .pc-av-btn .pc-avatar{width:24px;height:24px}
.pc-live{display:flex;flex-direction:column;gap:20px}
.pc-radar-card{display:flex;flex-direction:column;align-items:center;gap:12px;padding:15px 0 12px;border:1px solid var(--pc-edge);border-radius:16px;background:var(--pc-card)}
.pc-radar{position:relative;width:304px;height:304px;border-radius:50%}
.pc-ring{position:absolute;left:50%;top:50%;box-sizing:border-box;border-radius:50%;transform:translate(-50%,-50%);border:1px solid color-mix(in srgb,var(--pc-accent) 30%,transparent);pointer-events:none}
.pc-sweep{position:absolute;inset:16px;border-radius:50%;background:conic-gradient(from 0deg,transparent 0 270deg,color-mix(in srgb,var(--pc-accent) 34%,transparent) 360deg);animation:pc-sweep 7s linear infinite}
@keyframes pc-sweep{to{transform:rotate(360deg)}}
.pc-blip{position:absolute;transform:translate(-50%,-50%);border-radius:50%}
.pc-blip .pc-avatar{display:flex;width:30px!important;height:30px!important;box-shadow:0 0 0 2px var(--pc-card)}
.pc-blip.on .pc-avatar{box-shadow:0 0 0 2px var(--pc-card),0 0 0 4px var(--status-positive,#23a55a)}
.pc-blip.far .pc-avatar{width:26px!important;height:26px!important;filter:saturate(.45) brightness(.8)}
.pc-blip:hover{z-index:2}
.pc-blip:hover .pc-avatar{filter:none;box-shadow:0 0 0 2px var(--pc-card),0 0 0 4px var(--pc-accent)}
.pc-radar-leg{display:flex;gap:16px;font-size:12px;color:var(--text-muted,#949ba4)}
.pc-radar-leg span{display:inline-flex;align-items:center;gap:6px}
.pc-radar-leg b{color:var(--pc-strong)}
.pc-radar-leg i{width:8px;height:8px;border-radius:50%;background:var(--status-positive,#23a55a)}
.pc-radar-leg i.near{background:var(--pc-accent)}
.pc-radar-leg i.far{background:transparent;box-shadow:inset 0 0 0 2px var(--text-muted,#949ba4)}
.pc-chan{display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid var(--pc-edge);border-radius:12px;background:var(--pc-card)}
.pc-chan-top{display:flex;align-items:center;gap:12px}
.pc-chan-top .pc-avatar{width:36px;height:36px}
.pc-chan-top .pc-badge{flex:none}
.pc-chan-meta{font-size:12px;color:var(--text-muted,#949ba4)}
.pc-chan-who{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.pc-who{gap:7px;max-width:180px;padding:3px 10px 3px 3px;font-size:13px;font-weight:500;color:var(--pc-text);background:color-mix(in srgb,var(--pc-text) 8%,transparent)}
.pc-who:hover{background:color-mix(in srgb,var(--pc-text) 15%,transparent)}
.pc-who .pc-avatar{width:22px!important;height:22px!important}
.pc-who span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-who.more{display:inline-flex;height:28px;color:var(--text-muted,#949ba4);max-width:none;background:transparent;box-shadow:inset 0 0 0 1px var(--pc-edge)}
.pc-who.more:hover,.pc-who.more[aria-expanded=true]{color:var(--pc-strong)}
.pc-who.more>.pc-ico{transform:rotate(90deg);transition:transform var(--pc-dur) var(--pc-ease)}
.pc-who.more[aria-expanded=true]>.pc-ico{transform:rotate(-90deg)}
.pc-who-stack{display:flex}
.pc-who-stack .pc-avatar{box-shadow:0 0 0 2px var(--pc-card)}
.pc-who-stack .pc-avatar+.pc-avatar{margin-left:-8px}
.pc-roster{display:flex;flex-direction:column;gap:8px;min-width:0}
.pc-chan .pc-roster{padding-top:10px;border-top:1px solid var(--pc-edge)}
.pc-roster .pc-find{margin:0}
.pc-roster-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:2px 6px;max-height:208px;overflow-y:auto;padding:2px;scrollbar-width:thin;scrollbar-color:var(--pc-line) transparent}
.pc-roster-list .pc-who{width:100%;max-width:none;min-width:0;border-radius:8px;padding:4px 6px 4px 4px;background:transparent;text-align:left}
.pc-roster-list .pc-who:hover{background:color-mix(in srgb,var(--pc-text) 10%,transparent)}
.pc-roster-h{grid-column:1/-1;padding:4px 4px 2px;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text-muted,#949ba4)}
.pc-roster-list>.pc-empty{grid-column:1/-1;padding:4px}
.pc-blip.rest{display:flex;align-items:center;justify-content:center;width:30px;height:30px;font-size:11px;font-weight:700;color:var(--pc-strong);background:var(--pc-card);box-shadow:inset 0 0 0 1px var(--pc-line)}
.pc-who b{font-size:12px;color:var(--text-muted,#949ba4)}
.pc-live .pc-hrow,.pc-sheet .pc-hrow{border:0;border-radius:0;background:transparent;min-height:32px;padding:6px 12px 6px 14px}
.pc-live .pc-group-b>.pc-hrow+.pc-hrow,.pc-sheet .pc-group-b>.pc-hrow+.pc-hrow{border-top:1px solid var(--pc-edge)}
.pc-live .pc-hrow-time{width:auto;min-width:44px;white-space:nowrap}
.pc-live .pc-hrow .pc-badge{margin-left:0;flex:none}
.pc-tl{display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}
.pc-tl-col{display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:4px;border-left:1px solid color-mix(in srgb,var(--pc-text) 7%,transparent)}
.pc-tl-col:first-child{border-left:0}
.pc-tl-stack{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;min-height:58px}
.pc-tl-stack .pc-avatar{width:26px!important;height:26px!important}
.pc-tl-more{font-size:11px;font-weight:700;color:var(--text-muted,#949ba4)}
.pc-tl-h{align-self:stretch;padding:5px 0 3px;border-top:1px solid var(--pc-line);text-align:center;font-size:11px;color:var(--text-muted,#949ba4);white-space:nowrap}
.pc-tl-col.has .pc-tl-h{color:var(--pc-strong);font-weight:600}
.pc-sheet-back{position:absolute;inset:0;z-index:20;display:flex;justify-content:flex-end;background:rgba(0,0,0,.45);animation:pc-fade .15s ease}
.pc-sheet{width:min(440px,100%);box-sizing:border-box;overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:column;gap:16px;padding:18px 8px 18px 18px;background:var(--pc-bg);border-left:1px solid var(--pc-edge);outline:none;animation:pc-slide .2s var(--pc-ease)}
.pc-sheet>*{flex:none}
.pc-sheet:focus-visible{outline:none}
.pc-sheet-head{display:flex;align-items:flex-start;gap:14px}
.pc-sheet-av .pc-avatar{width:56px!important;height:56px!important;font-size:22px}
.pc-sheet-av.on .pc-avatar{box-shadow:0 0 0 3px var(--pc-bg),0 0 0 5px var(--status-positive,#23a55a)}
.pc-sheet-name{font-size:18px;font-weight:700;line-height:1.25;color:var(--pc-strong);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-sheet-state{font-size:13px;color:var(--text-muted,#949ba4);overflow-wrap:anywhere}
.pc-sheet-state.on{color:var(--pc-text)}
.pc-kpis.two{grid-template-columns:1fr 1fr}
.pc-kpis.two .pc-kpi{padding:10px 14px}
.pc-kpis.two .pc-kpi b{font-size:18px}
.pc-sheet-heat{display:flex;flex-direction:column;gap:10px;padding:12px}
@keyframes pc-fade{from{opacity:0}}
@keyframes pc-slide{from{transform:translateX(24px);opacity:0}}
/* window shell: navigation on the left, one page on the right */
.pc-app{flex-direction:row;width:min(1240px,94vw)}
.pc-work{flex:1;min-height:0;display:flex}
.pc-dock{position:relative;flex:none;width:clamp(352px,31vw,390px);box-sizing:border-box;border-left:1px solid var(--pc-edge);border-top:1px solid var(--pc-edge);background:color-mix(in srgb,var(--pc-text) 3%,var(--pc-bg))}
.pc-dock[hidden]{display:none}
.pc-stats .pc-kpis{grid-template-columns:repeat(auto-fit,minmax(118px,1fr))}
.pc-stats .pc-kpi-top{flex-wrap:wrap;gap:2px 8px}
.pc-act-bar{display:flex;flex-wrap:wrap;gap:8px 12px}
.pc-hrow-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.pc-history .pc-hrow-main .pc-hrow-msg{flex:none}
.pc-axis.ends span:nth-child(2){text-align:center}
.pc-axis.ends span:last-child{text-align:right}
.pc-stat-line .pc-delta{margin-left:8px}
.pc-stat-row.sel,.pc-stat-row.sel:hover{background:color-mix(in srgb,var(--pc-accent) 18%,transparent)}
.pc-around{height:100%;box-sizing:border-box;overflow-y:auto;scrollbar-gutter:stable;scrollbar-width:thin;scrollbar-color:var(--pc-line) transparent;display:flex;flex-direction:column;gap:20px;padding:16px 8px 18px 18px}
.pc-sheet-back.docked{background:var(--pc-bg);animation:none}
.pc-sheet-back.docked .pc-sheet{width:100%;border:0;animation:none;padding-top:16px;background:color-mix(in srgb,var(--pc-text) 3%,var(--pc-bg))}
.pc-side{flex:none;width:212px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;padding:16px 10px 10px;border-right:1px solid var(--pc-edge);background:color-mix(in srgb,var(--pc-text) 3%,var(--pc-bg))}
.pc-brand{display:flex;align-items:center;gap:10px;padding:0 6px;color:var(--pc-strong)}
.pc-side .pc-logo{width:32px;height:32px;border-radius:9px}
.pc-nav-search{display:flex;align-items:center;gap:8px;height:34px;padding:0 8px 0 10px;border:1px solid var(--pc-edge);border-radius:8px;background:var(--pc-card);color:var(--text-muted,#949ba4);font-size:13px;cursor:pointer}
.pc-nav-search:hover{border-color:var(--pc-line);color:var(--pc-text)}
.pc-nav-search span:nth-child(2){flex:1;text-align:left}
.pc-nav-search kbd{font:inherit;font-size:11px;color:var(--text-muted,#949ba4)}
.pc-nav{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column;gap:2px}
.pc-nav-i{flex:none;display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;min-height:34px;padding:0 10px;border:0;border-radius:8px;background:transparent;color:var(--text-muted,#949ba4);font-size:14px;font-weight:500;text-align:left;cursor:pointer;transition:background var(--pc-dur) var(--pc-ease),color var(--pc-dur)}
.pc-nav-i span:not(.pc-ico){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-nav-i:hover{background:var(--pc-hover);color:var(--pc-text)}
.pc-nav-i.on{background:color-mix(in srgb,var(--pc-accent) 18%,transparent);color:var(--pc-strong)}
.pc-nav-i.on .pc-ico{color:var(--pc-accent)}
.pc-nav-n{min-width:18px;height:18px;box-sizing:border-box;padding:0 5px;border-radius:9px;background:#1f8b4c;color:#fff;font-size:11px;line-height:18px;text-align:center}
.pc-nav-n:empty{display:none}
.pc-nav-foot .pc-sup-wrap{display:block}
.pc-support .pc-ico{color:#ff6b9a}
.pc-sup-menu.left{right:auto;left:0;z-index:30}
.pc-page{flex:1;min-width:0;display:flex;flex-direction:column}
.pc-page-head{flex:none;display:flex;align-items:center;gap:12px;padding:16px 18px 12px 24px}
.pc-page-title{margin:0;font-size:20px;font-weight:700;line-height:1.25;color:var(--pc-strong)}
.pc-app .pc-modal-body{padding:8px 14px 24px 24px;scrollbar-gutter:stable}
.pc-app .pc-root{padding:0}
.pc-app .pc-modal-body,.pc-sheet,.pc-pal-list{scrollbar-width:thin;scrollbar-color:var(--pc-line) transparent}
.pc-settings{display:grid;gap:20px;grid-template-columns:minmax(0,1fr);max-width:760px;--pc-sheet:color-mix(in srgb,#fff 5%,var(--pc-bg))}
.theme-light .pc-settings{--pc-sheet:color-mix(in srgb,#fff 60%,var(--pc-bg))}
/* a section: its title on the page, its card lifted from it; the title stays in view while its section scrolls */
.pc-setsec{display:flex;flex-direction:column;min-width:0}
.pc-setsec>.pc-group{flex:1}
.pc-set-h{position:sticky;top:-8px;z-index:2;display:flex;align-items:center;gap:10px;height:44px;background:var(--pc-bg);color:var(--pc-strong);font-size:16px;font-weight:700}
.pc-set-h .pc-ico{display:grid;place-items:center;width:28px;height:28px;border-radius:8px;color:var(--pc-accent);background:color-mix(in srgb,var(--pc-accent) 16%,transparent)}
.pc-settings .pc-group{background:var(--pc-sheet)}
.theme-light .pc-settings .pc-seg button.on{background:var(--pc-sheet)}
.pc-settings .pc-row{scroll-margin-top:52px}
/* options hang from their setting: indented, no line between them */
.pc-settings .pc-group .pc-row.sub{padding-left:32px;background:none;border-top-color:transparent}
/* one height for every control and one for every row, one width per kind of control */
.pc-settings .pc-row :is(.pc-input,.pc-select,.pc-num){height:32px;box-sizing:border-box}
.pc-settings .pc-row :is(.pc-select,.pc-input[readonly]){width:168px}
.pc-settings .pc-num .pc-input{height:100%}
.pc-settings .pc-row{min-height:58px}
.pc-settings .pc-group-note{font-size:12px}
.pc-tag{max-width:100%;box-sizing:border-box;min-width:0}
.pc-tag>.pc-cut{min-width:0}
:is(.pc-settings,.pc-tag) .pc-cut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pc-settings .pc-row.clickable>.pc-ico:last-child{margin-right:-5px} /* the drawing of the arrow, not its box, ends on the edge of the controls */
.pc-settings .pc-group-b>:empty{display:none}
.pc-settings.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);max-width:none}
.pc-setcol{display:flex;flex-direction:column;gap:14px;min-width:0}
.pc-row.clickable{cursor:pointer;transition:background var(--pc-dur) var(--pc-ease)}
.pc-row.clickable:hover{background:var(--pc-hover)}
.pc-row.clickable:focus-visible{outline-offset:-2px!important}
.pc-row.flash,.pc-setsec.flash .pc-group{animation:pc-flash 1.6s ease}
.pc-sup-menu.left .pc-menu-note{width:230px}
/* preview under the title bar button */
.pc-peek{position:fixed;z-index:10000;width:min(340px,calc(100vw - 16px));padding-top:6px;-webkit-app-region:no-drag;animation:pc-in .12s ease}
.pc-peek.still{animation:none}
.pc-peek-box{display:flex;flex-direction:column;gap:12px;padding:14px;border:1px solid var(--pc-line);border-radius:12px;background:var(--pc-float);color:var(--pc-text);box-shadow:0 18px 40px rgba(0,0,0,.45)}
.pc-stackbox>:empty{display:none}
.pc-peek-row{display:flex;align-items:center;gap:10px}
.pc-peek-row>:last-child{flex:none;margin-left:0}
.pc-peek-row>.pc-mini-stack,.pc-peek-ico{width:46px}
.pc-peek-ico{flex:none;display:flex;padding-left:6px;box-sizing:border-box;color:var(--text-muted,#949ba4)}
.pc-peek .pc-avatar{width:28px;height:28px;font-size:12px}
.pc-peek .pc-mini-stack .pc-avatar{outline-color:var(--pc-float)}
.pc-peek-foot{display:flex;flex-wrap:wrap;gap:8px;padding-top:12px;border-top:1px solid var(--pc-edge)}
.pc-peek :focus-visible{outline:2px solid var(--pc-accent);outline-offset:2px}
@keyframes pc-flash{0%,60%{background:color-mix(in srgb,var(--pc-accent) 22%,transparent)}}
/* one-line rows of Following */
.pc-frow{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;min-height:56px;box-sizing:border-box;padding:8px 14px;cursor:pointer;transition:background var(--pc-dur) var(--pc-ease)}
.pc-frow:hover,.pc-rec.clickable:hover{background:var(--pc-hover)}
.pc-frow.sel,.pc-frow.sel:hover{background:color-mix(in srgb,var(--pc-accent) 18%,transparent)}
.pc-frow:focus-visible{outline-offset:-2px!important}
.pc-frow.off>:not(.pc-frow-tog){opacity:.5}
.pc-frow-hour{margin-right:4px;font-size:13px;font-weight:700;color:var(--pc-strong);font-variant-numeric:tabular-nums}
.pc-bell.on{color:var(--pc-accent)}
.pc-bell.on svg{fill:currentColor}
.pc-chan-rows{margin:0 -12px;border-top:1px solid var(--pc-edge)}
.pc-chan-rows:last-child{margin-bottom:-12px}
.pc-chan-rows .pc-frow{padding-left:12px;padding-right:12px}
.pc-chan>.pc-chan-who .pc-badge,.pc-chan>.pc-sub .pc-badge{margin-left:0}
.pc-fold .pc-count{font-size:11px;text-transform:none;letter-spacing:0}
.pc-chan-rows>*+*{border-top:1px solid var(--pc-edge)}
.pc-chan-rows:not(:last-child){border-bottom:1px solid var(--pc-edge)}
.pc-chan{overflow:hidden}
.pc-frow-title{display:flex;align-items:center;gap:6px;min-width:0;font-size:14px;font-weight:600;color:var(--pc-strong)}
.pc-frow-title>span:not(.pc-ico):not(.pc-badge){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-frow-title .pc-badge{flex:none;margin-left:2px}
.pc-frow-dot{flex:none;width:8px;height:8px;border-radius:50%}
.pc-frow-tag{color:var(--status-warning,#f0b232)}
.pc-frow-meta{font-size:12px;color:var(--text-muted,#949ba4);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-frow-meta.live{color:var(--status-positive,#23a55a)}
.theme-light .pc-frow-meta.live{color:#146c37}
.theme-light .pc-frow-tag{color:#8a5a00}
.pc-frow-tog{display:flex;align-items:center;gap:4px}
.pc-frow .pc-avatar.pc-guild{width:36px!important;height:36px!important}
.pc-frow>.pc-avatar{width:36px!important;height:36px!important}
.pc-frow>.pc-avatar.live{box-shadow:0 0 0 2px var(--pc-card),0 0 0 4px var(--status-positive,#23a55a)}
.pc-av-btn.on .pc-avatar{box-shadow:0 0 0 2px var(--pc-card),0 0 0 4px var(--status-positive,#23a55a)}
.pc-rec{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;align-items:baseline;padding:10px 14px}
.pc-rec b{font-size:14px;color:var(--pc-strong)}
.pc-rec .pc-mv-ab{grid-column:1/-1}
.pc-rec.clickable{cursor:pointer;grid-template-columns:minmax(0,1fr) auto 14px}
.pc-rec.clickable>.pc-ico{grid-area:1/3/3/4;align-self:center}
.pc-rec.clickable .pc-mv-ab{grid-column:1/3}
.pc-link{display:block;max-width:100%;padding:0;border:0;background:transparent;font-size:14px;font-weight:600;color:var(--pc-strong);text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.pc-link:hover{text-decoration:underline}
/* side panel */
.pc-seg.wide{align-self:stretch}
.pc-seg.wide button{flex:1;padding:5px 4px}
.pc-sheet .pc-row{padding:11px 14px}
.pc-stackrow{flex-direction:column;align-items:stretch!important;gap:8px}
.pc-stackbox{display:flex;flex-direction:column;gap:8px}
.pc-sheet .pc-group{overflow:visible}
.pc-sheet .pc-sub .pc-select{flex:1;min-width:0}
.pc-note{width:100%;box-sizing:border-box;font-size:13px;padding:9px 12px}
.pc-member{padding:0 6px 0 0}
.pc-member .plain{gap:8px;padding:3px;font-size:13px}
.pc-member .plain:last-child{padding-right:6px}
.pc-x{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--text-muted,#949ba4);cursor:pointer}
.pc-x:hover,.pc-x:focus-visible{color:#fff;background:var(--status-danger,#da373c)}
.pc-swatches{gap:8px}
.pc-swatch{width:20px;height:20px}
.pc-swatch.none{background:linear-gradient(135deg,transparent 46%,var(--status-danger,#da373c) 46% 54%,transparent 54%),var(--pc-line)}
.pc-swatch.on{border-color:var(--pc-strong)}
/* search */
.pc-tour{position:absolute;inset:0;z-index:50;overflow:hidden}
.pc-tour.plain{background:rgba(0,0,0,.6)}
.pc-tour.plain .pc-tour-light{display:none}
.pc-tour-light{position:absolute;box-sizing:border-box;border:2px solid var(--pc-accent);border-radius:12px;box-shadow:0 0 0 9999px rgba(0,0,0,.6);transition:left .25s var(--pc-ease),top .25s var(--pc-ease),width .25s var(--pc-ease),height .25s var(--pc-ease)}
.pc-tour-card{position:absolute;box-sizing:border-box;width:min(340px,calc(100% - 24px));display:flex;flex-direction:column;gap:10px;padding:16px;border:1px solid var(--pc-line);border-radius:14px;background:var(--pc-float);box-shadow:0 24px 64px rgba(0,0,0,.5);transition:left .25s var(--pc-ease),top .25s var(--pc-ease)}
.pc-tour-bar{display:flex;gap:4px}
.pc-tour-bar i{flex:1;height:3px;border-radius:2px;background:var(--pc-line)}
.pc-tour-bar i.on{background:var(--pc-accent)}
.pc-tour-say{display:flex;flex-direction:column;gap:8px}
.pc-tour-title{margin:0;font-size:16px;font-weight:700;line-height:1.3;color:var(--pc-strong)}
.pc-tour-text{margin:0;font-size:14px;line-height:1.45;color:var(--pc-text)}
.pc-tour-tip{display:flex;gap:8px;padding:8px 10px;border-radius:8px;background:color-mix(in srgb,var(--pc-accent) 12%,transparent);font-size:12px;line-height:1.4;color:var(--pc-text)}
.pc-tour-tip svg{flex:none;color:var(--pc-accent)}
.pc-tour-foot{display:flex;align-items:center;gap:8px;margin-top:2px}
.pc-nw{display:flex;flex-direction:column;gap:12px}
.pc-app .pc-nw-top{position:sticky;top:-16px;z-index:3;gap:2px;flex-wrap:wrap;padding:8px 0;background:var(--pc-bg)}
.pc-nw-top .pc-fchip{padding:5px 10px}
.pc-nw-upd{margin-bottom:4px}
.pc-nw-upd.has{border-color:color-mix(in srgb,var(--pc-accent) 60%,transparent);background:color-mix(in srgb,var(--pc-accent) 8%,transparent)}
.pc-nw-updh{display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:12px;padding:12px 14px}
.pc-nw-updh .pc-nw-say{padding:0}
.pc-nw-upd.has .pc-nw-title{font-size:16px;font-weight:700}
.pc-nw-err{padding:0 14px 12px 54px;font-size:13px;color:var(--status-danger,#f23f43);overflow-wrap:anywhere}
.pc-nw-new{padding:0 14px 12px 54px;font-size:13px;line-height:1.5;color:var(--pc-text)}
.pc-nw-new b{font-size:12px;font-weight:600;color:var(--text-muted,#949ba4)}
.pc-nw-new ul{margin:4px 0 0;padding-left:18px;list-style:disc}
.pc-nw-auto{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 14px 8px 54px;border-top:1px solid var(--pc-edge);font-size:12px;color:var(--text-muted,#949ba4)}
.pc-nw-feed{display:flex;flex-direction:column;gap:24px}
.pc-nw-rel{display:grid;grid-template-columns:92px minmax(0,1fr);gap:16px;align-items:start}
.pc-nw-side{position:sticky;top:40px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding-top:12px;font-size:12px;color:var(--text-muted,#949ba4)}
.pc-nw-side h2{margin:0;font-size:16px;font-weight:700;line-height:1.25;color:var(--pc-strong);font-variant-numeric:tabular-nums}
.pc-nw-side .pc-badge{margin:4px 0 0}
.pc-nw-rel.flash .pc-group{animation:pc-flash 1.6s ease}
.pc-nw-item{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:12px;align-items:start;padding:12px 14px}
.pc-nw-item+.pc-nw-item{border-top:1px solid var(--pc-edge)}
.pc-nw-item>.pc-ico{align-self:center;color:var(--pc-icon)}
.pc-nw-ic{display:grid;place-items:center;width:28px;height:28px;border-radius:8px;color:var(--pc-accent);background:color-mix(in srgb,var(--pc-accent) 16%,transparent)}
.pc-nw-say{display:flex;flex-direction:column;gap:3px;min-width:0;padding-top:4px;overflow-wrap:anywhere}
.pc-nw-title{font-size:14px;font-weight:500;line-height:1.4;color:var(--pc-strong)}
.pc-nw-text{font-size:13px;line-height:1.5;color:var(--text-muted,#949ba4)}
.pc-nw-index{display:flex;flex-direction:column;gap:1px}
.pc-nw-day{padding:8px 10px 4px;font-size:12px;color:var(--text-muted,#949ba4)}
.pc-nw-day:first-child{padding-top:0}
.pc-nw-go{display:grid;grid-template-columns:56px minmax(0,1fr) 20px;align-items:center;gap:8px;width:100%;height:32px;padding:0 10px;border:0;border-radius:8px;background:transparent;color:var(--text-muted,#949ba4);font-family:inherit;font-size:12px;text-align:left;cursor:pointer;transition:background var(--pc-dur) var(--pc-ease)}
.pc-nw-go b{font-size:13px;font-weight:600;color:var(--pc-text);font-variant-numeric:tabular-nums}
.pc-nw-go span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-nw-go i{font-style:normal;text-align:right}
.pc-nw-go i.new{color:var(--pc-accent);font-weight:700}
.pc-nw-go i.new:empty::after{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--pc-accent)}
.pc-nw-go:hover{background:var(--pc-hover)}
.pc-nw-go.on{background:color-mix(in srgb,var(--pc-accent) 18%,transparent);color:var(--pc-strong)}
.pc-nw-go.on b{color:var(--pc-strong)}
.pc-nav-n.new{background:var(--pc-accent);color:var(--pc-on-accent,#fff)}
.pc-pal-back{position:absolute;inset:0;z-index:40;display:flex;justify-content:center;align-items:flex-start;padding-top:72px;background:rgba(0,0,0,.5);animation:pc-fade .12s ease}
.pc-pal{display:flex;flex-direction:column;width:min(560px,90%);max-height:min(520px,75%);overflow:hidden;border:1px solid var(--pc-line);border-radius:14px;background:var(--pc-float);box-shadow:0 24px 64px rgba(0,0,0,.5)}
.pc-pal-top{flex:none;display:flex;align-items:center;gap:10px;padding:0 16px;border-bottom:1px solid var(--pc-edge);color:var(--text-muted,#949ba4)}
.pc-pal-in{flex:1;height:50px;border:0;background:transparent;color:var(--pc-strong);font-size:15px;outline:none!important}
.pc-pal-list{flex:1;min-height:0;overflow-y:auto;padding:4px 0 8px}
.pc-pal-lead{flex:none;display:flex;justify-content:center;width:28px;color:var(--text-muted,#949ba4)}
.pc-pal-lead .pc-avatar{width:26px!important;height:26px!important}
.pc-pal-foot{flex:none;padding:8px 16px;border-top:1px solid var(--pc-edge);font-size:12px;color:var(--text-muted,#949ba4)}
/* appearance settings */
.dense .pc-frow{min-height:44px;padding:4px 14px}
.dense .pc-chan-top .pc-avatar{width:28px!important;height:28px!important}
.dense .pc-frow>.pc-avatar,.dense .pc-frow .pc-avatar.pc-guild{width:28px!important;height:28px!important}
.dense .pc-group .pc-row{padding-top:7px;padding-bottom:7px;min-height:42px}
.dense .pc-settings .pc-row{min-height:50px}
.dense .pc-chan{padding:8px 12px}
.dense .pc-kpi{padding:10px 14px}
.dense .pc-kpi b{font-size:20px}
.dense .pc-live,.dense .pc-around{gap:14px}
.dense .pc-nav-i{min-height:30px}
.still *,.still *::after{animation:none!important;transition:none!important}
@media (max-width:1180px){.pc-stats .pc-kpis.four{grid-template-columns:1fr 1fr}.pc-app .pc-filters{flex-wrap:wrap}}
@media (max-width:1000px){.pc-side{width:184px}.pc-app .pc-modal-body{padding:8px 6px 20px 16px}.pc-page-head{padding:16px 12px 12px 16px}.pc-app .pc-filters{flex-wrap:wrap}.pc-dock{display:none}}
@keyframes pc-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
`;

// tiny DOM builder
const h = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "style") e.style.cssText = v;
    else if (k === "role" || k.startsWith("aria-")) e.setAttribute(k, v); // not DOM properties: assigning them would do nothing
    else e[k] = v;
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
};

/** A game with its icon, on one line. */
const gameLine = (text) => h("div", { class: "pc-gameline", title: text }, icon("game", 13), h("span", { textContent: text }));

// Shared title bar toolbar: every molotovah plugin adds its button here, so the buttons sit side by side
const getToolbar = () => {
  let bar = document.getElementById("molotovah-toolbar");
  if (!bar) { bar = h("div", { id: "molotovah-toolbar" }); document.body.append(bar); }
  return bar;
};
const releaseToolbar = () => {
  const bar = document.getElementById("molotovah-toolbar");
  if (bar && !bar.children.length) bar.remove();
};

const RADAR_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l5.5-4.5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="17.5" cy="7.5" r="1.1" fill="currentColor"/></svg>';

// Inline line icons (24x24 grid, 2px stroke): they follow the text colour
// ───────────────────────── changelog ─────────────────────────

const PATREON_URL = "https://www.patreon.com/molotovah";
const PAYPAL_URL = "https://paypal.me/molotovah";
const REPO_URL = "https://github.com/molotovah/BetterDiscordAddons";
// ── problem reports: plain facts for the author, never a name, an ID, a server or a message ──
const LOG_MAX = 120, ERRORS_MAX = 20;
const ISSUE_URL_MAX = 6500; // GitHub refuses addresses over about 8000 characters
// the only settings a report may hold; followed people, channels, squads and notes are counted, never listed
const REPORT_KEYS = {
  alert: ["mode", "skipOwnChannel", "skipDnd", "cooldown", "batchSecs", "toastSecs", "toastPos", "quietOn", "quietWeekend", "quietAction", "focusGame", "focusVoice", "focusAction", "recap", "absenceOn", "digest"],
  sound: ["mode", "sound", "soundSource", "volume", "quietAction", "focusAction"],
  look: ["toastPos", "density", "motion", "showButton", "showCount", "btnPeek"],
  action: ["mode", "hotkeyOn", "toastSecs"],
  stats: ["habitLearn", "habitUnusual", "absenceOn", "absenceDays", "digest", "digestHour", "syncOn", "syncFollows", "syncPrefs", "syncStats"],
};
const REPORT_KINDS = { alert: "Alerts", sound: "Sound", look: "Display", action: "Join or message", stats: "Statistics", other: "Other", idea: "Idea" };
// events worth reading for each kind of problem; errors are always kept
const REPORT_AREAS = { alert: ["app", "alert", "sound"], sound: ["app", "sound"], look: ["app"], action: ["app", "action"], stats: ["app"], other: ["app", "alert", "sound", "action"] };

/** Error text without anything personal: quoted values, links, addresses, file paths, long numbers and known names are masked. */
const scrub = (text, names = []) => {
  let s = String(text ?? "").replace(/(reading|setting) '([A-Za-z_$][\w$]{0,30})'/g, "$1 $2"); // a property name helps and is code, not data
  s = s.replace(/["'`\u201c\u00ab].*["'`\u201d\u00bb]/gs, "<text>")
    .replace(/\b[a-z][\w+.-]*:\/\/\S+/gi, "<url>")
    .replace(/\S+@\S+/g, "<address>")
    .replace(/\b[a-z]:\\.*/gi, "<path>")
    .replace(/(?:\/[^\s/]+){2,}/g, "<path>")
    .replace(/\d{5,}/g, "<id>");
  for (const n of names) s = s.replaceAll(n, "<name>");
  return s.replace(/\s+/g, " ").slice(0, 160);
};
/** Where an error happened in this file, as "function:line". Other files are left out: their paths can hold the Windows user name. */
const frames = (e) => [...String(e?.stack ?? "").matchAll(/at (?:async )?(?:new )?([\w$.<>]*)[^\n]*VoiceRadar\.plugin\.js:(\d+):\d+/g)].slice(0, 4).map((m) => `${m[1].replace(/^VoiceRadar\./, "") || "?"}:${m[2]}`).join(" < ");

const CHANGELOG = [ // t: n new, i improved, f fixed. Release notes show only user-facing new features ("n"); keep app chrome (About, Support, release notes) as "i".
  // A new feature ends with its topic (NEWS_TOPICS). "Title: details" or "Title. Details" is shown as a title and its text
  { v: "0.54.0", d: "2026-12-29", c: [
    ["n", "Who is there: an alert names the people already in the channel and follows who comes and goes. The eye shows the channel without joining it, and the alert then stays so that you can still join", "Qui est là : une alerte nomme les personnes déjà dans le salon et suit les arrivées et les départs. L'œil affiche le salon sans le rejoindre, et l'alerte reste ensuite pour que tu puisses encore rejoindre", "alerts"],
    ["i", "Alerts: Message is now an icon beside the eye, on live alerts too", "Alertes : Message est maintenant une icône à côté de l'œil, aussi sur les alertes de direct"]] },
  { v: "0.53.0", d: "2026-12-29", c: [
    ["n", "Live alerts: be told when someone shares their screen in voice, with View to go and see. Turn it on in their panel; off at first", "Alertes de direct : sois prévenu quand quelqu'un partage son écran en vocal, avec Voir pour aller regarder. À activer dans sa fiche ; désactivé au départ", "alerts"],
    ["n", "Really available: see who is live, muted, deafened, in the AFK channel or on their own for 10 minutes, on the Radar page and in the panels", "Vraiment disponible : vois qui est en direct, micro ou casque coupé, dans le salon AFK ou sans personne depuis 10 minutes, sur la page Radar et dans les fiches", "radar"]] },
  { v: "0.52.0", d: "2026-12-29", c: [
    ["n", "View a channel: go and see the voice channel someone is in without joining it. Use the eye on the Radar page, or View in a panel, in the search and in the right-click menu", "Voir un salon : affiche le salon vocal où se trouve quelqu'un, sans le rejoindre. Utilise l'œil sur la page Radar, ou Voir dans une fiche, dans la recherche et dans le menu du clic droit", "radar"],
    ["i", "Right-click menu of a person: Priority is now only in their panel, so that the menu fits without scrolling", "Menu du clic droit d'une personne : Priorité est maintenant seulement dans sa fiche, pour que le menu tienne sans défiler"]] },
  { v: "0.51.0", d: "2026-12-27", c: [
    ["n", "One missing: be told when a squad is one person short, with who is online and a button to message them. Turn it on in the panel of the squad", "Il manque 1 personne : sois prévenu quand il ne manque qu'une personne à un groupe, avec qui est en ligne et un bouton pour lui écrire. À activer dans la fiche du groupe", "squads"],
    ["n", "Best times of a squad: its panel shows the days and hours when enough members are usually there", "Meilleurs moments d'un groupe : sa fiche montre les jours et les heures où assez de membres sont là d'habitude", "squads"]] },
  { v: "0.50.0", d: "2026-12-27", c: [
    ["n", "Games: see what everyone plays, in the list, the panels, the preview and the alerts. A new block shows who is in a game without being in voice", "Jeux : vois à quoi chacun joue, dans la liste, les fiches, l'aperçu et les alertes. Un nouveau bloc montre qui est en jeu sans être en vocal", "radar"],
    ["n", "Game alerts: be told when someone starts a game, or when enough of a squad are on the same one. Choose the games in their panel; off until you turn it on", "Alertes de jeu : sois prévenu quand quelqu'un lance un jeu, ou quand assez de membres d'un groupe sont sur le même. Choisis les jeux dans leur fiche ; désactivé au départ", "alerts"],
    ["i", "Panels of people, channels and squads now start with the same Alerts block; the members, name and colour of a squad follow", "Les fiches des personnes, des salons et des groupes commencent par le même bloc Alertes ; les membres, le nom et la couleur d'un groupe suivent"],
    ["i", "Radar: what happens now stays together at the top, missed alerts come right after", "Radar : ce qui se passe maintenant reste ensemble en haut, les alertes manquées viennent juste après"],
    ["f", "Panels: after adding someone with Enter, the box keeps the keyboard and nothing else is pressed", "Fiches : après un ajout avec Entrée, le champ garde le clavier et rien d'autre n'est activé"]] },
  { v: "0.49.0", d: "2026-12-27", c: [
    ["n", "Sync between PCs: what you follow, your settings and your activity stay the same on all of them, through your OneDrive folder or any shared one. Turn it on in Settings, Data", "Synchronisation entre PC : ce que tu suis, tes réglages et ton activité restent les mêmes partout, par ton dossier OneDrive ou un autre dossier partagé. Active-la dans Réglages, Données", "window"]] },
  { v: "0.48.0", d: "2026-12-24", c: [
    ["n", "Updates from What's new: a card says when a version is available and what it brings, and installs it in one click. It can also install by itself: Settings, About", "Mises à jour depuis Nouveautés : une carte dit quand une version est disponible et ce qu'elle apporte, et l'installe en un clic. Elle peut aussi s'installer toute seule : Réglages, À propos", "window"],
    ["i", "What's new is a page of its own, above Support: every version on one page, a contents list, topics and a search", "Nouveautés a sa propre page, au-dessus de Soutenir : toutes les versions sur une page, un sommaire, des thèmes et une recherche"]] },
  { v: "0.47.0", d: "2026-12-24", c: [
    ["n", "Activity: the map of the week is now a readable table, with a figure in each box. Click a box, a day or a time to see who comes and around what hour", "Activité : la carte de la semaine est maintenant un tableau lisible, avec un chiffre dans chaque case. Clique sur une case, un jour ou une heure pour voir qui vient et vers quelle heure", "activity"],
    ["f", "The map of the week mixed two counts: its bars, its boxes and its title could disagree", "La carte de la semaine mélangeait deux comptages : ses barres, ses cases et son titre pouvaient se contredire"],
    ["i", "Guided tour: always at hand, above Support in the navigation", "Visite guidée : toujours sous la main, au-dessus de Soutenir dans la navigation"]] },
  { v: "0.46.0", d: "2026-12-24", c: [
    ["n", "Guided tour: the essentials in one minute, step by step on the real screens. It opens by itself the first time, and stays in Settings, About", "Visite guidée : l'essentiel en une minute, étape par étape sur les vrais écrans. Elle s'ouvre toute seule la première fois, et reste dans Réglages, À propos", "window"]] },
  { v: "0.45.0", d: "2026-12-25", c: [
    ["i", "Settings: sections stand apart and line up two by two, with a clear title that stays in view while you scroll", "Réglages : les sections se distinguent et s'alignent deux par deux, avec un titre net qui reste visible pendant le défilement"]] },
  { v: "0.44.1", d: "2026-12-25", c: [
    ["f", "Settings: with a wide font, an hour such as 08:00 AM could be cut", "Réglages : avec une police large, une heure comme 08:00 AM pouvait être coupée"]] },
  { v: "0.44.0", d: "2026-12-25", c: [
    ["i", "Settings: how you are told on the left, the plugin on the right, General split into Appearance and Title bar, and every control lined up", "Réglages : ce qui te prévient à gauche, le plugin à droite, Général séparé en Apparence et Barre de titre, et tous les contrôles alignés"]] },
  { v: "0.43.0", d: "2026-12-24", c: [
    ["n", "Activity: the busiest channels and the time spent with you also exist for the last 7 and 30 days (counted from this update on)", "Activité : les salons les plus fréquentés et le temps passé avec toi existent aussi sur 7 et 30 jours (comptés à partir de cette mise à jour)", "activity"]] },
  { v: "0.42.1", d: "2026-12-24", c: [
    ["f", "Activity: in French, the filter of the history could be slightly wider than its column in a narrow window", "Activité : en français, le filtre de l'historique pouvait dépasser un peu de sa colonne dans une fenêtre étroite"]] },
  { v: "0.42.0", d: "2026-12-24", c: [
    ["n", "Point at the radar icon of the title bar to see who is in voice and join them, without opening the window", "Survole l'icône radar de la barre de titre pour voir qui est en vocal et rejoindre, sans ouvrir la fenêtre", "radar"],
    ["n", "Every setting is on one page, in two columns when the window is wide enough", "Tous les réglages tiennent sur une page, sur deux colonnes quand la fenêtre est assez large", "window"],
    ["i", "About is now a block of Settings: release notes, problem report and credits open in the side panel", "À propos devient un bloc des Réglages : journal, signalement et crédits s'ouvrent dans le panneau latéral"],
    ["i", "Everything that holds alerts back is in Quiet & focus, including your current voice channel", "Tout ce qui retient les alertes est dans Calme et concentration, y compris ton salon vocal actuel"],
    ["f", "Changing the language no longer sends the page back to the top", "Changer de langue ne renvoie plus en haut de la page"]]},
  { v: "0.41.0", d: "2026-12-24", c: [
    ["n", "Activity: Overview, Trends, Habits and History are now one page. Choose 7 days, 30 days or the whole record, and the figures, the chart and the ranking follow", "Activité : Aperçu, Tendances, Habitudes et Historique ne font plus qu'une page. Choisis 7 jours, 30 jours ou tout : les chiffres, le graphique et le classement suivent", "activity"],
    ["n", "The ranking shows who is more or less active than in the period before, next to each name", "Le classement montre qui est plus ou moins actif que sur la période d'avant, à côté de chaque nom", "activity"],
    ["n", "The history is always visible in the right column of Activity, and the panel of a person opens in its place", "L'historique est toujours visible dans la colonne de droite d'Activité, et la fiche d'une personne s'ouvre à sa place", "activity"],
    ["i", "Habits are read in the panel of each person. Someone later than usual is marked in the Radar list", "Les habitudes se lisent dans la fiche de chacun. Une personne plus tardive que d'habitude est signalée dans la liste du Radar"],
    ["i", "Clearing the habits of people you no longer follow moved to Settings, General", "Effacer les habitudes des personnes que tu ne suis plus se fait dans Réglages, Général"]]},
  { v: "0.40.0", d: "2026-12-24", c: [
    ["n", "Radar: Live and Following are now one page. Who is in voice, who is expected and everyone else you follow, in one list with Join, message and a bell for arrival alerts", "Radar : En direct et Suivi ne font plus qu'une page. Qui est en vocal, qui est attendu et tous les autres, dans une seule liste avec Rejoindre, message et une cloche pour l'alerte d'arrivée", "radar"],
    ["n", "The panel of a person, channel or squad stays open next to the list: click another row to switch, nothing to close. Alerts and profile are on one page, without tabs", "La fiche d'une personne, d'un salon ou d'un groupe reste ouverte à côté de la liste : clique une autre ligne pour changer, rien à fermer. Alertes et profil sont sur une même page, sans onglets", "radar"],
    ["n", "One search for everything (Ctrl+K or /): it also finds people and channels you do not follow yet, with a Follow button", "Une seule recherche pour tout (Ctrl+K ou /) : elle trouve aussi les personnes et salons que tu ne suis pas encore, avec un bouton Suivre", "window"],
    ["i", "The leave alert is no longer a button of the list: set it in the panel", "L'alerte de départ n'est plus un bouton de la liste : elle se règle dans la fiche"],
    ["i", "The window is wider when the screen allows it", "La fenêtre est plus large quand l'écran le permet"]]},
  { v: "0.39.0", d: "2026-12-24", c: [
    ["i", "Erasing statistics, habits or history is now in Settings, General, away from the filters", "Effacer les statistiques, les habitudes ou l'historique se fait maintenant dans Réglages, Général, loin des filtres"],
    ["i", "Settings are where you expect them: Do Not Disturb with Quiet & focus, the toast duration next to its position, the Join shortcut in Notifications", "Les réglages sont là où tu les attends : Ne pas déranger avec Calme et concentration, la durée du toast à côté de sa position, le raccourci pour rejoindre dans Notifications"],
    ["i", "The Alerts tab of a person or channel you do not follow has its Follow button", "L'onglet Alertes d'une personne ou d'un salon que tu ne suis pas a son bouton Suivre"],
    ["f", "The content no longer shifts sideways when a scroll bar appears", "Le contenu ne se décale plus quand une barre de défilement apparaît"]]},
  { v: "0.38.1", d: "2026-12-22", c: [
    ["i", "VoiceRadar is now free software under the GPL-3.0 license: you may modify and share it", "VoiceRadar est maintenant un logiciel libre sous licence GPL-3.0 : tu peux le modifier et le partager"]]},
  { v: "0.38.0", d: "2026-12-22", c: [
    ["n", "Activity: one click per row. A row opens the person, channel, squad or summary it is about, with an arrow at its end, on every page", "Activité : un seul clic par ligne. Une ligne ouvre la personne, le salon, le groupe ou le résumé dont elle parle, avec une flèche au bout, sur toutes les pages", "activity"],
    ["n", "Overview: a With you view ranks who you spend time with and where you meet", "Aperçu : une vue Avec toi classe les personnes avec qui tu passes du temps et les salons où vous vous retrouvez", "activity"],
    ["i", "History offers Join only while the person is still in the channel", "L'historique ne propose Rejoindre que si la personne est encore dans le salon"],
    ["i", "Learn habits and Flag unusual times are now in Settings, Smart alerts", "Apprendre les habitudes et Signaler les horaires inhabituels sont maintenant dans Réglages, Alertes intelligentes"],
    ["f", "Rankings by joins no longer count leaves, and the more or less active lists of Trends follow the Joins or Duration choice", "Les classements par connexions ne comptent plus les déconnexions, et les listes plus ou moins actives des Tendances suivent le choix Connexions ou Durée"],
    ["f", "Forgetting the habits of one person asks for a second click", "Oublier les habitudes d'une personne demande un deuxième clic"]]},
  { v: "0.37.0", d: "2026-12-22", c: [
    ["n", "Redesigned right-click menus: joining, alerts, squads and the card always come in the same order, and the VoiceRadar line says where the person is and whether you follow them", "Menus du clic droit repensés : rejoindre, alertes, groupes et fiche sont toujours dans le même ordre, et la ligne VoiceRadar dit où est la personne et si tu la suis", "window"],
    ["n", "Right-click a voice channel to join it muted, or to be told when there is room if it is full", "Clic droit sur un salon vocal pour le rejoindre muet, ou pour être prévenu quand une place se libère s'il est complet", "window"],
    ["i", "The exceptions of a filtered channel are no longer repeated in every person's menu: set them in the channel's panel, under Alerts", "Les exceptions d'un salon filtré ne sont plus répétées dans le menu de chaque personne : elles se règlent dans le panneau du salon, sous Alertes"],
    ["f", "Ticking an alert for someone you did not follow yet no longer risks breaking the open menu", "Cocher une alerte pour quelqu'un que tu ne suivais pas encore ne risque plus de casser le menu ouvert"],
    ["f", "Turning both alerts off from the right-click menu no longer erases the sound, colour, hours or priority you had set", "Couper les deux alertes depuis le menu du clic droit n'efface plus le son, la couleur, les horaires ou la priorité que tu avais réglés"]]},
  { v: "0.36.0", d: "2026-12-22", c: [
    ["n", "Live: click \"+3 others\" on a channel to see everyone inside, in a compact list with the people you follow first and a search for crowded channels", "En direct : clique sur \"+3 autres\" dans un salon pour voir toutes les personnes présentes, dans une liste compacte avec tes suivis en premier et une recherche pour les salons bondés", "radar"],
    ["n", "Redesigned notifications: every alert has the same layout, with what happened, who, and where with the number of people inside", "Notifications repensées : toutes les alertes ont la même présentation, avec ce qui s'est passé, qui, et où avec le nombre de présents", "alerts"],
    ["i", "A channel's panel lists everyone inside instead of the first 20", "Le panneau d'un salon liste toutes les personnes présentes au lieu des 20 premières"],
    ["i", "The radar shows how many more people do not fit on a ring", "Le radar indique combien de personnes ne tiennent pas sur un cercle"],
    ["f", "Leave alerts no longer offer to join the channel, and neither do alerts about the channel you are already in", "Les alertes de départ ne proposent plus de rejoindre le salon, et celles du salon où tu es déjà non plus"]]},
  { v: "0.35.0", d: "2026-12-22", c: [
    ["n", "Report a problem from About: a GitHub issue opens already filled in, with technical details that never hold a name, an ID or a message, and that you can read before sending", "Signale un problème depuis À propos : un ticket GitHub s'ouvre déjà rempli, avec des détails techniques qui ne contiennent jamais de nom, d'ID ni de message, et que tu peux lire avant l'envoi", "window"]]},
  { v: "0.34.0", d: "2026-12-22", c: [
    ["n", "Redesigned window: a navigation on the left puts every page one click away, with no tabs inside tabs", "Fenêtre repensée : une navigation à gauche met chaque page à un clic, sans onglets dans des onglets", "window"],
    ["n", "One side panel for each person, channel and squad, with everything to read and to set in the same place", "Un seul panneau latéral pour chaque personne, salon et groupe, avec tout ce qui se lit et se règle au même endroit", "radar"],
    ["n", "Search everything with Ctrl+K in the window: people, channels, squads, pages, settings and actions", "Recherche globale avec Ctrl+K dans la fenêtre : personnes, salons, groupes, pages, réglages et actions", "window"],
    ["n", "Alerts only at certain hours, for a person, a channel or a squad", "Alertes seulement à certaines heures, pour une personne, un salon ou un groupe", "alerts"],
    ["n", "Full channel? Ask in Live to be told when there is room", "Salon complet ? Demande dans En direct à être prévenu quand une place se libère", "alerts"],
    ["n", "Overview shows your own voice time and records: longest session, busiest day and best streak", "L'Aperçu montre ton propre temps en vocal et les records : plus longue session, journée la plus active et meilleure série", "activity"],
    ["n", "Private notes on people, kept on your PC", "Notes privées sur les personnes, gardées sur ton PC", "radar"],
    ["n", "Appearance settings: accent colour, compact density, animations on or off", "Réglages d'apparence : couleur d'accent, densité compacte, animations activées ou non", "window"],
    ["i", "Following is a list of one-line rows that say where each person is, or when they were last seen", "Suivi est une liste de lignes simples qui disent où est chaque personne, ou quand elle a été vue"],
    ["i", "The backup also holds squads, notes, priorities and colours", "La sauvegarde contient aussi les groupes, les notes, les priorités et les couleurs"]]},
  { v: "0.33.0", d: "2026-12-22", c: [
    ["n", "New Live tab with a real radar: people in voice in the centre, people expected within 2 hours and 12 hours further out, and one card per active channel with who is there, for how long and Join", "Nouvel onglet En direct avec un vrai radar : les personnes en vocal au centre, celles attendues dans les 2 heures puis les 12 heures plus loin, et une carte par salon actif avec qui est là, depuis combien de temps et Rejoindre", "radar"],
    ["n", "Next 12 hours: a timeline of when the people you follow usually arrive", "12 prochaines heures : une frise de l'heure à laquelle les personnes que tu suis arrivent en général", "radar"],
    ["n", "A card for each person, one click on their avatar anywhere: state, figures, when they connect, last 14 days, who they are often with and latest events", "Une fiche par personne, en un clic sur son avatar : état, chiffres, heures de connexion, 14 derniers jours, avec qui elle est souvent et derniers événements", "radar"],
    ["n", "Pause alerts for 30 minutes, 1 hour, 3 hours or until 8:00 from the window, or with a right-click on the radar button. Priority people still get through", "Mets les alertes en pause 30 minutes, 1 heure, 3 heures ou jusqu'à 8:00 depuis la fenêtre, ou d'un clic droit sur le bouton radar. Les personnes prioritaires passent quand même", "alerts"],
    ["n", "Missed alerts: what was held back by a pause, quiet hours, focus or Do Not Disturb is listed in Live, with one recap when alerts come back", "Alertes manquées : ce qui a été retenu par une pause, les heures calmes, la concentration ou Ne pas déranger est listé dans En direct, avec un seul récapitulatif au retour des alertes", "alerts"],
    ["n", "The radar button shows how many people you follow are in voice", "Le bouton radar affiche combien de personnes suivies sont en vocal", "radar"],
    ["n", "Toasts can sit in any corner, show the time left and wait while you point at them", "Les toasts peuvent se placer dans n'importe quel coin, montrent le temps restant et attendent tant que tu les pointes", "alerts"],
    ["i", "New look: larger window, one font everywhere, a status line that says when alerts are held back and why, calmer selected states, cards without side bars", "Nouveau style : fenêtre plus grande, une seule police partout, une ligne d'état qui dit quand les alertes sont retenues et pourquoi, sélections plus sobres, cartes sans barre latérale"],
    ["i", "Resetting statistics or habits asks for a second click, the history keeps 300 events and keys 1 to 5 switch tabs", "Réinitialiser les statistiques ou les habitudes demande un second clic, l'historique garde 300 événements et les touches 1 à 5 changent d'onglet"],
    ["f", "Buttons made of an icon alone are now named for screen readers", "Les boutons sans texte sont maintenant nommés pour les lecteurs d'écran"]]},
  { v: "0.32.4", d: "2026-12-20", c: [
    ["f", "After an update or a reload, the previous copy of the plugin is fully stopped: no leftover window behind the new one, no old look coming back", "Après une mise à jour ou un rechargement, l'ancienne copie du plugin est bien arrêtée : plus de fenêtre fantôme derrière la nouvelle, plus d'ancien style qui revient"]]},
  { v: "0.32.3", d: "2026-12-20", c: [
    ["i", "Activity: a person's details only show what the row does not already say (no second share, no duration that repeats the figure, the shared average only after two sessions)", "Activité : le détail d'une personne ne montre que ce que la ligne ne dit pas déjà (plus de seconde part, plus de durée qui répète le chiffre, la moyenne commune seulement après deux sessions)"],
    ["f", "Text on the accent colour is dark when the accent is light, so buttons and selected tabs stay easy to read with a light accent (Eclipse AMOLED)", "Le texte sur la couleur d'accent passe en sombre quand l'accent est clair : boutons et onglets choisis restent lisibles avec un accent clair (Eclipse AMOLED)"],
    ["f", "Filter counts in Following are no longer faded", "Les compteurs des filtres de Suivi ne sont plus estompés"]]},
  { v: "0.32.2", d: "2026-12-20", c: [
    ["f", "Activity: the details of a person line up with their name, values start on one column in every card and a duration never breaks over two lines", "Activité : le détail d'une personne s'aligne sur son nom, les valeurs partent d'une même colonne dans chaque carte et une durée ne se coupe plus sur deux lignes"]]},
  { v: "0.32.1", d: "2026-12-20", c: [
    ["i", "Faster on big servers: each voice event costs about 25 times less (followed people are looked up in one step, and only the people who moved are checked for time with you)", "Plus rapide sur les gros serveurs : chaque événement vocal coûte environ 25 fois moins (les personnes suivies sont trouvées en une étape, et seules les personnes qui ont bougé sont vérifiées pour le temps avec toi)"]]},
  { v: "0.32.0", d: "2026-12-20", c: [
    ["n", "History is grouped by day (Today, Yesterday, then the date) with a count per day, a filter for joins, leaves or other events, and a page of 20 at a time", "L'historique est groupé par jour (Aujourd'hui, Hier, puis la date) avec un compte par jour, un filtre connexions, déconnexions ou autres, et 20 lignes à la fois", "activity"],
    ["n", "Quick actions where they help: a Message button on every person in History, Join on people in voice and Message on people expected soon in Habits, Message next to See habits in Overview", "Actions rapides là où elles servent : un bouton Message sur chaque personne de l'historique, Rejoindre sur les personnes en vocal et Message sur celles attendues bientôt dans Habitudes, Message à côté de Voir ses habitudes dans l'Aperçu", "activity"],
    ["n", "A click on a person in Trends opens their habits", "Un clic sur une personne dans Tendances ouvre ses habitudes", "activity"],
    ["i", "Clearing the history asks for a second click within 5 seconds", "Vider l'historique demande un second clic dans les 5 secondes"],
    ["i", "Settings: anti-spam delays, sounds and quiet hours are plain rows like every other setting, with their help text shown instead of hidden in a tooltip", "Réglages : délais anti-spam, sons et heures calmes sont des lignes comme les autres réglages, avec leur aide affichée au lieu d'être cachée dans une infobulle"],
    ["i", "The Support bar is hidden in About, which has its own Support view, and a long channel name in the live strip stays on one line", "La barre Soutenir est masquée dans À propos, qui a sa propre vue Soutien, et un long nom de salon dans le bandeau en direct reste sur une ligne"]]},
  { v: "0.31.0", d: "2026-12-20", c: [
    ["n", "Overview has a Weekly rhythm chart: one weekday by hour map with joins per hour on top, per day on the right, the busiest slot named in its title and a colour legend", "L'Aperçu a un graphique Rythme de la semaine : une seule carte jour par heure avec les connexions par heure au-dessus, par jour à droite, le créneau le plus actif nommé dans son titre et une légende de couleurs", "activity"],
    ["n", "Trends can show Days: the last 14 days, the last 7 compared with the 7 before. A record younger than three weeks opens on it", "Tendances peut afficher les Jours : les 14 derniers jours, les 7 derniers comparés aux 7 d'avant. Un historique de moins de trois semaines s'ouvre dessus", "activity"],
    ["n", "Trends chart switches between joins and time in voice, with a dashed average line", "Le graphique Tendances bascule entre connexions et temps en vocal, avec une ligne de moyenne en pointillés", "activity"],
    ["i", "Overview is shorter: four figures (with the average session), the Joins / Duration switch moves to the top row and Time with you uses two columns", "L'Aperçu est plus court : quatre chiffres (avec la session moyenne), la bascule Connexions / Durée passe sur la ligne du haut et Temps avec toi utilise deux colonnes"],
    ["i", "Trends: changes show as green or red chips, the period still running is hatched so a short bar does not look like a drop, and the more or less active lists use the same text sizes as Overview", "Tendances : les écarts s'affichent en pastilles vertes ou rouges, la période en cours est hachurée pour qu'une barre courte ne ressemble pas à une baisse, et les listes plus ou moins actives ont les mêmes tailles de texte que l'Aperçu"]]},
  { v: "0.30.1", d: "2026-12-19", c: [
    ["i", "Following: squad cards line up with the others (title and buttons on the same column), the filter row stays on one line, and the settings of an opened squad share one left edge", "Suivi : les cartes de groupe s'alignent sur les autres (titre et boutons sur la même colonne), la ligne de filtres reste sur une seule ligne, et les réglages d'un groupe ouvert partagent le même bord gauche"]]},
  { v: "0.30.0", d: "2026-12-19", c: [
    ["n", "New Trends tab in Activity: a record kept for up to a year, with joins and time in voice by week or by month, a comparison with the previous period and the people who became more or less active", "Nouvel onglet Tendances dans Activité : un historique conservé jusqu'à un an, avec connexions et temps en vocal par semaine ou par mois, la comparaison avec la période précédente et les personnes devenues plus ou moins actives", "activity"],
    ["n", "Share a squad with a friend: copy its share code, and import a code someone sent you from Following", "Partage un groupe avec un ami : copie son code de partage, et importe depuis Suivi un code qu'on t'a envoyé", "squads"],
    ["n", "Finer forecasts in Habits: why a time is expected (present 5 weeks out of 7), a Later than usual badge when someone has not shown up at their usual hour, and a More or Less active badge from the last 14 days", "Prévisions plus fines dans Habitudes : pourquoi une heure est attendue (présent 5 semaines sur 7), un badge Plus tard que d'habitude quand quelqu'un n'est pas venu à son heure habituelle, et un badge Plus ou Moins active selon les 14 derniers jours", "activity"]]},
  { v: "0.29.1", d: "2026-12-19", c: [
    ["i", "Release notes have no hole between versions: a release without a new feature is folded into the entry before it (for example v0.25.0 to v0.28.0)", "Les notes de version n'ont plus de trou entre les versions : une version sans nouveauté est regroupée avec l'entrée précédente (par exemple v0.25.0 à v0.28.0)"]]},
  { v: "0.29.0", d: "2026-12-19", c: [
    ["n", "A person's row in Following has a See habits button, and a person's card in Habits has an Open in Following button, so you can move between the two in one click", "La ligne d'une personne dans Suivi a un bouton Voir ses habitudes, et sa carte dans Habitudes un bouton Voir dans Suivi : un clic pour passer de l'un à l'autre", "activity"],
    ["i", "Pressing Add with an empty box puts the cursor in the box instead of showing an error", "Appuyer sur Ajouter avec un champ vide place le curseur dans le champ au lieu d'afficher une erreur"]]},
  { v: "0.28.0", d: "2026-12-19", c: [
    ["i", "Following is more compact: filters, search and New squad share one row, the search only shows when the list is long, groups show six cards with a Show all button, and several live channels sit in two columns", "Suivi plus compact : filtres, recherche et Nouveau groupe tiennent sur une ligne, la recherche n'apparaît que si la liste est longue, chaque groupe montre six cartes avec un bouton Tout afficher, et plusieurs salons en vocal s'affichent sur deux colonnes"]]},
  { v: "0.27.0", d: "2026-12-19", c: [
    ["i", "The Support button offers a choice between PayPal and Patreon", "Le bouton Soutenir propose le choix entre PayPal et Patreon"],
    ["i", "Release notes list only the new features of each version", "Les notes de version ne listent plus que les nouveautés de chaque version"]]},
  { v: "0.26.2", d: "2026-12-19", c: [
    ["f", "The alert buttons of a card keep a margin from the card edge", "Les boutons d'alerte d'une carte gardent une marge avec le bord de la carte"]]},
  { v: "0.26.1", d: "2026-12-19", c: [
    ["f", "In a narrow card, the Connections and Disconnections buttons wrap instead of running past the card edge", "Dans une carte étroite, les boutons Connexions et Déconnexions passent à la ligne au lieu de dépasser du bord de la carte"]]},
  { v: "0.26.0", d: "2026-12-19", c: [
    ["i", "Release notes have two buttons that never move, Older and Newer, with a version picker between them to jump to any version", "Les notes de version ont deux boutons qui ne bougent jamais, Plus ancienne et Plus récente, avec un sélecteur de version entre les deux pour aller à n'importe quelle version"],
    ["i", "Release notes redesigned: one column, a tag per change and a kind filter only when a version has several kinds", "Notes de version repensées : une seule colonne, une étiquette par modification et un filtre par type seulement quand une version en compte plusieurs"]]},
  { v: "0.25.1", d: "2026-12-19", c: [
    ["i", "Cleaner alignment in every tab: settings sit in bordered blocks with one text scale, cards have a visible edge in light and dark, section titles share one style, and the history rows line up", "Alignement plus net dans tous les onglets : les réglages sont dans des blocs encadrés avec une seule échelle de texte, les cartes ont un contour visible en clair comme en sombre, les titres de section partagent un même style et les lignes de l'historique s'alignent"]]},
  { v: "0.25.0", d: "2026-12-19", c: [
    ["n", "Time with you now keeps where you were together: the average shared session and the channel where you meet most, per person (counted from this update on)", "Temps avec toi garde maintenant où vous étiez ensemble : la session commune moyenne et le salon où vous vous retrouvez le plus, par personne (compté à partir de cette mise à jour)", "activity"]]},
  { v: "0.24.0", d: "2026-12-19", c: [
    ["i", "In Overview, a person now opens facts that the ranking does not show: share of joins, time in voice, average session, favourite channel and last seen; or, under Time with you, the share of their voice time and of your time together", "Dans Aperçu, une personne ouvre maintenant des informations que le classement n'affiche pas : part des connexions, temps en vocal, session moyenne, salon préféré et dernière connexion ; ou, sous Temps avec toi, la part de son temps en vocal et de ton temps ensemble"],
    ["i", "The weekday and hour map stays in Habits, one click away", "La carte jours et heures reste dans Habitudes, à un clic"]]},
  { v: "0.23.1", d: "2026-12-19", c: [
    ["i", "Habits uses the same text sizes and header as Overview, with chips and cards on one grid and a more readable heatmap", "Habitudes reprend les mêmes tailles de texte et le même en-tête qu'Aperçu, avec chips et cartes sur une même grille et une heatmap plus lisible"]]},
  { v: "0.23.0", d: "2026-12-19", c: [
    ["n", "Habits opens with who is in voice now (where, for how long) and who is expected soon", "Habitudes s'ouvre sur les personnes en vocal (où, depuis combien de temps) et celles attendues bientôt", "activity"],
    ["n", "Each person shows when they were last seen and when they are likely to connect next", "Chaque personne affiche sa dernière connexion et sa prochaine connexion probable", "activity"],
    ["n", "Best times to find people: the slots where several followed people are usually in voice together", "Meilleurs moments pour trouver du monde : les créneaux où plusieurs personnes suivies sont souvent en vocal ensemble", "activity"],
    ["i", "People without enough data are folded under their own heading; the detailed map opens on click", "Les personnes sans assez de données sont repliées sous leur propre titre ; la carte détaillée s'ouvre au clic"]]},
  { v: "0.22.4", d: "2026-12-19", c: [
    ["f", "The word \"null\" no longer shows at the bottom of Habits, and missing names are fetched there too", "Le mot « null » ne s'affiche plus en bas d'Habitudes, et les noms manquants y sont aussi récupérés"]] },
  { v: "0.22.3", d: "2026-12-19", c: [
    ["f", "The \"Time with you\" list in Activity also fetches missing names instead of showing a number", "La liste « Temps avec toi » d'Activité récupère aussi les noms manquants au lieu d'afficher un numéro"]] },
  { v: "0.22.2", d: "2026-12-19", c: [
    ["f", "Names missing from Discord's cache are now really fetched, so no ID is left in Activity", "Les noms absents du cache de Discord sont maintenant bien récupérés, plus aucun numéro ne reste dans Activité"]] },
  { v: "0.22.1", d: "2026-12-19", c: [
    ["f", "People Discord has not loaded no longer show as a number in Activity: their saved name is kept and missing names are fetched", "Les personnes que Discord n'a pas chargées ne s'affichent plus sous forme de numéro dans Activité : leur nom enregistré est conservé et les noms manquants sont récupérés"]] },
  { v: "0.22.0", d: "2026-12-19", c: [
    ["n", "Squads can be priority: their alerts get through quiet hours, focus mode and Do Not Disturb", "Les groupes peuvent être prioritaires : leurs alertes passent malgré les heures calmes, le mode concentration et Ne pas déranger", "squads"],
    ["n", "In Activity, hover a person to see when they are usually connected and click for their weekday and hour map", "Dans Activité, survole une personne pour voir quand elle est en général connectée et clique pour sa carte jours et heures", "activity"],
    ["n", "People you no longer follow get their own collapsed list in Habits, with a button to forget one or all of them", "Les personnes que tu ne suis plus ont leur propre liste repliée dans Habitudes, avec un bouton pour en oublier une ou toutes", "activity"]] },
  { v: "0.21.0", d: "2026-12-19", c: [
    ["n", "Message button on a person's row and on alerts about one person: it opens the private conversation, nothing is sent", "Bouton Message sur la ligne d'une personne et sur les alertes qui la concernent : il ouvre la conversation privée, rien n'est envoyé", "radar"]] },
  { v: "0.20.0", d: "2026-12-19", c: [
    ["n", "Right-click a voice channel to add everyone who is in it to a squad, or to start a new squad with them", "Clic droit sur un salon vocal pour ajouter toutes les personnes présentes à un groupe, ou créer un nouveau groupe avec elles", "squads"]]},
  { v: "0.19.1", d: "2026-12-19", c: [
    ["n", "Move through the suggestions with the arrow keys and add with Enter", "Parcours les suggestions avec les flèches du clavier et ajoute avec Entrée", "window"]]},
  { v: "0.19.0", d: "2026-12-19", c: [
    ["n", "The activity summary now opens as a report: connections compared with the previous period, time in voice, most active people, busiest channels and a chart of the peak hours", "Le résumé d'activité s'ouvre maintenant comme un rapport : connexions comparées à la période précédente, temps en vocal, personnes les plus actives, salons les plus fréquentés et graphique des heures de pointe", "activity"],
    ["n", "The summary notification has a View summary button, and a click on the Windows notification opens it too", "La notification du résumé a un bouton Voir le résumé, et un clic sur la notification Windows l'ouvre aussi", "alerts"],
    ["n", "Preview the summary from Settings at any time", "Aperçu du résumé depuis les réglages à tout moment", "activity"]]},
  { v: "0.18.5", d: "2026-12-18", c: [
    ["i", "Release notes open by themselves after an update", "Les notes de version s'ouvrent d'elles-mêmes après une mise à jour"],
    ["i", "Release notes are browsed by version, with a filter for new, improved and fixed", "Les notes de version se parcourent par version, avec un filtre nouveau, amélioré et corrigé"]]},
  { v: "0.18.4", d: "2026-12-18", c: [
    ["i", "About tab with release notes, support links, credits and the license", "Onglet À propos avec notes de version, liens de soutien, crédits et licence"]]},
  { v: "0.18.0", d: "2026-12-18", c: [
    ["n", "Right-click menu on a member shows live state, with Join and Join muted when they are in voice", "Le menu clic droit d'un membre montre l'état en direct, avec Rejoindre et Rejoindre muet s'il est en vocal", "window"],
    ["n", "Priority, Open in VoiceRadar and Stop following from the member menu", "Priorité, Ouvrir dans VoiceRadar et Arrêter de suivre depuis le menu d'un membre", "window"]]},
  { v: "0.17.0", d: "2026-12-17", c: [
    ["i", "PresenceChecker is now VoiceRadar, your settings are migrated", "PresenceChecker devient VoiceRadar, tes réglages sont repris"],
    ["n", "Search by name or ID in every list and channel field", "Recherche par nom ou ID dans chaque liste et champ de salon", "window"]]},
  { v: "0.16.0", d: "2026-12-17", c: [
    ["n", "Squads can count members per channel or per server", "Les groupes peuvent compter les membres par salon ou par serveur", "squads"],
    ["i", "One-click plugin updates from the update pill", "Mise à jour du plugin en un clic depuis la pastille"]]},
  { v: "0.15.0", d: "2026-12-17", c: [
    ["n", "New interface: one Following list with a live strip, Activity and Settings tabs", "Nouvelle interface : une liste Suivi avec bandeau en direct, onglets Activité et Réglages", "window"]]},
  { v: "0.13.0", d: "2026-12-17", c: [
    ["n", "Voice sessions and durations, priority people, notify once, absence alert", "Sessions et durées en vocal, personnes prioritaires, notifier une fois, alerte d'absence", "alerts"],
    ["i", "Test and stop buttons next to every sound picker", "Boutons Tester et Arrêter à côté de chaque choix de son"]]},
];

const NARROW = "(max-width:1000px)"; // under this width the window has no right column (same value in the style sheet)
const WIDE = "(min-width:1200px)"; // from this width the settings stand in two columns
// topic of a new feature: [icon, the page its line opens]
const NEWS_TOPICS = { radar: ["radar", "live"], alerts: ["bell", "settings", "notif"], activity: ["chart", "activity"], squads: ["users", "live"], window: ["settings"] };
const HELP = { report: "about.nav.report", credits: "about.nav.credits" }; // pages of the About block, shown in the side panel
const ICONS = {
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l5.5-4.5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="17.5" cy="7.5" r="1.1" fill="currentColor"/>',
  game: '<path d="M8 7h8a5 5 0 0 1 4.9 4l1 4.6a2.6 2.6 0 0 1-4.5 2.3L15.5 16h-7l-1.9 1.9a2.6 2.6 0 0 1-4.5-2.3l1-4.6A5 5 0 0 1 8 7z"/><path d="M8.5 10v3.4M6.8 11.7h3.4M15 10.6h.01M17.2 12.8h.01"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a2 2 0 0 0 3.4 0"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z" fill="currentColor"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  settings: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  message: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.8A8 8 0 1 1 21 12z"/>',
  bellOff: '<path d="M8.7 3.7A6 6 0 0 1 18 8c0 3.1.6 5 1.3 6.3M17 17H3s3-1 3-8c0-.6.1-1.2.3-1.7"/><path d="M10.3 20a2 2 0 0 0 3.4 0M3 3l18 18"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',
  users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.3a3.5 3.5 0 0 1 0 6.4M18.5 14.5A6.5 6.5 0 0 1 21.5 20"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  volume: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>',
  moon: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
  sparkles: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.5" r=".6" fill="currentColor"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  gift: '<path d="M4.5 11.5V20h15v-8.5M3 7.5h18v4H3zM12 7.5V20M12 7.5S10.8 3.5 8.4 3.5a2 2 0 0 0 0 4M12 7.5s1.2-4 3.6-4a2 2 0 0 1 0 4"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  heart: '<path d="M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.1-8 11-8 11z"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.3 0 2-.9 2-1.9 0-1.3-1-1.6-1-2.7 0-1 .8-1.7 1.9-1.7H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7z"/><circle cx="7.8" cy="11.5" r="1" fill="currentColor"/><circle cx="11" cy="7.6" r="1" fill="currentColor"/><circle cx="15.6" cy="8.4" r="1" fill="currentColor"/>',
  save: '<path d="M12 3v11M7.5 10 12 14.5 16.5 10M4 16v3.5h16V16"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
};
const icon = (name, size = 16) => h("span", { class: "pc-ico", innerHTML: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] ?? ""}</svg>` });

module.exports = class VoiceRadar {
  constructor() {
    // the plugin was called PresenceChecker before 0.17.0: copy its saved data once
    if (BdApi.Data.load("VoiceRadar", "cfg") == null && BdApi.Data.load("PresenceChecker", "cfg") != null) {
      for (const k of ["cfg", "history", "habits", "stats", "digest"]) {
        const v = BdApi.Data.load("PresenceChecker", k);
        if (v != null) BdApi.Data.save("VoiceRadar", k, v);
      }
    }
    const load = (k) => BdApi.Data.load("VoiceRadar", k);
    const saved = load("cfg") ?? {};
    this.cfg = { ...DEFAULTS, ...saved };
    this.cfg.channels = { ...(saved.channels ?? {}) };
    this.cfg.users = { ...(saved.users ?? {}) };
    this.history = Array.isArray(load("history")) ? load("history") : [];
    this.dirty = new Set();
    this.log = []; // recent events for a problem report, in memory only
    this.seenErrors = new WeakSet();
    this.errors = Array.isArray(load("errors")) ? load("errors") : []; // last errors, kept across restarts
    this.habits = load("habits") ?? { users: {} };
    this.cfg.squads = { ...(saved.squads ?? {}) };
    this.cfg.watchOnce = { ...(saved.watchOnce ?? {}) };
    this.cfg.notes = { ...(saved.notes ?? {}) };
    this.stats = load("stats") ?? this.emptyStats();
    // counters added in 0.12.0 / 0.13.0: stats saved by older versions do not have them
    this.stats.byDay ??= Array(7).fill(0);
    this.stats.time ??= { ms: 0, n: 0 };
    this.stats.together ??= {};
    this.stats.togetherBy ??= {}; // userId -> channelId -> ms spent together there
    this.stats.togetherN ??= {}; // userId -> number of shared sessions
    this.digest = load("digest") ?? null; // stats snapshot taken at the last activity summary
    this.trends = load("trends") ?? { days: {} }; // one small record per day, kept for a year: { "2026-12-19": { j: joins, ms: time in voice, u: { userId: [joins, ms] }, c: { channelId: [joins, ms] }, w: { userId: { channelId: ms with me } } } }
    this.trends.days ??= {};
    this.trends.cs ??= this.dayKey(); // first day with `c` and `w`: they came after `u`, so an older record has days without them
    this.stats.mine ??= {}; // "2026-12-22" -> ms I spent in voice
    this.stats.best ??= null; // longest session seen: { uid, cid, ms, ts }
    this.stats.pairs ??= {}; // "idA|idB" (sorted) -> times one joined a channel where the other was
    this.missed = load("missed") ?? { list: [], recapAt: 0 }; // alerts held back by a pause, quiet hours, focus or Do Not Disturb

    this.loadSync(BdApi.Data.load("VoiceRadarSync", "state")); // in a file of its own: it changes with every event

    // migrate settings from older versions
    if (!load("cfg")) {
      const oldCh = load("channels");
      if (Array.isArray(oldCh)) {
        for (const id of oldCh) this.cfg.channels[id] = this.newChannelRule({ join: true });
      }
      const oldMode = load("mode");
      if (oldMode) this.cfg.mode = oldMode;
      if (load("desktop") === false && !oldMode) this.cfg.mode = "discord";
      const oldSound = load("sound");
      if (typeof oldSound === "boolean") this.cfg.sound = oldSound;
      const oldName = load("soundName");
      if (oldName) this.cfg.soundJoin = oldName;
    }
  }

  emptyStats() {
    return { since: Date.now(), byUser: {}, byChannel: {}, byHour: Array(24).fill(0), byDay: Array(7).fill(0), time: { ms: 0, n: 0 }, together: {}, togetherBy: {}, togetherN: {}, pairs: {}, mine: {}, best: null };
  }

  newChannelRule(extra = {}) {
    return { join: false, leave: false, filterMode: "off", filterUsers: [], minUsers: 0, sound: "", ...extra };
  }

  save() {
    this.trackedIds = null; // followed people or squads may have changed
    this.syncNote();
    this.writeCfg();
  }

  writeCfg() { BdApi.Data.save("VoiceRadar", "cfg", this.cfg); }

  // history and stats change on every matching event: writes are coalesced (flushed on stop)
  saveStats() {
    this.dirty.add("stats");
    this.scheduleFlush();
  }

  saveHistory() {
    this.dirty.add("history");
    this.scheduleFlush();
  }

  scheduleFlush() {
    this.flushTimer ??= setTimeout(() => this.flush(), 2000);
  }

  flush() {
    clearTimeout(this.flushTimer);
    this.flushTimer = null;
    if (this.dirty.delete("sync")) BdApi.Data.save("VoiceRadarSync", "state", this.sync);
    for (const key of this.dirty) BdApi.Data.save("VoiceRadar", key, { stats: this.stats, history: this.history, habits: this.habits, digest: this.digest, trends: this.trends, missed: this.missed, errors: this.errors }[key]);
    this.dirty.clear();
  }

  // ───────────────────────── problem reports ─────────────────────────

  /** Note a technical event. Only fixed words and numbers go in: never pass a name, an ID or a message. */
  trace(area, what) {
    const last = this.log[this.log.length - 1];
    if (last && last.a === area && last.m === what) { last.n++; last.ts = Date.now(); return; }
    this.log.push({ ts: Date.now(), a: area, m: what, n: 1 });
    if (this.log.length > LOG_MAX) this.log.shift();
  }

  /** Log an error in the console and keep a masked copy for a problem report. */
  warn(what, e) {
    console.warn(`[VoiceRadar] ${what}`, e);
    this.noteError(what, e);
  }

  noteError(what, e) {
    if (e && typeof e === "object") { if (this.seenErrors.has(e)) return; this.seenErrors.add(e); }
    const status = Number.isInteger(e?.status) ? ` (status ${e.status})` : "";
    const m = `${what}: ${scrub(e?.name ?? typeof e, this.knownNames())}: ${scrub(e?.message ?? (typeof e === "string" ? e : ""), this.knownNames())}${status}${frames(e) ? ` @ ${frames(e)}` : ""}`;
    const same = this.errors.find((x) => x.m === m && x.v === this.localVersion());
    if (same) { same.n++; same.ts = Date.now(); } else this.errors.push({ ts: Date.now(), v: this.localVersion(), m, n: 1 });
    this.errors = this.errors.sort((a, b) => a.ts - b.ts).slice(-ERRORS_MAX);
    this.dirty.add("errors");
    this.scheduleFlush();
  }

  /** Names to mask in error texts: me, the people, channels and servers the plugin knows. */
  knownNames() {
    const out = new Set(), add = (...x) => { for (const n of x) if (typeof n === "string" && n.trim().length > 2) out.add(n); };
    try {
      const me = this.UserStore?.getCurrentUser?.();
      for (const u of [me, ...Object.keys(this.cfg.users).map((id) => this.UserStore?.getUser?.(id))]) add(u?.username, u?.globalName);
      for (const e of this.history) add(e.name, e.channel, e.guild);
      for (const q of Object.values(this.cfg.squads)) add(q.name);
    } catch {}
    return [...out].sort((a, b) => b.length - a.length);
  }

  /** Run a callback that Discord calls, so that an error in it is noted before Discord handles it. */
  guard(what, fn) {
    return (...args) => { try { return fn(...args); } catch (e) { this.noteError(what, e); throw e; } };
  }

  /** Versions, on one line. */
  reportVersions() {
    const g = globalThis.GLOBAL_ENV ?? {}, n = globalThis.DiscordNative;
    const os = { win32: "Windows", darwin: "macOS", linux: "Linux" }[n?.process?.platform] ?? "unknown system";
    return `VoiceRadar ${this.localVersion()}, BetterDiscord ${BdApi.version ?? "?"}, Discord ${g.RELEASE_CHANNEL ?? "?"} ${g.BUILD_NUMBER ?? ""} (app ${n?.app?.getVersion?.() ?? "?"}), ${os} ${n?.os?.release ?? ""}`.replace(/\s+/g, " ").trim();
  }

  /** Technical details for one kind of problem, as separate parts so that the oldest events can be cut to fit. */
  reportParts(kind) {
    const ago = (ts) => { const m = Math.round((Date.now() - ts) / 60000); return m < 1 ? "now" : m < 60 ? `-${m} min` : m < 2880 ? `-${Math.round(m / 60)} h` : `-${Math.round(m / 1440)} d`; };
    const size = (o) => Object.keys(o ?? {}).length, times = (x) => (x.n > 1 ? ` (x${x.n})` : "");
    const val = (v) => (typeof v === "boolean" ? (v ? "on" : "off") : typeof v === "number" ? String(Math.round(v * 100) / 100) : /^[a-z_]{1,16}$/i.test(v) ? v : "custom");
    const parts = { voiceEvents: this.Dispatcher, users: this.UserStore, channels: this.ChannelStore, servers: this.GuildStore, currentChannel: this.SelectedChannelStore, voiceStates: this.VoiceStateStore, presence: this.PresenceStore,
      language: this.LocaleStore, messages: this.PrivateChannels, joinVoice: this.ChannelActions, navigation: this.Transition, sounds: this.getSoundModule() };
    const missing = Object.keys(parts).filter((k) => !parts[k]);
    const keys = REPORT_KEYS[kind] ?? [...new Set(Object.values(REPORT_KEYS).flat())];
    const c = this.cfg, cls = document.documentElement.classList;
    const head = [
      this.reportVersions(),
      `Discord parts not found: ${missing.join(", ") || "none"}`,
      `Running for ${Math.round((Date.now() - this.startedAt) / 60000)} min, ${this.voiceEvents ?? 0} voice updates received${this.voiceEventAt ? `, last ${ago(this.voiceEventAt)}` : ""}`,
      `Follows ${size(c.users)} people, ${size(c.channels)} channels, ${size(c.squads)} squads. Alerts now: ${this.muteReason() ?? "active"}`,
      `Settings: ${keys.map((k) => `${k}=${val(c[k])}`).join(", ")}`,
    ];
    if (kind === "look" || kind === "other") head.push(`Display: ${cls.contains("theme-light") ? "light" : "dark"}, language ${this.lang()}, window ${innerWidth}x${innerHeight} at ${Math.round(devicePixelRatio * 100)}%, accent ${c.accent ? "custom" : "theme"}, title bar button ${this.button?.isConnected ? "shown" : "absent"}`);
    if (kind === "alert") {
      const rules = [...Object.values(c.users), ...Object.values(c.channels)];
      head.push(`Rules: ${rules.filter((x) => x.join).length} on join, ${rules.filter((x) => x.leave).length} on leave, ${[...rules, ...Object.values(c.squads)].filter((x) => x.game).length} on game, ${rules.filter((x) => x.stream).length} on stream, ${Object.values(c.squads).filter((x) => x.near).length} on one missing, ${rules.filter((x) => x.onlyChannel).length} limited to a channel, ${rules.filter((x) => x.minUsers > 0).length} with a minimum, ${rules.filter((x) => (x.filterMode ?? "off") !== "off").length} filtered`);
      head.push(`Windows notifications: ${globalThis.Notification?.permission ?? "unavailable"}`);
    }
    if (kind === "stats") head.push(`Data: ${this.history.length} history lines, ${size(this.trends.days)} days, habits of ${size(this.habits.users)} people`);
    const areas = REPORT_AREAS[kind] ?? [];
    return {
      head,
      errors: this.errors.map((x) => `${ago(x.ts)} v${x.v} ${x.m}${times(x)}`),
      events: this.log.filter((x) => areas.includes(x.a)).map((x) => `${ago(x.ts)} ${x.a}: ${x.m}${times(x)}`),
    };
  }

  /** The issue for GitHub: address with every field filled in, and the exact technical text it holds. */
  buildIssue({ kind = "alert", what = "", exp = "", log = true } = {}) {
    const clean = (x) => x.trim().replace(/\d{16,}/g, "<id>"); // an ID pasted in the description
    what = clean(what); exp = clean(exp);
    const idea = kind === "idea", first = what.split("\n")[0];
    const title = `[VoiceRadar] ${REPORT_KINDS[kind]}: ${first.length > 70 ? `${first.slice(0, 69)}…` : first}`;
    const p = !idea && log ? this.reportParts(kind) : null;
    const text = () => (p ? [...p.head, "", `Errors:${p.errors.length ? "" : " none"}`, ...p.errors, "", `Events:${p.events.length ? "" : " none"}`, ...p.events].join("\n") : "");
    const url = () => `${REPO_URL}/issues/new?${new URLSearchParams(idea
      ? { template: "feature_request.yml", title, addon: "VoiceRadar (plugin)", idea: what }
      : { template: "voiceradar.yml", title, what: `${REPORT_KINDS[kind]}. ${what}`, expected: exp, version: this.reportVersions(), diag: text() })}`;
    while (p && url().length > ISSUE_URL_MAX && (p.events.length || p.errors.length)) (p.events.length ? p.events : p.errors).shift(); // oldest first
    const full = what; // accents and other alphabets take six characters or more each in an address
    while (url().length > ISSUE_URL_MAX && what.length > 60) what = `${what.slice(0, -40)}…`;
    return { url: url(), cut: what !== full, title, diag: text(), body: [`**${title}**`, full, exp && `**Expected**\n${exp}`, this.reportVersions(), p && `\`\`\`text\n${text()}\n\`\`\``].filter(Boolean).join("\n\n") };
  }

  // ───────────────────────── i18n ─────────────────────────

  lang() {
    if (this.cfg.language !== "auto") return this.cfg.language;
    const loc = this.LocaleStore?.locale ?? document.documentElement.lang ?? navigator.language ?? "en";
    return String(loc).toLowerCase().startsWith("fr") ? "fr" : "en";
  }

  t(key, vars) {
    const s = I18N[this.lang()]?.[key] ?? I18N.en[key] ?? key;
    return s.replace(/\{(\w+)\}/g, (_, k) => vars?.[k] ?? "");
  }

  // ───────────────────────── lifecycle ─────────────────────────

  start() {
    // a reload can leave the previous copy running (its window, its timers, its old CSS written back on every render): stop it first
    const before = window.VoiceRadarLive;
    if (before && before !== this) { try { before.stop(); } catch (e) { console.error("[VoiceRadar] previous copy did not stop", e); } }
    window.VoiceRadarLive = this;
    for (const el of document.querySelectorAll(".pc-modal-back,.pc-toasts")) el.remove(); // windows and toasts left by a copy that is gone
    const { Webpack } = BdApi;
    const isDisp = (m) =>
      m && typeof m.subscribe === "function" && typeof m.unsubscribe === "function" && typeof m.dispatch === "function";
    this.Dispatcher =
      Webpack.getModule(isDisp, { searchExports: true }) ??
      Webpack.getByKeys("subscribe", "dispatch", { searchExports: true }) ??
      Webpack.getStore("UserStore")?._dispatcher;
    if (!this.Dispatcher) {
      this.noteError("start", new Error("FluxDispatcher not found"));
      this.flush();
      BdApi.UI.showToast("VoiceRadar: FluxDispatcher not found", { type: "error" });
      throw new Error("[VoiceRadar] FluxDispatcher not found");
    }
    this.UserStore = Webpack.getStore("UserStore");
    this.ChannelStore = Webpack.getStore("ChannelStore");
    this.GuildStore = Webpack.getStore("GuildStore");
    this.SelectedChannelStore = Webpack.getStore("SelectedChannelStore");
    this.VoiceStateStore = Webpack.getStore("VoiceStateStore");
    this.PresenceStore = Webpack.getStore("PresenceStore");
    this.RelationshipStore = Webpack.getStore("RelationshipStore");
    this.LocaleStore = Webpack.getStore("LocaleStore");
    this.PrivateChannels = Webpack.getModule((m) => typeof m?.ensurePrivateChannel === "function", { searchExports: true });
    this.ChannelActions = Webpack.getModule((m) => typeof m?.selectVoiceChannel === "function", { searchExports: true });
    this.Transition = Webpack.getModule((m) => typeof m?.transitionTo === "function", { searchExports: true }) ?? (() => {
      // recent Discord builds export the router function from a minified module: find it by its log message
      const mod = Webpack.getBySource?.("transitionTo - Transitioning to");
      const fn = mod && Object.values(mod).find((f) => typeof f === "function" && String(f).includes("transitionTo - Transitioning"));
      return fn ? { transitionTo: fn } : undefined;
    })();
    this.soundMod = undefined;
    this.voiceEvents = 0;
    this.voiceEventAt = 0;
    this.trace("app", "started");
    // errors from this plugin that nothing caught (buttons, timers)
    this.onError = (ev) => { const e = ev.error ?? ev.reason; if (String(e?.stack ?? "").includes("VoiceRadar.plugin.js")) this.noteError("uncaught", e); };
    window.addEventListener("error", this.onError);
    window.addEventListener("unhandledrejection", this.onError);

    BdApi.DOM.addStyle("VoiceRadar", CSS);
    this.syncAccentInk();
    this.toastHost = h("div", { class: `pc-toasts ${this.cfg.toastPos}` });
    document.body.append(this.toastHost);

    this.startedAt = Date.now();
    this.lastNotif = new Map(); // "uid|cid|type" -> timestamp
    this.buckets = new Map(); // "cid|type" -> { users: Set, timer }

    // userId -> current voice channelId
    this.current = new Map();
    this.voiceSince = new Map(); // userId -> when they entered voice (null if unknown)
    this.streaming = new Set(); // who shares their screen
    this.streamLeft = new Map(); // userId -> when their last stream stopped
    this.aloneSince = new Map(); // channelId -> since when one person is on their own in it (null if unknown)
    try {
      const all = this.VoiceStateStore?.getAllVoiceStates?.() ?? {};
      for (const users of Object.values(all)) {
        for (const [userId, st] of Object.entries(users)) {
          if (st?.channelId) { this.current.set(userId, st.channelId); this.voiceSince.set(userId, null); } // null: already there when the plugin started
          if (st?.channelId && st.selfStream) this.streaming.add(userId);
        }
      }
      this.trackAlone(new Set(this.current.values()), null);
    } catch (e) {
      this.warn("could not seed voice states", e);
    }

    this.activeSounds = [];
    this.liveListeners = new Set(); // settings panels that want to refresh when someone joins or leaves voice
    this.liveRefresh = () => { this.syncButton(); this.refreshHeader?.(); for (const f of [...this.liveListeners]) f(); };
    this.roomWatch = new Map(); // full channelId -> until when to watch for a free place
    this.mineSince = this.current.has(this.UserStore?.getCurrentUser()?.id) ? Date.now() : 0; // when my own voice session started
    this.seedSquads();
    this.sessions = new Map(); // userId -> { cid, start } for people we watch, to measure voice sessions
    this.togetherSince = new Map(); // userId -> timestamp since they share my voice channel
    this.togetherIn = new Map(); // userId -> the channel we share
    this.syncTogether();
    this.handler = this.guard("voice update", ({ voiceStates }) => {
      if (!voiceStates?.length) return;
      this.voiceEvents += voiceStates.length;
      this.voiceEventAt = Date.now();
      const me = this.UserStore.getCurrentUser()?.id;
      const settling = Date.now() - this.startedAt < 5000; // ignore the initial burst of events
      const changed = new Set(), touched = new Set();
      for (const s of voiceStates ?? []) {
        const uid = s.userId;
        changed.add(uid);
        const prev = this.current.has(uid) ? this.current.get(uid) : s.oldChannelId ?? null;
        const next = s.channelId ?? null;
        if (next) this.current.set(uid, next);
        else this.current.delete(uid);
        if (next && !prev) this.voiceSince.set(uid, Date.now());
        if (!next) {
          this.voiceSince.delete(uid);
          const hu = this.habits.users[uid];
          if (hu && prev && !settling) { hu.lastLeft = Date.now(); this.dirty.add("habits"); this.scheduleFlush(); this.syncDirty = true; } // "last seen"
        }

        if (uid === me && prev !== next) { if (prev) this.bankMine(); if (next) { this.mineSince = Date.now(); this.roomWatch.delete(next); } }
        if (prev !== next) for (const c of [prev, next]) if (c) touched.add(c);
        const wentLive = this.trackStream(uid, !!next && !!s.selfStream);
        if (wentLive && uid !== me && !settling) this.alertStream(uid, next);
        if (uid === me || prev === next) continue;
        if (settling) continue;
        if (prev) this.checkRoom(prev);
        const dur = prev ? this.endSession(uid, prev) : 0;
        if (next) this.startSession(uid, next);
        if (prev) { this.consider(uid, prev, "leave", dur); this.squadLeft(prev); }
        if (next) {
          this.consider(uid, next, "join"); // before learn(): "unusual" compares with what was known until now
          this.squadJoined(uid, next);
          this.checkWatch(uid, next);
          this.learn(uid);
          this.countPairs(uid, next);
        }
      }
      this.trackAlone(touched);
      this.syncTogether(changed);
      this.liveRefresh?.();
    });
    this.Dispatcher.subscribe("VOICE_STATE_UPDATES", this.handler);

    // games: Discord tells about presences in bursts, one look a moment later is enough
    this.gameNow = null; // userId -> game at the last look
    this.gameLeft = new Map(); // "userId|game" or "squadId|game" -> when it was left
    this.squadGames = new Set(); // "squadId|game" already gathered
    this.nearLast = new Map(); // squadId -> when "one missing" was last told
    const look = this.guard("games", () => { this.gameTimer = null; this.checkGames(); });
    this.onPresence = () => { this.gameTimer ??= setTimeout(look, 1500); };
    this.PresenceStore?.addChangeListener?.(this.onPresence);
    this.onPresence();

    this.channelPatch = this.guard("channel menu", (tree, props) => this.patchChannelMenu(tree, props));
    this.userPatch = this.guard("person menu", (tree, props) => this.patchUserMenu(tree, props));
    BdApi.ContextMenu.patch("channel-context", this.channelPatch);
    BdApi.ContextMenu.patch("user-context", this.userPatch);
    this.renderButton();

    // join the latest alert from the keyboard
    this.keyHandler = (e) => {
      if (!this.cfg.hotkeyOn || e.repeat || comboOf(e) !== this.cfg.hotkey) return;
      e.preventDefault();
      e.stopPropagation();
      this.joinLastAlert();
    };
    document.addEventListener("keydown", this.keyHandler, true);

    // look for a newer published version: once shortly after start, then every 6 hours (silent when offline)
    const checkUpdate = () => { if (this.cfg.updateCheck) this.checkPluginUpdate().then(() => this.autoInstall()).catch((e) => this.warn("update check failed", e)); };
    this.updStart = setTimeout(checkUpdate, 15000);
    this.updTimer = setInterval(checkUpdate, 6 * 3600000);

    // several PCs: read what changed on the others now, then with the minute timer; write once more when Discord closes
    if (this.cfg.syncOn) { if (this.sync.gen) this.syncRun(); else this.syncJoin(...SYNC_KINDS); }
    this.onUnload = () => { this.syncLast(); if (this.dirty.size) this.flush(); };
    window.addEventListener("beforeunload", this.onUnload);

    // after an update, show what changed
    const cur = this.localVersion(), prev = this.cfg.lastVersion;
    if (prev !== cur) {
      this.cfg.newsSeen ||= prev || cur; // nothing to catch up on after a first install
      this.cfg.lastVersion = cur;
      this.save();
      if (prev && newer(cur, prev)) this.clTimer = setTimeout(() => {
        if (this.cfg.quietUpdate === cur) BdApi.UI.showToast(this.t("upd.quiet", { version: cur }), { type: "info", timeout: 8000 }); // nobody asked for it just now: no window
        else this.openChangelog();
      }, 5000);
    }

    // absence alerts and activity summaries are checked from time to time
    const tick = () => { this.checkAbsence(); this.checkDigest(); };
    this.tickStart = setTimeout(tick, 30000);
    this.tickTimer = setInterval(tick, 10 * 60000);
    // a pause, quiet hours or focus can end at any minute: refresh the button and send the recap then
    this.minuteTimer = setInterval(() => { this.checkRecap(); this.syncButton(); this.autoInstall(); this.syncRun(); }, 60000);
    this.recapStart = setTimeout(() => this.checkRecap(), 20000);
  }

  /** Where the user is in the window, kept while it is closed. */
  state() { return (this.ui ??= { filter: "all", hiq: "" }); }

  /** Releases with something new, latest first. One without a new feature joins the entry before it, whose `hi` is then the last version it covers. */
  releases() {
    const list = [];
    let hi = null;
    for (const r of CHANGELOG) {
      hi ??= r.v;
      const items = r.c.filter((x) => x[0] === "n");
      if (items.length) { list.push({ v: r.v, d: r.d, hi, items }); hi = null; }
    }
    return list;
  }

  /** New features added since the page was last read. */
  unreadNews() { return this.cfg.newsSeen ? this.releases().filter((r) => newer(r.v, this.cfg.newsSeen)).reduce((n, r) => n + r.items.length, 0) : 0; }

  /** Open the window on what is new in the installed version. */
  openChangelog() {
    Object.assign(this.state(), { newsQ: "", newsT: "all" });
    this.goTab("news");
    BdApi.UI.showToast(this.t("cl.updated", { version: this.localVersion() }), { type: "info" });
  }

  /** Join the voice channel of the latest alert (kept for 30 minutes). */
  joinLastAlert() {
    const a = this.lastAlert;
    if (!a || Date.now() - a.ts > 30 * 60000 || !this.ChannelStore.getChannel(a.cid)) {
      BdApi.UI.showToast(this.t("hotkey.none"), { type: "info" });
      return;
    }
    this.joinChannel(a.cid, true);
    this.lastAlert = null;
  }

  /** Quick access button in the shared title bar toolbar. */
  renderButton() {
    this.closePeek();
    this.button?.remove();
    this.button = null;
    releaseToolbar();
    if (!this.cfg.showButton) return;
    const peek = this.cfg.btnPeek ? {
      "aria-haspopup": "dialog", "aria-expanded": "false",
      onmouseenter: () => { clearTimeout(this.peekTimer); this.peekTimer = setTimeout(() => this.openPeek(), 160); },
      onmouseleave: () => this.closePeek(260),
      onkeydown: (e) => { if (e.key === "ArrowDown") { e.preventDefault(); this.openPeek(); this.peek?.querySelector("button")?.focus(); } },
    } : {};
    this.button = h("button", { class: "pc-bar-btn", ...peek, onclick: () => { this.openSettingsModal(); if (!this.cfg.tourSeen && !this.followsAnything()) this.startTour(); },
      // right-click: pause for an hour, or resume
      oncontextmenu: (e) => { e.preventDefault(); e.stopPropagation(); this.snooze(this.snoozed() ? 0 : Date.now() + 3600000); } });
    this.button.style.order = "2";
    getToolbar().append(this.button);
    this.syncButton();
  }

  /** What the title bar button shows: live counter, paused state, update dot. */
  syncButton() {
    const b = this.button;
    if (!b) return;
    this.drawPeek();
    const upd = this.updateAvailable(), n = this.cfg.showCount ? this.trackedInVoice().length : 0, paused = this.snoozed();
    const state = `${upd}|${n}|${paused}|${this.lang()}|${this.cfg.snoozeUntil}`;
    if (b.dataset.state === state) return; // called for every voice event
    b.dataset.state = state;
    b.classList.toggle("paused", paused);
    const tip = `${upd ? this.t("btn.tipUpdate", { version: upd }) : this.t("btn.tip")} · ${paused ? this.t("pause.btnTipOn", { time: this.clock(this.cfg.snoozeUntil) }) : this.t("pause.btnTip")}`;
    b.title = this.cfg.btnPeek ? "" : tip; // the preview says it already
    b.setAttribute("aria-label", tip);
    b.innerHTML = RADAR_ICON;
    if (n) b.append(h("span", { class: "pc-bar-n", textContent: n > 9 ? "9+" : String(n) }));
    if (upd) b.append(h("span", { class: "pc-bar-dot" }));
  }

  /** Preview under the title bar button: who is in voice, with a Join button, without opening the window. */
  openPeek() {
    if (this.peek || this.modal || !this.button?.isConnected) return;
    this.syncAccentInk();
    const r = this.button.getBoundingClientRect();
    this.peek = h("div", { class: `pc-peek${this.cfg.motion ? "" : " still"}`, role: "dialog", "aria-label": "VoiceRadar",
      onmouseenter: () => clearTimeout(this.peekTimer), onmouseleave: () => this.closePeek(260),
      onfocusout: (e) => { if (e.relatedTarget && !this.peek?.contains(e.relatedTarget)) this.closePeek(260); },
      onkeydown: (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); this.closePeek(); this.button?.focus(); } } }, h("div", { class: "pc-peek-box" }));
    this.peek.style.top = `${r.bottom}px`;
    this.peek.style.right = `${Math.max(8, innerWidth - r.right)}px`;
    this.drawPeek();
    document.body.append(this.peek);
    this.button.setAttribute("aria-expanded", "true");
  }

  /** `delay`: time left to move the pointer from the button to the preview. */
  closePeek(delay = 0) {
    clearTimeout(this.peekTimer);
    if (delay) { this.peekTimer = setTimeout(() => this.closePeek(), delay); return; }
    if (!this.peek) return;
    const p = this.peek;
    this.peek = null;
    p.remove();
    this.button?.setAttribute("aria-expanded", "false");
  }

  drawPeek() {
    if (!this.peek) return;
    const box = this.peek.firstChild, t = this.t.bind(this), CAP = 4;
    const why = this.muteReason(), chans = this.busyChannels(), soon = this.upcoming(12), upd = this.updateAvailable(), missed = this.missed.list.length;
    const mine = this.current.get(this.UserStore?.getCurrentUser()?.id);
    const status = why ? t(`st.${why}`, { time: this.clock(this.cfg.snoozeUntil) }) : this.liveLine();
    const rows = chans.slice(0, CAP).map(([cid, uids]) => {
      const n = Math.max(this.voiceCount(cid), uids.length), max = this.ChannelStore?.getChannel(cid)?.userLimit ?? 0;
      return { cid, uids, where: this.channelWhere(cid), full: max > 0 && n >= max, game: this.gamesLine(uids), meta: [uids.length ? this.formatNames(uids) : "", max ? `${n}/${max}` : n === 1 ? t("live.countOne") : t("live.count", { n })].filter(Boolean).join(" · ") };
    });
    const game = this.byGame(this.trackedPlaying())[0];
    const key = JSON.stringify([status, game?.name, game?.uids, rows, chans.length, soon[0], upd, missed, mine, this.trackedIds.size, this.snoozed(), this.lang()]);
    if (box.dataset.key === key) return; // called for every voice event: nothing is rebuilt under the pointer without a reason
    box.dataset.key = key;
    const all = () => [...box.querySelectorAll("button")], at = all().indexOf(document.activeElement);
    const btn = (label, cls, run, tip = "") => h("button", { class: `pc-btn sm ${cls}`, textContent: label, title: tip, onclick: run });
    const go = (...to) => () => { this.closePeek(); this.goTab(...to); };
    box.replaceChildren(...[
      h("div", { class: `pc-head-status${why ? " held" : ""}`, textContent: status, title: status }),
      ...rows.map(({ cid, uids, where, meta, game: on, full }) => h("div", { class: "pc-peek-row" },
        uids.length ? h("div", { class: "pc-mini-stack" }, uids.slice(0, 2).map((u) => this.avatarOf(u))) : h("span", { class: "pc-peek-ico" }, icon("volume", 16)),
        h("div", { class: "pc-opt-text" }, h("div", { class: "pc-opt-name", textContent: where, title: where }), h("div", { class: "pc-opt-sub", textContent: meta, title: meta }), on ? gameLine(on) : null),
        cid === mine ? h("span", { class: "pc-badge ok", textContent: t("live.here") })
          : full ? h("span", { class: "pc-badge warn", textContent: t("room.full") })
          : btn(t("toast.join"), "", () => { this.closePeek(); this.joinChannel(cid, true); }))),
      chans.length > CAP ? btn(t("list.showAll", { n: chans.length }), "ghost", go("live")) : null,
      chans.length ? null : h("div", { class: "pc-desc", textContent: t("live.none") }),
      game ? h("div", { class: "pc-peek-row" }, h("div", { class: "pc-mini-stack" }, game.uids.slice(0, 2).map((u) => this.avatarOf(u))),
        h("div", { class: "pc-opt-text" }, h("div", { class: "pc-opt-name", textContent: this.formatNames(game.uids), title: this.formatNames(game.uids) }), gameLine(t("game.on", { game: game.name })))) : null,
      soon.length ? h("div", { class: "pc-opt-sub", textContent: t("peek.next", { name: this.userName(soon[0].uid), hour: `${String(soon[0].hour).padStart(2, "0")}:00` }) }) : null,
      h("div", { class: "pc-peek-foot" },
        this.snoozed() ? btn(t("pause.resume"), "ghost", () => this.snooze(0)) : btn(t("peek.pause"), "ghost", () => this.snooze(Date.now() + 3600000)),
        missed ? btn(`${t("missed.title")} (${missed})`, "ghost", go("live")) : null,
        this.trackedIds.size || Object.keys(this.cfg.channels).length ? null : btn(t("live.start"), "", () => { this.closePeek(); this.openSettingsModal("live"); this.openPalette(); }),
        upd ? btn(t("upd.pill", { version: upd }), "ghost", go("news")) : null),
    ].filter(Boolean));
    if (at >= 0) (all()[at] ?? all()[0])?.focus();
  }

  avatarOf(uid) {
    let url = null;
    try { url = this.UserStore.getUser(uid)?.getAvatarURL?.(undefined, 64, false); } catch {}
    return url ? h("img", { class: "pc-avatar", src: url, alt: "" }) : h("div", { class: "pc-avatar pc-initial", textContent: (this.userName(uid) || "?").slice(0, 1).toUpperCase() });
  }

  /** The VoiceRadar window: Radar, Activity and Settings, without going through Settings → Plugins. */
  // text on the accent colour: black or white, whichever reads better (a light accent such as Eclipse's makes white text hard to read)
  syncAccentInk() {
    const own = /^#[0-9a-f]{6}$/i.test(this.cfg.accent) ? this.cfg.accent : "";
    const m = (own || getComputedStyle(document.documentElement).getPropertyValue("--brand-500").trim()).match(/^#([0-9a-f]{6})$/i);
    if (!m) { this.accentInk = null; return BdApi.DOM.removeStyle("VoiceRadar-ink"); }
    const lin = (i) => { const v = parseInt(m[1].slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const L = 0.2126 * lin(0) + 0.7152 * lin(2) + 0.0722 * lin(4);
    const ink = (L + 0.05) / 0.05 > 1.05 / (L + 0.05) ? "#0b0b10" : "#fff";
    const css = `html:root{--pc-on-accent:${ink}${own ? `;--pc-accent:${own}` : ""}}`;
    if (css !== this.accentInk) { this.accentInk = css; BdApi.DOM.removeStyle("VoiceRadar-ink"); BdApi.DOM.addStyle("VoiceRadar-ink", css); } // own sheet: Discord rewrites the style attribute of <html>
  }

  openSettingsModal(tab = this.modalTab ?? "live") {
    if (this.modal) return;
    this.syncAccentInk(); // the accent may have changed since start (theme, server colour)
    const close = () => { this.endTour(); document.removeEventListener("keydown", onKey, true); for (const q of widths) q.removeEventListener("change", onWidth); clearInterval(tick); closeMenus(); this.modal?.remove(); this.modal = this.sheet = this.palette = this.dock = null; this.refreshModal = this.refreshHeader = this.closeModal = null; };
    this.closeModal = close;
    this.closePeek();
    // crossing a width where the layout changes (right column, two columns of settings): the page is laid out again
    const widths = [NARROW, WIDE].map((q) => window.matchMedia(q)), onWidth = () => show(this.modalTab);
    for (const q of widths) q.addEventListener("change", onWidth);
    // every page is one click away: no tabs inside tabs
    const pages = [["live", "radar"], ["activity", "chart"], ["settings", "settings"]];
    const onKey = (e) => {
      if (this.tour && !this.digestModal) return this.tour.key(e);
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName ?? "");
      if (e.key === "Escape") { // closes the top layer only: menu, then person card, then window
        if (openMenu || this.digestModal) return;
        e.preventDefault(); e.stopPropagation();
        if (this.palette) this.closePalette(); else if (this.sheet) this.closeSheet(); else close();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !this.digestModal) { e.preventDefault(); e.stopImmediatePropagation(); this.openPalette(); } // before Discord's own quick switcher
      else if (typing || this.palette || e.ctrlKey || e.altKey || e.metaKey) return;
      else if (e.key === "/") { e.preventDefault(); this.openPalette(); }
      else if (/^[1-3]$/.test(e.key) && this.modal?.contains(e.target)) { e.preventDefault(); show(pages[e.key - 1][0]); }
    };
    // small menu under or above a button: one open at a time, closed by a click elsewhere or Escape
    let openMenu = null;
    const closeMenus = () => openMenu?.();
    const dropdown = (button, items, cls = "") => {
      const menu = h("div", { class: `pc-sup-menu ${cls}`, role: "menu", hidden: true }, items);
      button.setAttribute("aria-haspopup", "menu"); button.setAttribute("aria-expanded", "false");
      const shut = () => { menu.hidden = true; openMenu = null; button.setAttribute("aria-expanded", "false"); document.removeEventListener("mousedown", away, true); document.removeEventListener("keydown", esc, true); };
      const away = (e) => { if (!menu.contains(e.target) && !button.contains(e.target)) shut(); };
      const esc = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); shut(); button.focus(); } };
      button.onclick = () => {
        if (!menu.hidden) return shut();
        closeMenus();
        menu.hidden = false; openMenu = shut; button.setAttribute("aria-expanded", "true");
        document.addEventListener("mousedown", away, true); document.addEventListener("keydown", esc, true);
        menu.querySelector(".pc-sup-item")?.focus();
      };
      menu.onclick = (e) => { if (e.target.closest(".pc-sup-item")) shut(); };
      return h("div", { class: "pc-sup-wrap" }, button, menu);
    };
    const body = h("div", { class: "pc-modal-body" });
    const nav = h("nav", { class: "pc-nav" });
    const pageTitle = h("h1", { class: "pc-page-title" });
    const syncNav = () => {
      for (const b of [nav, supBar].flatMap((e) => [...e.querySelectorAll("button[data-tab]")])) {
        const on = b.dataset.tab === this.modalTab;
        b.classList.toggle("on", on);
        if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
      }
      pageTitle.textContent = this.t(`tab.${this.modalTab}`);
    };
    const show = (id) => {
      this.modalTab = id;
      this.closeSheet();
      this.closePalette();
      this.dock.hidden = id === "settings";
      this.dock.firstChild.scrollTop = 0;
      body.replaceChildren(this.buildPanel({ only: id }));
      body.dataset.page = id;
      body.scrollTop = 0;
      syncNav();
      pill.style.display = this.updateAvailable() && id !== "news" ? "" : "none"; // that page has its own card
    };
    const drawNav = () => {
      nav.replaceChildren(...pages.map(([tab, ic]) => {
        const label = this.t(`tab.${tab}`), b = h("button", { class: "pc-nav-i", title: label, onclick: () => show(tab) }, icon(ic, 18), h("span", { textContent: label }), tab === "live" ? h("b", { class: "pc-nav-n" }) : null);
        b.dataset.tab = tab;
        return b;
      }));
    };
    // one click installs the update: BetterDiscord reloads the plugin once the file is written
    const pill = h("button", { class: "pc-pill", onclick: async () => {
      pill.disabled = true; pill.textContent = this.t("upd.busy");
      try { await this.installPluginUpdate(); }
      catch (err) { BdApi.UI.showToast(this.t("upd.fail", { error: err.message }), { type: "error", timeout: 6000 }); pill.disabled = false; this.refreshModal?.(); }
    } });
    const closeBtn = h("button", { class: "pc-iconbtn", onclick: close }, icon("x", 18));
    const status = h("div", { class: "pc-head-status", role: "status" });
    const pauseSlot = h("div");
    const searchBtn = h("button", { class: "pc-nav-search", onclick: () => this.openPalette() }, icon("search", 16), h("span"), h("kbd", { textContent: "Ctrl K" }));
    let headState = "";
    /** The line under the title (who is around, or why alerts are held back) and the pause menu. */
    this.refreshHeader = () => {
      const why = this.muteReason(), paused = this.snoozed();
      status.textContent = why ? this.t(`st.${why}`, { time: this.clock(this.cfg.snoozeUntil) }) : this.liveLine();
      status.classList.toggle("held", !!why);
      const n = this.trackedInVoice().length, dot = nav.querySelector(".pc-nav-n");
      if (dot) { dot.textContent = n ? String(n) : ""; dot.classList.toggle("missed", this.missed.list.length > 0); }
      const state = `${paused}|${this.lang()}`;
      if (state === headState) return; // an open menu is not rebuilt under the pointer
      headState = state;
      closeMenus();
      const label = this.t(paused ? "pause.resume" : "pause.title");
      const button = h("button", { class: `pc-btn ghost sm pc-pause${paused ? " on" : ""}` }, icon(paused ? "bell" : "bellOff", 14), h("span", { textContent: label }));
      if (paused) { button.onclick = () => this.snooze(0); pauseSlot.replaceChildren(button); return; }
      const until8 = () => { const d = new Date(); if (d.getHours() >= 8) d.setDate(d.getDate() + 1); return d.setHours(8, 0, 0, 0); };
      const item = (key, at) => h("button", { class: "pc-sup-item", role: "menuitem", textContent: this.t(`pause.${key}`), onclick: () => this.snooze(at()) });
      pauseSlot.replaceChildren(dropdown(button, [...[30, 60, 180].map((m) => item(m, () => Date.now() + m * 60000)), item("morning", until8), h("div", { class: "pc-menu-note", textContent: this.t("pause.note") })], "down"));
    };
    // support button at the foot of the navigation
    const supBar = h("div", { class: "pc-nav-foot" });
    const newsBtn = () => {
      const n = this.unreadNews(), label = this.t("tab.news"), upd = this.updateAvailable();
      const b = h("button", { class: "pc-nav-i pc-nav-news", title: upd ? this.t("upd.card", { remote: upd }) : n ? `${label}: ${this.t("cl.unread", { n })}` : label, onclick: () => show("news") }, icon("gift", 18), h("span", { textContent: label }), h("b", { class: "pc-nav-n new", textContent: upd ? this.t("upd.badge") : n ? String(n) : "" }));
      b.dataset.tab = "news";
      return b;
    };
    // relabel everything, e.g. after a language change
    this.refreshModal = () => {
      // the Support button opens a small menu: Patreon or PayPal
      const item = (key, href) => h("a", { class: "pc-sup-item", role: "menuitem", href, target: "_blank", rel: "noreferrer noopener", textContent: this.t(key) });
      supBar.replaceChildren(h("button", { class: "pc-nav-i pc-nav-tour", title: this.t("tour.desc"), onclick: () => this.startTour() }, icon("compass", 18), h("span", { textContent: this.t("tour.name") })), newsBtn(), dropdown(h("button", { class: "pc-nav-i pc-support", title: this.t("sup.bar") }, icon("heart", 18), h("span", { textContent: this.t("sup.barBtn") })), [item("sup.patreon", PATREON_URL), item("sup.paypal", PAYPAL_URL), h("div", { class: "pc-menu-note", textContent: this.t("sup.desc") })], "left"));
      const upd = this.updateAvailable();
      pill.title = upd ? this.t("upd.pillTip") : "";
      pill.textContent = upd ? this.t("upd.pill", { version: upd }) : "";
      closeBtn.title = this.t("toast.close");
      closeBtn.setAttribute("aria-label", closeBtn.title);
      searchBtn.children[1].textContent = this.t("nav.search");
      searchBtn.title = this.t("pal.ph");
      drawNav();
      this.syncLook();
      this.refreshHeader();
      const y = body.dataset.page === this.modalTab ? body.scrollTop : 0;
      show(this.modalTab);
      body.scrollTop = y; // the same page drawn again (language) stays where it was
    };
    // beside the Radar list: the radar itself, covered by the panel of whoever is selected
    this.dock = h("div", { class: "pc-dock", hidden: true }, h("div", { class: "pc-around" }));
    this.modal = h("div", { class: "pc-modal-back", onmousedown: (e) => { if (e.target === this.modal) close(); } },
      h("div", { class: "pc-modal pc-app", role: "dialog", "aria-label": "VoiceRadar" },
        h("div", { class: "pc-side" },
          h("div", { class: "pc-brand" }, h("span", { class: "pc-logo" }, icon("radar", 20)), h("span", { class: "pc-modal-title", textContent: "VoiceRadar" })),
          searchBtn, nav, supBar),
        h("div", { class: "pc-page" },
          h("header", { class: "pc-page-head" }, h("div", { class: "pc-head-main" }, h("div", { class: "pc-sub" }, pageTitle, pill), status), pauseSlot, closeBtn),
          h("div", { class: "pc-work" }, body, this.dock))));
    this.modalTab = tab;
    this.refreshModal();
    const tick = setInterval(() => this.liveRefresh?.(), 60000); // durations and forecasts move on even when nobody joins
    document.addEventListener("keydown", onKey, true);
    document.body.append(this.modal);
  }

  /** Accent, density and motion chosen in Settings > Appearance. */
  syncLook() {
    this.syncAccentInk();
    const box = this.modal?.querySelector(".pc-app");
    box?.classList.toggle("dense", this.cfg.density === "dense");
    box?.classList.toggle("still", !this.cfg.motion);
  }

  openPerson(uid) { this.openEntry("user", uid); }

  /** The panel of one person, channel or squad: the only place where they are read and set.
   *  On Radar and Activity it takes the right column, and the page stays usable; elsewhere, or in a narrow window, it slides over the page. */
  openEntry(kind, id) {
    if (!this.modal) this.openSettingsModal("live");
    this.closePalette();
    const docked = !!this.dock?.offsetParent;
    const from = document.activeElement, keyboard = !!from?.matches?.(".pc-frow:focus-visible,.pc-av-btn:focus-visible,.pc-link:focus-visible");
    const back = this.sheet?.back?.isConnected ? this.sheet.back : from;
    this.sheet?.remove();
    const card = h("aside", { class: "pc-sheet", role: docked ? "region" : "dialog", tabIndex: -1 });
    this.sheet = h("div", { class: `pc-sheet-back${docked ? " docked" : ""}`, onmousedown: (e) => { if (e.target === this.sheet && !docked) this.closeSheet(); } }, card);
    Object.assign(this.sheet, { back, entry: { kind, id } });
    this.drawSheet();
    (docked ? this.dock : this.modal.querySelector(".pc-modal")).append(this.sheet);
    if (docked) this.dock.firstChild.inert = true;
    this.markEntry();
    if (!docked || keyboard) card.focus(); // with the mouse the list keeps its place, ready for the next click
  }

  /** A click on the selected row closes its panel. */
  toggleEntry(kind, id) {
    const e = this.sheet?.entry;
    if (e?.kind === kind && e.id === id) this.closeSheet(); else this.openEntry(kind, id);
  }

  /** The row of the open panel is highlighted in the list. */
  markEntry() {
    const e = this.sheet?.entry, key = e ? `${e.kind}:${e.id}` : "";
    for (const row of this.modal?.querySelectorAll("[data-entry]") ?? []) {
      const on = row.dataset.entry === key;
      row.classList.toggle("sel", on);
      row.setAttribute("aria-pressed", String(on));
    }
  }

  /** Redraw the open panel in place: scroll position and keyboard focus stay. `idle`: not while a field is being filled in. */
  drawSheet(idle = false) {
    const card = this.sheet?.firstChild;
    if (!card) return;
    if (idle && this.sheet.entry.kind === "help") return; // nothing live in there
    if (idle && card.contains(document.activeElement) && document.activeElement.matches("input:not([type=checkbox]),textarea,select")) return;
    const top = card.scrollTop, all = () => [...card.querySelectorAll("button,input,select,textarea")], at = all().indexOf(document.activeElement), box = document.activeElement?.placeholder;
    const { kind, id } = this.sheet.entry;
    card.setAttribute("aria-label", kind === "help" ? this.t(HELP[id]) : kind === "user" ? this.userName(id) : kind === "channel" ? this.channelLabel(id).title : this.cfg.squads[id]?.name ?? "");
    card.replaceChildren(...this.entryView(kind, id).filter(Boolean));
    card.scrollTop = top;
    if (at >= 0) ((box && all().find((e) => e.placeholder === box)) || all()[at])?.focus({ preventScroll: true }); // a box stays ready for the next name, even with one more line above it
  }

  closeSheet() {
    const s = this.sheet;
    if (!s) return;
    const held = s.contains(document.activeElement);
    this.sheet = null;
    s.remove();
    if (this.dock) this.dock.firstChild.inert = false;
    this.markEntry();
    if (!held) return;
    const row = s.back?.isConnected ? s.back : [...(this.modal?.querySelectorAll(".pc-frow") ?? [])].find((e) => e.dataset.entry === `${s.entry.kind}:${s.entry.id}`); // the list may have been redrawn
    row?.focus();
  }

  followsAnything() { return ["users", "channels", "squads"].some((k) => Object.keys(this.cfg[k]).length); }

  /** Guided tour: one card at a time beside the real control it talks about, which stays lit while the rest is dimmed.
   *  A step is [name, page, what it points at]; without a target the card stands in the middle. Nothing is changed, followed or sent. */
  startTour() {
    if (this.tour) return;
    this.goTab("live");
    const t = (key, vars) => this.t(key, vars), app = this.modal.querySelector(".pc-app"), body = app.querySelector(".pc-modal-body");
    this.state().filter = "all";
    const row = () => app.querySelector('.pc-modal-body [data-entry^="user:"]') ?? app.querySelector(".pc-modal-body [data-entry]");
    const steps = [
      ["hello", "live"],
      ["follow", "live", ".pc-filters>.pc-btn,.pc-onb .pc-btn"],
      ["now", "live", ".pc-modal-body .pc-sect,.pc-onb"],
      this.dock.offsetParent && ["radar", "live", ".pc-dock"],
      row() && ["panel", "live", ".pc-sheet"],
      ["search", "live", ".pc-nav-search"],
      ["activity", "activity", ".pc-act-bar"],
      ["settings", "settings", ".pc-setsec"],
      ["pause", "settings", ".pc-pause"],
      ["bye", "live"]].filter(Boolean);
    let at = 0;
    const light = h("div", { class: "pc-tour-light" }), count = h("span", { class: "pc-desc" }), title = h("h2", { class: "pc-tour-title" }), text = h("p", { class: "pc-tour-text" }), tip = h("span");
    const bar = h("div", { class: "pc-tour-bar" }, steps.map(() => h("i")));
    const back = h("button", { class: "pc-btn ghost sm", textContent: t("tour.back"), onclick: () => go(at - 1) });
    const next = h("button", { class: "pc-btn sm", onclick: () => go(at + 1) });
    const skip = h("button", { class: "pc-btn ghost sm", textContent: t("tour.skip"), onclick: () => this.endTour() });
    const card = h("div", { class: "pc-tour-card", role: "dialog", "aria-modal": "true", "aria-label": t("tour.name") },
      count, bar, h("div", { class: "pc-tour-say", "aria-live": "polite" }, title, text, h("div", { class: "pc-tour-tip" }, icon("sparkles", 16), tip)),
      h("div", { class: "pc-tour-foot" }, skip, h("span", { class: "pc-grow" }), back, next));
    const layer = h("div", { class: "pc-tour" }, light, card);
    /** The panel step opens a real panel; it is opened again if the page was drawn again meanwhile. */
    const panel = () => {
      const [kind, id] = (row()?.dataset.entry ?? "").split(":");
      if (!id) return;
      this.openEntry(kind, id);
      hold();
    };
    /** The window stays in view but only the card can be used. */
    const hold = () => { for (const el of app.children) el.inert = el !== layer; next.focus({ preventScroll: true }); };
    /** The light on the target, and the card on the first side where it fits. */
    const place = () => {
      if (steps[at][0] === "panel" && !this.sheet) panel();
      const box = app.getBoundingClientRect(), W = app.clientWidth, H = app.clientHeight, w = card.offsetWidth, ht = card.offsetHeight, GAP = 14, EDGE = 12;
      const q = steps[at][2], el = q && [...app.querySelectorAll(q)].find((e) => e.offsetParent && !layer.contains(e));
      layer.classList.toggle("plain", !el);
      let x = (W - w) / 2, y = (H - ht) / 2;
      if (el) {
        const b = el.getBoundingClientRect(), v = body.contains(el) ? body.getBoundingClientRect() : box, PAD = 6;
        const left = Math.max(b.left - PAD, v.left) - box.left - app.clientLeft, top = Math.max(b.top - PAD, v.top) - box.top - app.clientTop;
        const right = Math.min(b.right + PAD, v.right) - box.left - app.clientLeft;
        let bottom = Math.min(b.bottom + PAD, v.bottom) - box.top - app.clientTop;
        const cx = Math.max(EDGE, Math.min(left, W - w - EDGE)), cy = Math.max(EDGE, Math.min(top, H - ht - EDGE));
        let spot = [[right + GAP, cy], [cx, bottom + GAP], [left - w - GAP, cy], [cx, top - ht - GAP]].find(([a, c]) => a >= EDGE && c >= EDGE && a + w <= W - EDGE && c + ht <= H - EDGE);
        if (!spot) { bottom = Math.max(top + 40, H - ht - GAP - EDGE); spot = [cx, Math.min(bottom + GAP, H - ht - EDGE)]; } // a target as large as the page: only its top is lit, the card goes under it
        [x, y] = spot;
        Object.assign(light.style, { left: `${left}px`, top: `${top}px`, width: `${right - left}px`, height: `${bottom - top}px` });
      }
      Object.assign(card.style, { left: `${Math.round(x)}px`, top: `${Math.round(y)}px` });
    };
    const go = (n) => {
      if (n < 0) return;
      if (n >= steps.length) { this.endTour(); if (!this.followsAnything()) this.openPalette(); return; } // the first thing to do comes next
      at = n;
      const [name, page] = steps[at], last = at === steps.length - 1;
      if (this.modalTab !== page) this.goTab(page);
      body.scrollTop = 0;
      if (name !== "panel") this.closeSheet();
      count.textContent = t("tour.step", { n: at + 1, total: steps.length });
      title.textContent = t(`tour.${name}`); text.textContent = t(`tour.${name}.text`); tip.textContent = t(`tour.${name}.tip`);
      [...bar.children].forEach((e, k) => e.classList.toggle("on", k <= at));
      back.style.visibility = at ? "" : "hidden";
      skip.style.visibility = last ? "hidden" : "";
      next.textContent = !last ? t("tour.next") : this.followsAnything() ? t("tour.end") : t("live.start");
      place();
      hold();
    };
    const key = (e) => {
      const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (e.key === "Escape") this.endTour();
      else if (move) { if (at + move < steps.length) go(at + move); }
      else if (e.key === "Tab") { const all = [skip, back, next].filter((b) => b.style.visibility !== "hidden"), k = all.indexOf(document.activeElement); all[(k + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus(); }
      else if (!((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) return;
      e.preventDefault(); e.stopImmediatePropagation();
    };
    // the page can be drawn again under the tour (someone joins, the window is resized) and panels slide in
    const seen = new MutationObserver(place);
    for (const el of app.children) seen.observe(el, { childList: true, subtree: true });
    seen.observe(app, { childList: true });
    window.addEventListener("resize", place);
    app.addEventListener("animationend", place);
    this.tour = { key, end: () => { seen.disconnect(); window.removeEventListener("resize", place); app.removeEventListener("animationend", place); layer.remove(); for (const el of app.children) el.inert = false; } };
    app.append(layer);
    go(0);
  }

  /** Finished, skipped or closed with the window: it never opens by itself again. */
  endTour() {
    if (!this.tour) return;
    this.tour.end();
    this.tour = null;
    this.closeSheet();
    if (!this.cfg.tourSeen) { this.cfg.tourSeen = true; this.save(); }
    this.modal.querySelector(".pc-nav button.on")?.focus();
  }

  /** Search box over the window: people, channels, squads, pages, settings and actions. */
  openPalette() {
    if (!this.modal || this.palette) return;
    this.palette = h("div", { class: "pc-pal-back", onmousedown: (e) => { if (e.target === this.palette) this.closePalette(); } }, this.paletteView());
    this.palette.back = document.activeElement;
    this.modal.querySelector(".pc-modal").append(this.palette);
    this.palette.querySelector("input").focus();
  }

  closePalette() {
    const p = this.palette;
    if (!p) return;
    this.palette = null;
    p.remove();
    if (p.back?.isConnected) p.back.focus();
  }

  stop() {
    this.stopSounds?.();
    BdApi.DOM.removeStyle("VoiceRadar-ink");
    this.accentInk = null;
    clearTimeout(this.tickStart);
    clearTimeout(this.updStart);
    clearTimeout(this.clTimer);
    clearInterval(this.updTimer);
    clearInterval(this.tickTimer);
    clearInterval(this.minuteTimer);
    clearTimeout(this.recapStart);
    document.removeEventListener("keydown", this.keyHandler, true);
    window.removeEventListener("error", this.onError);
    window.removeEventListener("unhandledrejection", this.onError);
    window.removeEventListener("beforeunload", this.onUnload);
    clearTimeout(this.syncSoon);
    this.closeSessions?.();
    this.syncLast();
    this.Dispatcher?.unsubscribe("VOICE_STATE_UPDATES", this.handler);
    this.liveRefresh = null;
    this.PresenceStore?.removeChangeListener?.(this.onPresence);
    clearTimeout(this.gameTimer); this.gameTimer = null;
    for (const timer of this.nearTimers?.values() ?? []) clearTimeout(timer);
    this.nearTimers = null;
    this.flush();
    BdApi.ContextMenu.unpatch("channel-context", this.channelPatch);
    BdApi.ContextMenu.unpatch("user-context", this.userPatch);
    for (const b of this.buckets?.values() ?? []) clearTimeout(b.timer);
    this.buckets?.clear();
    this.current?.clear();
    this.toastHost?.remove();
    this.closeModal?.(); // also drops its keyboard listener
    this.modal?.remove();
    this.modal = null;
    this.digestModal?.remove();
    this.digestModal = null;
    this.closePeek();
    this.button?.remove();
    this.button = null;
    releaseToolbar();
    this.renderHistory = null;
    BdApi.DOM.removeStyle("VoiceRadar");
    if (window.VoiceRadarLive === this) delete window.VoiceRadarLive;
    try { this.audioCtx?.close(); } catch {}
    this.audioCtx = null;
  }

  // ───────────────────────── rules ─────────────────────────

  passFilter(rule, uid) {
    if (rule.filterMode === "allow") return rule.filterUsers.includes(uid);
    if (rule.filterMode === "deny") return !rule.filterUsers.includes(uid);
    return true;
  }

  consider(uid, channelId, type, dur = 0) {
    const cr = this.cfg.channels[channelId];
    const ur = this.cfg.users[uid];
    let okChannel = cr && cr[type] && this.passFilter(cr, uid);
    // a followed person can be restricted to one voice channel
    let okUser = ur && ur[type] && (!ur.onlyChannel || ur.onlyChannel === channelId);
    if (!okChannel && !okUser) return;

    // the history and the stats record every matching event, even those muted by the rules below
    this.record(uid, channelId, type, dur);
    this.recordStats(uid, channelId, type);

    // "only at certain hours": recorded above, but no alert outside them
    okUser = okUser && this.hoursOk(ur);
    okChannel = okChannel && this.hoursOk(cr);
    if (!okUser && !okChannel) return this.trace("alert", `${type} skipped: outside its hours`);

    // "only if at least N people are connected" applies to the channel rule, never to a followed person
    if (!okUser && type === "join" && cr.minUsers > 0) {
      const here = new Set(Object.keys(this.VoiceStateStore?.getVoiceStatesForChannel?.(channelId) ?? {}));
      here.add(uid);
      if (here.size < cr.minUsers) return this.trace("alert", `${type} skipped: below the minimum number of people`);
    }
    const sound = (okUser && ur.sound) || (okChannel && cr.sound) || "";

    // anti-spam: minimum delay per person / channel / event type
    const key = `${uid}|${channelId}|${type}`;
    const now = Date.now();
    if (now - (this.lastNotif.get(key) ?? 0) < this.cfg.cooldown * 1000) return this.trace("alert", `${type} skipped: cooldown`);
    this.lastNotif.set(key, now);

    const unusual = type === "join" && this.isUnusual(uid);
    const vip = !!(okUser && ur.vip), color = (okUser && ur.color) || "";
    if (this.cfg.batchSecs <= 0) return this.deliver([uid], channelId, type, sound, { unusual, vip, color });

    // anti-spam: merge events that happen close together
    const bk = `${channelId}|${type}`;
    let b = this.buckets.get(bk);
    if (!b) {
      b = { users: new Set(), timer: null, unusual: false, vip: false, color: "" };
      b.timer = setTimeout(() => {
        this.buckets.delete(bk);
        this.deliver([...b.users], channelId, type, sound, { unusual: b.unusual, vip: b.vip, color: b.users.size === 1 ? b.color : "" });
      }, this.cfg.batchSecs * 1000);
      this.buckets.set(bk, b);
    }
    b.users.add(uid);
    b.unusual ||= unusual;
    if (vip) { b.vip = true; b.color ||= color; }
  }

  statUser(uid) {
    const u = (this.stats.byUser[uid] ??= { name: this.userName(uid), join: 0, leave: 0, ms: 0 });
    u.name = this.userName(uid, u.name);
    return u;
  }

  statChannel(cid) {
    const channel = this.ChannelStore.getChannel(cid);
    const c = (this.stats.byChannel[cid] ??= { name: channel?.name ?? cid, join: 0, leave: 0, ms: 0 });
    c.name = channel?.name ?? c.name;
    return c;
  }

  /** Local date key "YYYY-MM-DD" of a timestamp. */
  dayKey(ts = Date.now()) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  /** Long-term record of a day (today), about to be changed. Records older than a year are dropped. */
  today(ts = Date.now()) {
    const days = this.trends.days, key = this.dayKey(ts);
    if (!days[key]) {
      days[key] = { j: 0, ms: 0, u: {} };
      const keep = Object.keys(days).sort().slice(-400);
      for (const k of Object.keys(days)) if (!keep.includes(k)) delete days[k];
    }
    this.dirty.add("trends");
    this.scheduleFlush();
    return days[key];
  }

  /** Add to the long-term record of a day (today): field 0 = joins, 1 = time in voice (ms), for a person and the channel they are in. */
  bumpTrend(uid, cid, field, amount, ts) {
    const day = this.today(ts);
    if (field === 0) day.j += amount; else day.ms += amount;
    (day.u[uid] ??= [0, 0])[field] += amount;
    ((day.c ??= {})[cid] ??= [0, 0])[field] += amount;
  }

  /** Cumulative counters behind the Statistics card. */
  recordStats(uid, channelId, type) {
    const ts = Date.now();
    if (this.notePoint(type === "join" ? "j" : "l", uid, channelId, ts)) this.addEvent(uid, channelId, type, ts);
  }

  // The four below add one event to the figures, seen here or on another PC. `daily` is false when only the erased statistics are counted again.

  addEvent(uid, cid, type, ts, daily = true) {
    const st = this.stats, at = new Date(ts);
    if (type === "join" && daily) this.bumpTrend(uid, cid, 0, 1, ts);
    if (ts <= (this.sync.erased.stats ?? 0)) return;
    this.statUser(uid)[type]++;
    this.statChannel(cid)[type]++;
    if (type === "join") { st.byHour[at.getHours()]++; st.byDay[at.getDay()]++; }
    this.saveStats();
  }

  /** `ms` to add for a stretch that ended at `ts`: "s" a session of someone, "w" time with me, "m" my own time. `dur` is its whole length. */
  addSpan(k, uid, cid, ms, first, ts, dur, daily = true) {
    const st = this.stats;
    if (k === "s" && daily) this.bumpTrend(uid, cid, 1, ms, ts);
    if (k === "w" && cid && daily) { const by = ((this.today(ts).w ??= {})[uid] ??= {}); by[cid] = (by[cid] ?? 0) + ms; }
    if (ts <= (this.sync.erased.stats ?? 0)) return;
    if (k === "s") {
      st.time.ms += ms; if (first) st.time.n++;
      this.statUser(uid).ms += ms;
      this.statChannel(cid).ms += ms;
      if (dur > (st.best?.ms ?? 0)) st.best = { uid, cid, ms: dur, ts };
    } else if (k === "w") {
      st.together[uid] = (st.together[uid] ?? 0) + ms;
      if (first) st.togetherN[uid] = (st.togetherN[uid] ?? 0) + 1;
      if (cid) { const by = (st.togetherBy[uid] ??= {}); by[cid] = (by[cid] ?? 0) + ms; }
    } else {
      const key = this.dayKey(ts);
      st.mine[key] = (st.mine[key] ?? 0) + ms;
      for (const x of Object.keys(st.mine).sort().slice(0, -400)) delete st.mine[x];
    }
    this.saveStats();
  }

  addPair(key, ts) {
    if (ts <= (this.sync.erased.stats ?? 0)) return;
    this.stats.pairs[key] = (this.stats.pairs[key] ?? 0) + 1;
    this.saveStats();
  }

  /** One observation per person, weekday, hour and calendar day: a rejoin storm is one observation. */
  addHabit(uid, ts) {
    if (!this.cfg.habitLearn || ts <= Math.max(this.sync.erased.habits ?? 0, this.sync.forgot[uid] ?? 0)) return;
    const slot = (x) => { const d = new Date(x); return [`${d.getDay()}-${d.getHours()}`, Math.floor((x - d.getTimezoneOffset() * 60000) / 864e5)]; };
    const [key, day] = slot(ts);
    const u = (this.habits.users[uid] ??= { name: this.userName(uid), since: ts, total: 0, slots: {}, last: {} });
    u.name = this.userName(uid, u.name);
    u.since = Math.min(u.since, ts);
    u.lastSeen = Math.max(u.lastSeen ?? 0, ts); // for the absence alert
    this.dirty.add("habits");
    this.scheduleFlush();
    if (u.last[key] === day) return;
    // an older day, from another PC: `last` only knows the latest one
    if (u.last[key] > day && this.sync.log.some((e) => { if (e.k !== "h" || e.u !== uid || e.t === ts) return false; const [k, d] = slot(e.t); return k === key && d === day; })) return;
    u.last[key] = Math.max(u.last[key] ?? 0, day);
    u.slots[key] = (u.slots[key] ?? 0) + 1;
    u.total++;
  }

  // ───────────────────────── voice sessions ─────────────────────────

  /** Do we follow this person here (their own rule, the channel's rule or a squad)? Only those get timed. */
  isWatched(uid, cid) {
    const ur = this.cfg.users[uid], cr = this.cfg.channels[cid];
    return !!((ur && (ur.join || ur.leave)) || (cr && (cr.join || cr.leave)) || this.isTracked(uid));
  }

  startSession(uid, cid) {
    if (this.isWatched(uid, cid)) this.sessions.set(uid, { cid, start: Date.now() });
    else this.sessions.delete(uid);
  }

  /** Close the session of `uid` in `cid`; returns its duration in ms (0 when none was being timed). */
  endSession(uid, cid) {
    const s = this.sessions.get(uid);
    if (!s || s.cid !== cid) return 0;
    this.sessions.delete(uid);
    const dur = Date.now() - s.start;
    if (dur < 2000) return 0;
    const now = Date.now(), { ms, first } = this.noteSpan("s", uid, cid, s.start, now);
    if (ms > 0) this.addSpan("s", uid, cid, ms, first, now, dur);
    return dur;
  }

  /** Add my running voice session to the day it ends on. */
  bankMine() {
    if (!this.mineSince) return;
    const now = Date.now(), from = this.mineSince;
    this.mineSince = 0;
    if (now - from < 2000) return;
    const { ms, first } = this.noteSpan("m", "", "", from, now);
    if (ms > 0) this.addSpan("m", "", "", ms, first, now, now - from);
  }

  /** Voice time of mine on a day, the running session included. */
  mineOn(key) { return (this.stats.mine[key] ?? 0) + (this.mineSince && key === this.dayKey() ? Date.now() - this.mineSince : 0); }

  /** How many days in a row, up to today or yesterday, a person joined voice. */
  streak(uid) {
    const came = (i) => { const d = new Date(); d.setDate(d.getDate() - i); return (this.trends.days[this.dayKey(d.getTime())]?.u?.[uid]?.[0] ?? 0) > 0; };
    let i = came(0) ? 0 : 1, n = 0;
    while (came(i)) { n++; i++; }
    return n;
  }

  /** Seats of a voice channel: people inside, limit (0 = none) and whether it is full. */
  seats(cid) {
    let n = 0;
    for (const c of this.current.values()) if (c === cid) n++;
    const max = this.ChannelStore?.getChannel(cid)?.userLimit ?? 0;
    return { n, max, full: max > 0 && n >= max };
  }

  /** Ask for (or cancel) one alert when a full channel has a free place, valid for 2 hours. */
  toggleRoom(cid) {
    if (this.roomWatch.has(cid)) this.roomWatch.delete(cid); else this.roomWatch.set(cid, Date.now() + 2 * 3600000);
    this.liveRefresh?.();
  }

  checkRoom(cid) {
    const until = this.roomWatch.get(cid);
    if (!until) return;
    if (until < Date.now()) return this.roomWatch.delete(cid);
    const { n, max, full } = this.seats(cid);
    if (full) return;
    this.roomWatch.delete(cid);
    const msg = this.t("room.alert", { where: this.channelWhere(cid), n, max });
    this.deliver([], cid, "join", "", { msg, title: this.t("room.title"), vip: true, names: this.ChannelStore?.getChannel(cid)?.name ?? "?" }); // asked for by hand: it always gets through
  }

  /** Does the "only at certain hours" option of a person, channel or squad let an alert through now? */
  hoursOk(rule) {
    if (!rule?.from || !rule?.to) return true;
    const now = new Date(), m = now.getHours() * 60 + now.getMinutes(), a = toMinutes(rule.from), b = toMinutes(rule.to);
    return a <= b ? m >= a && m <= b : m >= a || m <= b;
  }

  /** Add one shared session (`ms` long, in channel `cid`) to the "time with you" figures. */
  bankTogether(uid, ms, cid) {
    if (ms < 2000) return;
    const now = Date.now(), fresh = this.noteSpan("w", uid, cid ?? "", now - ms, now);
    if (fresh.ms > 0) this.addSpan("w", uid, cid ?? "", fresh.ms, fresh.first, now, ms);
  }

  /** Time spent in the same voice channel as me, for the people I follow. */
  syncTogether(changed) {
    const me = this.UserStore?.getCurrentUser()?.id;
    const mine = me ? this.current.get(me) : null;
    const now = Date.now();
    // a batch that does not move me only changes who shares my channel among the people in it: no full scan
    if (changed && !changed.has(me)) {
      for (const uid of changed) {
        const here = !!mine && this.current.get(uid) === mine;
        if (this.togetherSince.has(uid) && !here) {
          this.bankTogether(uid, now - this.togetherSince.get(uid), this.togetherIn.get(uid));
          this.togetherSince.delete(uid); this.togetherIn.delete(uid);
        } else if (here && !this.togetherSince.has(uid) && this.isTracked(uid)) { this.togetherSince.set(uid, now); this.togetherIn.set(uid, mine); }
      }
      return;
    }
    for (const [uid, since] of [...this.togetherSince]) {
      if (mine && this.current.get(uid) === mine) continue;
      this.togetherSince.delete(uid);
      this.bankTogether(uid, now - since, this.togetherIn.get(uid));
      this.togetherIn.delete(uid);
    }
    if (!mine) return;
    for (const [uid, cid] of this.current) {
      if (uid !== me && cid === mine && !this.togetherSince.has(uid) && this.isTracked(uid)) { this.togetherSince.set(uid, now); this.togetherIn.set(uid, cid); }
    }
  }

  /** Called on stop: bank every running timer so a reload does not lose them. */
  closeSessions() {
    this.bankMine();
    for (const [uid, s] of [...this.sessions]) this.endSession(uid, s.cid);
    this.current?.delete(this.UserStore?.getCurrentUser()?.id); // ends every "together" timer
    this.syncTogether();
  }

  /** "2 h 05", "14 min" or "< 1 min". */
  fmtDur(ms) {
    const m = Math.round(ms / 60000);
    if (m < 1) return "< 1 min";
    if (m < 60) return `${m} min`;
    return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`;
  }

  /** Am I playing a game right now? */
  isPlaying() {
    const me = this.UserStore.getCurrentUser()?.id;
    try { return !!this.PresenceStore?.getActivities?.(me)?.some((a) => a?.type === 0); } catch { return false; }
  }

  inQuietHours() {
    const c = this.cfg;
    if (!c.quietOn) return false;
    const now = new Date();
    const weekend = now.getDay() === 0 || now.getDay() === 6;
    const [from, to] = weekend && c.quietWeekend ? [c.quietWeStart, c.quietWeEnd] : [c.quietStart, c.quietEnd];
    const m = now.getHours() * 60 + now.getMinutes(), a = toMinutes(from), b = toMinutes(to);
    return a <= b ? m >= a && m < b : m >= a || m < b;
  }

  inFocus() {
    const c = this.cfg;
    return !!((c.focusGame && this.isPlaying()) || (c.focusVoice && this.SelectedChannelStore?.getVoiceChannelId?.()));
  }

  /** "mute" | "silent" while a pause, quiet hours or focus mode apply, otherwise null. */
  quietState() {
    if (this.snoozed()) return "mute";
    const found = [];
    if (this.inQuietHours()) found.push(this.cfg.quietAction);
    if (this.inFocus()) found.push(this.cfg.focusAction);
    return found.includes("mute") ? "mute" : found.includes("silent") ? "silent" : null;
  }

  /** Why ordinary alerts are held back right now: "snooze" | "dnd" | "quiet" | "focus", or null when they go through. */
  muteReason() {
    if (this.snoozed()) return "snooze";
    if (this.cfg.skipDnd && this.isDnd()) return "dnd";
    if (this.quietState() !== "mute") return null;
    return this.cfg.quietAction === "mute" && this.inQuietHours() ? "quiet" : "focus";
  }

  // ───────────────────────── pause and missed alerts ─────────────────────────

  snoozed() { return this.cfg.snoozeUntil > Date.now(); }

  /** Pause alerts until a timestamp (0 = resume now). */
  snooze(until) {
    this.cfg.snoozeUntil = until;
    this.save();
    BdApi.UI.showToast(until ? this.t("pause.on", { time: this.clock(until) }) : this.t("pause.off"), { type: "info" });
    if (!until) this.checkRecap();
    this.liveRefresh?.();
    this.syncButton();
  }

  /** "21:05" in the user's language. */
  clock(ts) { return new Intl.DateTimeFormat(this.lang(), { hour: "2-digit", minute: "2-digit" }).format(ts); }

  /** Keep an alert that was held back, for the Live tab and the recap. */
  addMissed(ids, channelId, type, msg, reason) {
    this.missed.list.unshift({ ts: Date.now(), uid: ids[0], ids, cid: channelId, type, msg, reason });
    if (this.missed.list.length > MISSED_MAX) this.missed.list.length = MISSED_MAX;
    this.dirty.add("missed");
    this.scheduleFlush();
  }

  /** Alerts are back: tell once what was held back since the last recap. */
  checkRecap() {
    if (this.muteReason()) return;
    const fresh = this.missed.list.filter((m) => m.ts > this.missed.recapAt);
    if (!fresh.length) return;
    this.missed.recapAt = Date.now();
    this.dirty.add("missed");
    this.scheduleFlush();
    if (!this.cfg.recap) return;
    const names = this.formatNames([...new Set(fresh.flatMap((m) => m.ids))]);
    this.notify(this.t(fresh.length === 1 ? "missed.recapOne" : "missed.recap", { n: fresh.length, names }), { title: this.t("missed.recapTitle"),
      action: { label: this.t("missed.view"), run: () => this.goTab("live") } });
  }

  /** Open the window on a page, or switch to it. For Settings: `cat` is the block to bring into view, `label` the title of one row in it. */
  goTab(tab, cat, label) {
    this.modalTab = tab;
    if (this.modal) this.refreshModal?.(); else this.openSettingsModal(tab);
    this.modal.querySelector(".pc-modal-body").scrollTop = 0;
    const block = cat && this.modal.querySelector(`.pc-settings [data-cat="${cat}"]`);
    if (!block) return;
    const line = label && [...block.querySelectorAll(".pc-row")].find((e) => e.querySelector(".pc-row-title")?.textContent === label);
    (line || block).scrollIntoView({ block: line ? "center" : "start" });
    (line || block).classList.add("flash");
  }

  /** Problem report or credits: in the side panel, over the Settings page they belong to. */
  openHelp(id) {
    if (!this.modal || this.modalTab !== "settings") this.goTab("settings", "about");
    this.openEntry("help", id);
  }

  // ───────────────────────── who is around ─────────────────────────

  /** "2 in voice · 3 in a game · 1 expected soon", under the title of the window and in the preview. */
  liveLine() {
    const n = this.trackedInVoice().length, p = this.trackedPlaying().length;
    return [this.t("st.voice", { n }), p ? this.t("st.game", { n: p }) : "", this.t("st.soon", { n: this.upcoming(2).length })].filter(Boolean).join(" · ");
  }

  /** Followed people and squad members in voice right now. */
  trackedInVoice() {
    this.isTracked(""); // builds the set after a config change
    return [...this.trackedIds].filter((uid) => this.current?.has(uid));
  }

  voiceCount(cid) { return Object.keys(this.VoiceStateStore?.getVoiceStatesForChannel?.(cid) ?? {}).length; }

  /** Channels holding followed people, then followed channels that are not empty, as [channel, followed people in it]; the fullest first. */
  busyChannels() {
    const by = new Map();
    for (const uid of this.trackedInVoice()) { const c = this.current.get(uid); (by.get(c) ?? by.set(c, []).get(c)).push(uid); }
    for (const cid of Object.keys(this.cfg.channels)) if (!by.has(cid) && this.voiceCount(cid) > 0) by.set(cid, []);
    return [...by].sort((a, b) => b[1].length - a[1].length || this.voiceCount(b[0]) - this.voiceCount(a[0]));
  }

  /** People not in voice who usually arrive within `hours`: one entry each, at their first likely hour (`k` hours from now). */
  upcoming(hours = 12) {
    const now = Date.now(), out = [];
    for (const [uid, u] of Object.entries(this.habits.users)) {
      if (!this.isTracked(uid) || this.current.has(uid) || u.total < HABIT_MIN_JOINS) continue;
      const days = this.habitDays(u);
      for (let k = 0; k < hours; k++) {
        const at = new Date(now + k * 3600000), pr = this.slotProb(u, days, at.getDay(), at.getHours());
        if (pr != null && pr >= 0.35) { out.push({ uid, k, hour: at.getHours(), pct: Math.round(pr * 100) }); break; }
      }
    }
    return out.sort((a, b) => a.k - b.k || b.pct - a.pct);
  }

  /** Count who a followed person finds in the channel they join, to tell who they are often with. */
  countPairs(uid, cid) {
    if (!this.isTracked(uid)) return;
    for (const other of this.trackedIds) {
      if (other === uid || this.current.get(other) !== cid) continue;
      const key = [uid, other].sort().join("|"), ts = Date.now();
      if (this.notePoint("p", key, "", ts)) this.addPair(key, ts);
    }
  }

  /** The people `uid` is most often with: [[userId, times], ...]. */
  oftenWith(uid) {
    return Object.entries(this.stats.pairs).filter(([k]) => k.split("|").includes(uid))
      .map(([k, n]) => [k.split("|").find((x) => x !== uid), n]).sort((a, b) => b[1] - a[1]).slice(0, 4);
  }

  /** Store an event in the persistent history (names are snapshotted: stores may forget them later). */
  record(uid, channelId, type, dur = 0) {
    const channel = this.ChannelStore.getChannel(channelId);
    const guild = channel?.guild_id ? this.GuildStore.getGuild(channel.guild_id) : null;
    this.pushHistory({
      ts: Date.now(),
      uid,
      name: this.userName(uid),
      cid: channelId,
      channel: channel?.name ?? null,
      guild: guild?.name ?? null,
      type,
      ...(dur ? { dur } : {}),
    });
  }

  // ───────────────────────── squads ─────────────────────────

  /** Server of a voice channel, or null (DM / group call). */
  guildOf(channelId) {
    return this.ChannelStore?.getChannel(channelId)?.guild_id ?? null;
  }

  /** What a squad counts together: one channel, or (scope "guild") every channel of one server. */
  squadScopeKey(squad, channelId) {
    return squad.scope === "guild" ? (this.guildOf(channelId) ?? channelId) : channelId;
  }

  /** Members of a squad currently connected inside the scope of `channelId`. */
  squadPresent(squad, channelId) {
    const key = this.squadScopeKey(squad, channelId);
    return squad.members.filter((m) => { const c = this.current.get(m); return c && this.squadScopeKey(squad, c) === key; });
  }

  /** Where the squad stands right now: its members per channel, and the gathering that counts (if any). */
  squadStatus(squad) {
    const byChannel = new Map();
    for (const m of squad.members) { const c = this.current.get(m); if (c) (byChannel.get(c) ?? byChannel.set(c, []).get(c)).push(m); }
    const groups = [...byChannel.entries()].map(([cid, members]) => ({ cid, members, scoped: this.squadPresent(squad, cid).length }))
      .sort((a, b) => b.scoped - a.scoped || b.members.length - a.members.length);
    const best = groups[0] ?? null;
    return { groups, best, hot: !!best && best.scoped >= squad.minPresent };
  }

  squadsOf(uid) {
    if (!this.isTracked(uid)) return []; // most voice events are about people in no squad
    return Object.entries(this.cfg.squads).filter(([, sq]) => sq.enabled !== false && sq.members.includes(uid));
  }

  /** Remember the gatherings that already exist at startup, so only new ones raise an alert. */
  seedSquads() {
    this.squadActive = new Set();
    this.squadNear = new Set(); // squads told, or gathered, since somebody was last in voice
    for (const [id, sq] of Object.entries(this.cfg.squads)) {
      if ((this.squadStatus(sq).best?.scoped ?? 0) >= sq.minPresent - 1) this.squadNear.add(id);
      for (const cid of new Set(sq.members.map((m) => this.current.get(m)).filter(Boolean))) {
        if (this.squadPresent(sq, cid).length >= sq.minPresent) this.squadActive.add(`${id}|${this.squadScopeKey(sq, cid)}`);
      }
    }
  }

  squadLeft(channelId) {
    for (const [id, sq] of Object.entries(this.cfg.squads)) {
      if (!sq.members.some((m) => this.current.has(m))) this.squadNear.delete(id);
      const key = `${id}|${this.squadScopeKey(sq, channelId)}`;
      if (this.squadActive.has(key) && this.squadPresent(sq, channelId).length < sq.minPresent) this.squadActive.delete(key);
    }
  }

  squadJoined(uid, channelId) {
    for (const [id, sq] of this.squadsOf(uid)) {
      const present = this.squadPresent(sq, channelId);
      const key = `${id}|${this.squadScopeKey(sq, channelId)}`;
      if (present.length >= sq.minPresent) this.squadNear.add(id); // complete: somebody leaving later is no news
      else if (sq.near && present.length === sq.minPresent - 1) this.waitNear(id);
      if (present.length < sq.minPresent || this.squadActive.has(key)) continue;
      this.squadActive.add(key);
      // a gathering that keeps breaking up and re-forming must not flood: reuse the anti-repeat delay
      const now = Date.now();
      if (now - (this.lastNotif.get(key) ?? 0) < this.cfg.cooldown * 1000) continue;
      this.lastNotif.set(key, now);

      // members may be spread over several channels of one server: name them all, and join the fullest one
      const perChannel = new Map();
      for (const m of present) { const c = this.current.get(m); (perChannel.get(c) ?? perChannel.set(c, []).get(c)).push(m); }
      const target = [...perChannel.entries()].sort((a, b) => b[1].length - a[1].length || (b[0] === channelId) - (a[0] === channelId))[0][0];
      const channel = this.ChannelStore.getChannel(target);
      const guild = channel?.guild_id ? this.GuildStore.getGuild(channel.guild_id) : null;
      const names = [...perChannel.keys()].map((c) => this.ChannelStore.getChannel(c)?.name ?? c).join(" + ");
      const where = `${names}${guild ? ` (${guild.name})` : ""}`;
      const msg = this.t("squads.alert", { names: this.formatNames(present), where, n: present.length, total: sq.members.length });
      this.pushHistory({ ts: Date.now(), uid: present[0], name: sq.name, cid: target, channel: channel?.name ?? null, guild: guild?.name ?? null, type: "join", squad: sq.name, sid: id, msg });
      if (this.hoursOk(sq)) this.deliver(present, target, "join", sq.sound || "", { msg, title: sq.name, color: sq.color, avatars: present, vip: !!sq.vip, figure: `${present.length}/${sq.members.length}`, place: perChannel.size > 1 ? where : "" });
    }
  }

  /** A squad is one person short: look again in a moment. */
  waitNear(id) {
    const timers = (this.nearTimers ??= new Map());
    if (timers.has(id) || this.squadNear.has(id)) return;
    timers.set(id, setTimeout(this.guard("one missing", () => { timers.delete(id); this.tellNear(id); }), NEAR_WAIT));
  }

  /** Tell once that one person is missing, with the members who could come. */
  tellNear(id) {
    const sq = this.cfg.squads[id], best = sq && this.squadStatus(sq).best, now = Date.now();
    if (!sq?.near || sq.enabled === false || this.squadNear.has(id) || best?.scoped !== sq.minPresent - 1) return;
    this.squadNear.add(id);
    if (now - (this.nearLast.get(id) ?? 0) < NEAR_GAP) return this.trace("alert", "one missing skipped: told a moment ago");
    if (!this.hoursOk(sq)) return this.trace("alert", "one missing skipped: outside its hours");
    this.nearLast.set(id, now);
    const present = this.squadPresent(sq, best.cid), online = this.couldCome(sq, present), names = this.formatNames(present);
    const note = online.length ? this.t("near.online", { names: this.formatNames(online) }) : this.t("near.nobody");
    this.deliver(present, best.cid, "near", sq.sound || "", { msg: `${this.t("near.msg", { squad: sq.name, names, where: this.channelWhere(best.cid) })} ${note}`,
      title: this.t("near.title", { name: sq.name }), color: sq.color, avatars: present, vip: !!sq.vip, note, ask: online.slice(0, 2) });
  }

  /** Members who are not there and could come: online first, then idle, then those in another channel. Never the user, nor someone who does not want to be disturbed. */
  couldCome(sq, present) {
    const me = this.UserStore?.getCurrentUser()?.id, rank = (id) => {
      let status = null;
      try { status = this.PresenceStore?.getStatus(id); } catch {}
      const n = ["online", "idle"].indexOf(status);
      return n < 0 ? -1 : n + (this.current.has(id) ? 2 : 0);
    };
    return sq.members.filter((id) => id !== me && !present.includes(id)).map((id) => [id, rank(id)]).filter(([, r]) => r >= 0).sort((a, b) => a[1] - b[1]).map(([id]) => id);
  }

  /** The hours (one per day, three at most) when the squad is likely to be complete, from what is known of each member: { slots: [{ d, hr, pct }], known }. */
  squadSlots(sq) {
    const people = sq.members.map((id) => this.habits.users[id]).filter((u) => u && u.total >= HABIT_MIN_JOINS).map((u) => [u, this.habitDays(u)]);
    const perDay = new Map();
    if (people.length >= sq.minPresent) for (let d = 0; d < 7; d++) for (let hr = 0; hr < 24; hr++) {
      const d0 = hr ? d : (d + 6) % 7, h0 = (hr + 23) % 24;
      let odds = [1]; // odds[k]: chance that exactly k members are there
      for (const [u, days] of people) {
        const p = 1 - (1 - (this.slotProb(u, days, d, hr) ?? 0)) * (1 - (this.slotProb(u, days, d0, h0) ?? 0)); // habits count arrivals: who came an hour ago is most likely still there
        odds = [...odds, 0].map((x, k) => x * (1 - p) + (odds[k - 1] ?? 0) * p);
      }
      const chance = odds.slice(sq.minPresent).reduce((a, b) => a + b, 0);
      if (chance >= 0.35 && chance > (perDay.get(d)?.chance ?? 0) + 1e-9) perDay.set(d, { d, hr, chance });
    }
    return { known: people.length, slots: [...perDay.values()].sort((a, b) => b.chance - a.chance).slice(0, 3).map(({ d, hr, chance }) => ({ d, hr, pct: Math.round(chance * 100) })) };
  }

  // ───────────────────────── games ─────────────────────────
  // Read from what Discord shows of the people followed, never kept: only an alert that was asked for goes in the history.

  /** The game someone plays right now as { name, key, since }, or null. `since` is 0 when Discord does not say. */
  gameOf(uid) {
    let list = [];
    try { list = this.UserStore?.getUser(uid)?.bot ? [] : this.PresenceStore?.getActivities?.(uid) ?? []; } catch {} // bots only pretend to play
    const a = list.find((x) => x?.type === 0 && typeof x.name === "string" && gameKey(x.name)); // 0 is a game; music, streams and custom statuses have other numbers
    if (!a) return null;
    const now = Date.now(), starts = [a.timestamps?.start, a.created_at].map(Number).filter((x) => x > now - 2 * 864e5 && x < now + 60000);
    return { name: a.name.trim().slice(0, 100), key: gameKey(a.name), since: starts.length ? Math.min(...starts) : 0 };
  }

  /** "playing X" for one person or when everyone plays the same, else the games with how many play each, the most played first. */
  gamesLine(uids) {
    const by = this.byGame(uids);
    if (!by.length) return "";
    return by.length === 1 && by[0].uids.length === uids.length ? this.t("game.on", { game: by[0].name }) : by.slice(0, 2).map((g) => `${g.name} (${g.uids.length})`).join(", ");
  }

  /** People grouped by the game they play: [{ name, key, since, uids }], `since` being the last one to start. */
  byGame(uids) {
    const by = new Map();
    for (const uid of uids) {
      const g = this.gameOf(uid);
      if (!g) continue;
      const x = by.get(g.key);
      if (x) { x.uids.push(uid); x.since = Math.max(x.since, g.since); } else by.set(g.key, { ...g, uids: [uid] });
    }
    return [...by.values()].sort((a, b) => b.uids.length - a.uids.length || a.name.localeCompare(b.name));
  }

  /** Followed people and squad members who play without being in voice, those on the same game together. */
  trackedPlaying() {
    this.isTracked("");
    return this.byGame([...this.trackedIds].filter((uid) => !this.current?.has(uid))).flatMap((g) => g.uids.sort((a, b) => this.userName(a).localeCompare(this.userName(b))));
  }

  /** Discord's own list of games, as [{ name, k }], read once. */
  knownGames() {
    if (this.gameList?.length) return this.gameList;
    let all = [];
    try { all = (BdApi.Webpack.getStore("DetectableGameStore") ?? BdApi.Webpack.getStore("GameStore"))?.games ?? []; } catch {}
    return (this.gameList = [...all].filter((g) => typeof g?.name === "string").map((g) => ({ name: g.name, k: gameKey(g.name) })));
  }

  /** Does the alert of a person or a squad cover this game? An empty list means any game. */
  wantsGame(rule, key) { return !!rule?.game && (!rule.games?.length || rule.games.some((g) => gameKey(g) === key)); }

  /** Discord's presences changed: who started a game? Someone who was already playing (Discord just started, status shown again) or who restarts a game raises nothing. */
  checkGames() {
    this.isTracked("");
    const now = Date.now(), first = !this.gameNow, before = this.gameNow ?? new Map(), playing = new Map();
    for (const uid of this.trackedIds) { const g = this.gameOf(uid); if (g) playing.set(uid, g); }
    this.gameNow = playing;
    for (const [uid, g] of before) if (playing.get(uid)?.key !== g.key) this.gameLeft.set(`${uid}|${g.key}`, now);
    for (const [k, ts] of this.gameLeft) if (now - ts > GAME_GAP) this.gameLeft.delete(k);
    const recent = (g) => !first && now - (g.since || now) < GAME_FRESH;

    for (const [uid, g] of playing) {
      const rule = this.cfg.users[uid];
      if (before.get(uid)?.key === g.key || !recent(g) || this.gameLeft.has(`${uid}|${g.key}`) || !this.wantsGame(rule, g.key)) continue;
      this.alertGame([uid], g, rule, { name: this.userName(uid) });
    }
    for (const [sid, sq] of Object.entries(this.cfg.squads)) {
      const groups = sq.enabled !== false && sq.game ? this.byGame(sq.members).filter((g) => g.uids.length >= sq.minPresent && this.wantsGame(sq, g.key)) : [];
      for (const key of this.squadGames) if (key.startsWith(`${sid}|`) && !groups.some((g) => key === `${sid}|${g.key}`)) { this.squadGames.delete(key); this.gameLeft.set(key, now); }
      for (const g of groups) {
        const key = `${sid}|${g.key}`;
        if (this.squadGames.has(key)) continue;
        this.squadGames.add(key);
        if (recent(g) && !this.gameLeft.has(key)) this.alertGame(g.uids, g, sq, { name: sq.name, title: sq.name, squad: sq.name, sid, figure: `${g.uids.length}/${sq.members.length}` });
      }
    }
    const shown = JSON.stringify([...playing].map(([uid, g]) => [uid, g.key]));
    if (shown !== this.gameShown) { this.gameShown = shown; this.liveRefresh?.(); }
  }

  alertGame(ids, g, rule, { name, title, squad, sid, figure }) {
    const rooms = new Set(ids.map((id) => this.current.get(id))), cid = rooms.size === 1 ? [...rooms][0] ?? null : null; // Join only when they are all in one channel
    if (cid && this.cfg.skipOwnChannel && this.SelectedChannelStore?.getVoiceChannelId?.() === cid) return this.trace("alert", "game skipped: my own channel");
    const names = this.formatNames(ids), msg = this.t(ids.length > 1 ? "msg.game.many" : "msg.game.one", { names, game: g.name });
    this.pushHistory({ ts: Date.now(), uid: ids[0], name, type: "game", msg, ...(squad ? { squad, sid } : {}) });
    if (!this.hoursOk(rule)) return this.trace("alert", "game skipped: outside its hours");
    const held = rule.vip ? null : this.muteReason();
    if (held) { this.trace("alert", `game held back: ${held}`); return this.addMissed(ids, cid, "game", msg, held); }
    this.emit(msg, cid, "game", ids[0], { names, tip: ids.map((id) => this.userName(id)).join(", "), avatars: ids, single: ids.length === 1, game: g.name, title, figure, color: rule.color || "", vip: !!rule.vip,
      sound: rule.sound || "", silent: !rule.vip && this.quietState() === "silent" });
  }

  // ───────────────────────── streams and availability ─────────────────────────
  // Read from Discord's voice states, never kept: only an alert that was asked for goes in the history.

  /** Note whether someone shares their screen. True when it is a new stream, not one restarted a moment ago. */
  trackStream(uid, on) {
    if (on === this.streaming.has(uid)) return false;
    if (on) this.streaming.add(uid);
    else { this.streaming.delete(uid); this.streamLeft.set(uid, Date.now()); }
    return on && Date.now() - (this.streamLeft.get(uid) ?? 0) > STREAM_GAP;
  }

  alertStream(uid, cid) {
    const rule = this.cfg.users[uid];
    if (!rule?.stream || (rule.onlyChannel && rule.onlyChannel !== cid)) return;
    this.record(uid, cid, "stream");
    if (!this.hoursOk(rule)) return this.trace("alert", "stream skipped: outside its hours");
    this.deliver([uid], cid, "stream", rule.sound || "", { vip: !!rule.vip, color: rule.color || "", game: this.gamesLine([uid]) });
  }

  /** People came or left: which of these channels now hold one person only (bots do not count)? */
  trackAlone(cids, since = Date.now()) {
    if (!cids.size) return;
    const count = new Map();
    for (const [uid, cid] of this.current) if (cids.has(cid) && !this.UserStore?.getUser(uid)?.bot) count.set(cid, (count.get(cid) ?? 0) + 1);
    for (const cid of cids) {
      if (count.get(cid) !== 1) this.aloneSince.delete(cid);
      else if (!this.aloneSince.has(cid)) this.aloneSince.set(cid, since);
    }
  }

  voiceState(uid) {
    try { return this.current.has(uid) ? this.VoiceStateStore?.getVoiceStateForUser?.(uid) ?? null : null; } catch { return null; }
  }

  isLive(uid) { return !!this.voiceState(uid)?.selfStream; }

  /** Why someone in voice may not answer, or would like company: "deafened · nobody else for 25 min". Empty when there is nothing to say. */
  voiceNote(uid) {
    const cid = this.current.get(uid), s = this.voiceState(uid);
    if (!cid) return "";
    const ch = this.ChannelStore?.getChannel(cid), afk = !!ch?.guild_id && this.GuildStore?.getGuild(ch.guild_id)?.afkChannelId === cid;
    const since = this.aloneSince.get(cid), alone = !afk && this.aloneSince.has(cid) && (since === null || Date.now() - since >= ALONE_MIN);
    return [afk ? this.t("av.afk") : "", s?.selfDeaf || s?.deaf ? this.t("av.deaf") : s?.selfMute || s?.mute ? this.t("av.mute") : "",
      !alone ? "" : since === null ? this.t("av.alone") : this.t("av.aloneFor", { t: this.fmtDur(Date.now() - since) })].filter(Boolean).join(" · ");
  }

  // ───────────────────────── one-shot watch, absence, summary ─────────────────────────

  watchActive(uid) {
    const exp = this.cfg.watchOnce[uid];
    return !!exp && exp > Date.now();
  }

  /** Toggle "notify me on their next connection" (valid for 12 hours). */
  toggleWatch(uid) {
    if (this.watchActive(uid)) delete this.cfg.watchOnce[uid];
    else this.cfg.watchOnce[uid] = Date.now() + 12 * 3600000;
    this.save();
  }

  /** One alert on the next connection of a watched person, whatever the rules say. */
  checkWatch(uid, channelId) {
    const exp = this.cfg.watchOnce[uid];
    if (!exp) return;
    delete this.cfg.watchOnce[uid];
    this.save();
    if (exp < Date.now()) return;
    const channel = this.ChannelStore.getChannel(channelId);
    const guild = channel?.guild_id ? this.GuildStore.getGuild(channel.guild_id) : null;
    const where = `${channel?.name ?? channelId}${guild ? ` (${guild.name})` : ""}`;
    const msg = this.t("watch.alert", { name: this.userName(uid), where });
    this.pushHistory({ ts: Date.now(), uid, name: this.userName(uid), cid: channelId, channel: channel?.name ?? null, guild: guild?.name ?? null, type: "join", msg });
    this.deliver([uid], channelId, "join", "", { msg, title: this.t("watch.title"), vip: true });
  }

  /** Warn once per absence when a regular (enough joins observed) has not been seen for `absenceDays` days. */
  checkAbsence() {
    if (!this.cfg.absenceOn) return;
    const now = Date.now(), limit = Math.max(1, this.cfg.absenceDays) * 864e5;
    for (const [uid, u] of Object.entries(this.habits.users)) {
      if (!this.isTracked(uid) || !u.lastSeen || u.total < HABIT_MIN_JOINS || this.current.has(uid)) continue;
      if (now - u.lastSeen < limit || u.absentFor === u.lastSeen) continue;
      u.absentFor = u.lastSeen; // one alert per absence
      this.dirty.add("habits");
      this.scheduleFlush();
      const msg = this.t("absence.alert", { name: this.userName(uid), days: Math.floor((now - u.lastSeen) / 864e5) });
      this.pushHistory({ ts: now, uid, name: this.userName(uid), type: "absence", msg });
      this.notify(msg, { uid, title: this.t("absence.title") });
    }
  }

  /** Totals and per-slot counters, copied so a later summary can tell what happened since. */
  digestSnapshot() {
    const st = this.stats;
    const sum = (k) => Object.values(st.byUser).reduce((n, o) => n + (o[k] ?? 0), 0);
    return {
      ts: Date.now(), join: sum("join"), leave: sum("leave"), ms: st.time.ms,
      byUser: Object.fromEntries(Object.entries(st.byUser).map(([id, o]) => [id, { name: o.name, join: o.join, ms: o.ms ?? 0 }])),
      byHour: [...st.byHour], byDay: [...st.byDay],
      byChannel: Object.fromEntries(Object.entries(st.byChannel).map(([id, o]) => [id, { name: o.name, join: o.join, ms: o.ms ?? 0 }])),
    };
  }

  takeDigestSnapshot(prev = null) {
    this.digest = this.digestSnapshot();
    if (prev) this.digest.prev = prev; // totals of the period that just ended, to show a trend next time
    this.dirty.add("digest");
    this.scheduleFlush();
  }

  /** Send the activity summary when the period elapsed and the chosen hour has come. */
  checkDigest() {
    const mode = this.cfg.digest;
    if (mode !== "daily" && mode !== "weekly") return;
    const base = this.digest;
    if (!base) return this.takeDigestSnapshot();
    const days = mode === "daily" ? 1 : 7;
    const now = Date.now();
    if (now - base.ts < days * 864e5 - 3600000 || new Date().getHours() < this.cfg.digestHour) return;
    const cur = this.digestSnapshot();
    if (cur.join < base.join) return this.takeDigestSnapshot(); // stats were reset meanwhile
    const report = this.buildDigest(base, cur, mode);
    this.takeDigestSnapshot({ join: report.joins, ms: report.ms });
    if (!report.joins && !report.ms) return;
    this.pushHistory({ ts: report.to, name: "", type: "digest", msg: report.msg, report });
    this.notify(report.msg, { title: this.t(`digest.title.${mode}`), glyph: "chart", action: { label: this.t("digest.view"), run: () => this.openDigest(report) } });
  }

  /** Everything the summary shows, computed from two snapshots (base = start of the period, cur = now). */
  buildDigest(base, cur, mode) {
    const joins = cur.join - base.join, ms = cur.ms - base.ms;
    const delta = (now_, was) => now_.map((n, i) => Math.max(0, n - (was?.[i] ?? 0)));
    const byHour = delta(cur.byHour, base.byHour), byDay = delta(cur.byDay, base.byDay);
    const peakIdx = (a) => { const m = Math.max(...a); return m > 0 ? a.indexOf(m) : -1; };
    const rank = (now_, was) => Object.entries(now_ ?? {})
      .map(([id, o]) => ({ id, name: o.name, join: o.join - (was?.[id]?.join ?? 0), ms: (o.ms ?? 0) - (was?.[id]?.ms ?? 0) }))
      .filter((o) => o.join > 0 || o.ms > 0).sort((a, b) => b.join - a.join || b.ms - a.ms).slice(0, 3);
    const people = rank(cur.byUser, base.byUser), channels = rank(cur.byChannel, base.byChannel);
    const hr = peakIdx(byHour), dy = peakIdx(byDay);
    const dayName = (d) => new Intl.DateTimeFormat(this.lang(), { weekday: "long" }).format(new Date(2024, 0, 7 + d));
    const when = [mode === "weekly" && dy >= 0 ? dayName(dy) : "", hr >= 0 ? `${hr} h` : ""].filter(Boolean).join(" ");
    const parts = [this.t("digest.joins", { n: joins })];
    if (ms > 0) parts.push(this.t("digest.time", { t: this.fmtDur(ms) }));
    if (people[0]) parts.push(this.t("digest.top", { name: people[0].name }));
    if (when) parts.push(this.t("digest.peak", { when }));
    return { mode, from: base.ts, to: Date.now(), joins, ms, prev: base.prev ?? null, people: people, channels, byHour, byDay, peakHour: hr, peakDay: dy, peopleN: Object.keys(cur.byUser).filter((id) => cur.byUser[id].join - (base.byUser?.[id]?.join ?? 0) > 0).length, msg: parts.join(" · ") };
  }

  /** The summary as a report card: trend, time, top people and channels, hour chart. */
  openDigest(r) {
    if (this.digestModal) return;
    const t = (k, v) => this.t(k, v);
    const close = () => { document.removeEventListener("keydown", onKey, true); this.digestModal?.remove(); this.digestModal = null; };
    const onKey = (e) => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
    const lang = this.lang();
    const dfmt = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long" });
    const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    const range = cap(r.mode === "weekly" ? t("digest.range", { from: dfmt.format(r.from), to: dfmt.format(r.to) }) : new Intl.DateTimeFormat(lang, { weekday: "long", day: "numeric", month: "long" }).format(r.to));
    const trend = (now_, was, fmt = String) => {
      if (was == null) return h("em", { class: "pc-dg-trend flat", textContent: t("digest.new") });
      const d = now_ - was;
      const pct = was > 0 ? ` (${d >= 0 ? "+" : ""}${Math.round((d / was) * 100)} %)` : "";
      return h("em", { class: `pc-dg-trend ${d > 0 ? "up" : d < 0 ? "down" : "flat"}` }, `${d > 0 ? "▲ +" : d < 0 ? "▼ -" : "= "}${d !== 0 ? fmt(Math.abs(d)) : ""}${pct}`, h("small", { textContent: t(r.mode === "weekly" ? "digest.vsWeek" : "digest.vsDay") }));
    };
    const kpi = (value, label, extra, cls) => h("div", { class: `pc-kpi ${cls ?? ""}` }, h("b", { textContent: String(value) }), h("span", { textContent: label }), extra);
    const nameOf = (id, fallback) => (this.UserStore?.getUser(id) ? this.userName(id) : fallback);
    const avatar = (id, o) => {
      let url = null;
      try { url = this.UserStore?.getUser(id)?.getAvatarURL?.(undefined, 64, false); } catch {}
      if (url) return h("img", { class: "pc-avatar", src: url, alt: "" });
      return h("div", { class: "pc-avatar pc-initial", textContent: (nameOf(id, o?.name) || "?").slice(0, 1).toUpperCase() });
    };
    const chIcon = (id, o) => {
      const ch = this.ChannelStore?.getChannel(id);
      const g = ch?.guild_id ? this.GuildStore?.getGuild(ch.guild_id) : null;
      let url = null;
      try { url = g?.getIconURL?.(64, false) ?? (g?.icon ? `https://cdn.discordapp.com/icons/${g.id}/${g.icon}.png?size=64` : null); } catch {}
      if (url) return h("img", { class: "pc-avatar pc-guild", src: url, alt: "" });
      return h("div", { class: "pc-avatar pc-guild pc-initial", textContent: (g?.name || ch?.name || o?.name || "?").slice(0, 1).toUpperCase() });
    };
    const rankList = (rows, lead) => {
      const m = Math.max(1, ...rows.map((o) => o.join));
      return h("div", { class: "pc-stat-list" }, rows.map((o) => {
        const fill = h("i"); fill.style.width = `${Math.max(6, Math.round((o.join / m) * 100))}%`;
        return h("div", { class: "pc-stat-row" }, lead(o.id, o),
          h("div", { class: "pc-stat-main" },
            h("div", { class: "pc-stat-line" }, h("span", { class: "pc-stat-name", textContent: lead === avatar ? nameOf(o.id, o.name) : (this.ChannelStore?.getChannel(o.id)?.name ?? o.name) }), h("span", { class: "pc-stat-fig", textContent: `${t("digest.joinsN", { n: o.join })}${o.ms > 0 ? ` · ${this.fmtDur(o.ms)}` : ""}` })),
            h("div", { class: "pc-stat-track" }, fill)));
      }));
    };
    const chart = (data, labels, peak, cls) => {
      const m = Math.max(1, ...data);
      return h("div", { class: "pc-chart" },
        h("div", { class: `pc-bars ${cls}` }, data.map((n, i) => {
          const bar = h("div", { class: `pc-bar${n && i === peak ? " peak" : ""}`, title: `${labels[i]}: ${n}` });
          bar.style.height = n ? `${Math.max(6, Math.round((n / m) * 100))}%` : "2px";
          return h("div", { class: "pc-bar-col" }, bar);
        })),
        h("div", { class: `pc-axis ${cls}` }, labels.map((l) => h("span", { textContent: l }))));
    };
    const section = (title, ...kids) => h("div", { class: "pc-sect" }, h("div", { class: "pc-sect-title", textContent: title }), ...kids);
    const dayFmt = new Intl.DateTimeFormat(lang, { weekday: "short" });
    const order = [1, 2, 3, 4, 5, 6, 0];
    const hourAxis = Array.from({ length: 24 }, (_, i) => (i % 3 === 0 ? String(i) : ""));
    const quiet = !r.joins && !r.ms;
    const body = h("div", { class: "pc-dg-body" },
      h("div", { class: "pc-kpis" },
        kpi(r.joins, t("digest.k.joins"), trend(r.joins, r.prev?.join), "join"),
        kpi(r.ms ? this.fmtDur(r.ms) : "-", t("digest.k.time"), trend(r.ms, r.prev?.ms, (v) => this.fmtDur(v))),
        kpi(r.peopleN ?? r.people.length, t("digest.k.people"))),
      quiet ? h("div", { class: "pc-empty", textContent: t("digest.quiet") }) : null,
      r.people.length || r.channels.length ? h("div", { class: "pc-cols" },
        r.people.length ? section(t("digest.people"), rankList(r.people, avatar)) : null,
        r.channels.length ? section(t("digest.channels"), rankList(r.channels, chIcon)) : null) : null,
      r.byHour.some(Boolean) ? section(t("digest.hours"), chart(r.byHour, hourAxis, r.peakHour, "")) : null,
      r.mode === "weekly" && r.byDay.some(Boolean) ? section(t("digest.days"), chart(order.map((d) => r.byDay[d]), order.map((d) => dayFmt.format(new Date(2024, 0, 7 + d))), order.indexOf(r.peakDay), "pc-days")) : null);
    const closeBtn = h("button", { class: "pc-toast-x", title: t("toast.close"), onclick: close }, icon("x", 16));
    this.digestModal = h("div", { class: "pc-modal-back", onmousedown: (e) => { if (e.target === this.digestModal) close(); } },
      h("div", { class: "pc-modal pc-dg", role: "dialog", "aria-label": t(`digest.title.${r.mode}`) },
        h("div", { class: "pc-modal-head" },
          h("div", { class: "pc-dg-head" }, h("span", { class: "pc-heart" }, icon("activity", 18)), h("div", { class: "pc-dg-titles" }, h("span", { class: "pc-modal-title", textContent: t(`digest.title.${r.mode}`) }), h("span", { class: "pc-dg-range", textContent: range }))),
          closeBtn),
        body,
        h("div", { class: "pc-dg-foot" },
          r.peakHour >= 0 ? h("span", { class: "pc-dg-insight", textContent: t("digest.insight", { when: [r.mode === "weekly" && r.peakDay >= 0 ? new Intl.DateTimeFormat(lang, { weekday: "long" }).format(new Date(2024, 0, 7 + r.peakDay)) : "", `${r.peakHour} h`].filter(Boolean).join(" ") }) }) : h("span"),
          h("button", { class: "pc-btn", textContent: t("digest.open"), onclick: () => { close(); this.modalTab = "activity"; if (this.modal) this.refreshModal?.(); else this.openSettingsModal("activity"); } }))));
    document.addEventListener("keydown", onKey, true);
    document.body.append(this.digestModal);
  }

  /** Report for the current period so far, for the preview button (or the whole recorded time when no summary was taken yet). */
  previewDigest() {
    const cur = this.digestSnapshot();
    const base = this.digest ?? { ts: this.stats.since, join: 0, leave: 0, ms: 0, byUser: {}, byHour: Array(24).fill(0), byDay: Array(7).fill(0), byChannel: {} };
    const mode = this.cfg.digest === "weekly" ? "weekly" : "daily";
    this.openDigest(this.buildDigest(base, cur, mode));
  }

  // ───────────────────────── habits ─────────────────────────

  isTracked(uid) {
    // asked for every voice event: one Set lookup, rebuilt only after the config is saved
    this.trackedIds ??= new Set([...Object.keys(this.cfg.users), ...Object.values(this.cfg.squads).flatMap((sq) => sq.members)]);
    return this.trackedIds.has(uid);
  }

  /** Learn from one join of someone followed. */
  learn(uid) {
    if (!this.cfg.habitLearn || !this.isTracked(uid)) return;
    const ts = Date.now();
    this.notePoint("h", uid, "", ts);
    this.addHabit(uid, ts);
  }

  /** How many times each weekday occurred since the person was first observed (at least 1). */
  habitDays(u) {
    const counts = Array(7).fill(0);
    const start = new Date(u.since);
    start.setHours(0, 0, 0, 0);
    for (let t = start.getTime(), end = Date.now(); t <= end; t += 864e5) counts[new Date(t).getDay()]++;
    return counts.map((c) => Math.max(1, c));
  }

  /** Probability (0-1) that the person joins during a given weekday / hour slot, or null if there is too little data. */
  slotProb(u, days, d, hr) {
    if (u.total < HABIT_MIN_JOINS || days[d] < 2) return null;
    return Math.min(1, (u.slots[`${d}-${hr}`] ?? 0) / days[d]);
  }

  isUnusual(uid) {
    const u = this.habits.users[uid];
    if (!this.cfg.habitUnusual || !u || u.total < 2 * HABIT_MIN_JOINS) return false;
    const days = this.habitDays(u), now = new Date(), d = now.getDay(), hr = now.getHours();
    if (days[d] < 3) return false;
    return [hr - 1, hr, hr + 1].every((x) => (u.slots[`${d}-${(x + 24) % 24}`] ?? 0) === 0);
  }

  /** "just now", "5 min ago", "3 h ago", "2 d ago". */
  agoText(ts) {
    const m = Math.floor((Date.now() - ts) / 60000);
    if (m < 1) return this.t("ago.now");
    if (m < 60) return this.t("ago.min", { n: m });
    if (m < 1440) return this.t("ago.h", { n: Math.floor(m / 60) });
    return this.t("ago.d", { n: Math.floor(m / 1440) });
  }

  /** "channel (server)" for a channel ID, "?" when Discord does not know it. */
  channelWhere(cid) {
    const ch = this.ChannelStore?.getChannel(cid), g = ch?.guild_id ? this.GuildStore?.getGuild(ch.guild_id) : null;
    return ch?.name ? `${ch.name}${g ? ` (${g.name})` : ""}` : "?";
  }

  /** The channel a person joined most often, counted in the stored history (never squad summaries). */
  favChannel(uid) {
    const count = new Map();
    for (const e of this.history) if (e.uid === uid && e.type === "join" && !e.squad && e.cid) count.set(e.cid, (count.get(e.cid) ?? 0) + 1);
    let best = null;
    for (const [cid, n] of count) if (!best || n > best.n) best = { cid, n };
    return best;
  }

  /** When the person was last in voice (ms), or null: the last leave, else the last join. */
  lastSeen(u) { return u?.lastLeft ?? u?.lastSeen ?? null; }

  /** First slot in the next 7 days where the person is likely to join (probability of at least 35 %). */
  nextLikely(u) {
    const days = this.habitDays(u), now = Date.now();
    for (let k = 0; k < 168; k++) {
      const at = new Date(now + k * 3600000), pr = this.slotProb(u, days, at.getDay(), at.getHours());
      if (pr != null && pr >= 0.35) return { at, pct: Math.round(pr * 100), n: u.slots[`${at.getDay()}-${at.getHours()}`] ?? 0, weeks: days[at.getDay()] };
    }
    return null;
  }

  /** A person who is usually in voice around now but has not shown up: the hour (0-23) they were expected, or null. */
  lateHour(uid, u) {
    if (!u || this.current.has(uid) || !this.isTracked(uid)) return null;
    const days = this.habitDays(u), now = new Date();
    for (let k = 1; k <= 2; k++) {
      const at = new Date(now.getTime() - k * 3600000), pr = this.slotProb(u, days, at.getDay(), at.getHours());
      const slotStart = new Date(at).setMinutes(0, 0, 0);
      if (pr != null && pr >= 0.5 && (this.lastSeen(u) ?? 0) < slotStart) return at.getHours();
    }
    return null;
  }

  /** Joins in the last 14 days against the 14 before, from the long-term record; null while there is too little to compare. */
  activityShift(uid) {
    const keys = Object.keys(this.trends.days).sort();
    if (!keys.length || (Date.now() - new Date(`${keys[0]}T00:00:00`).getTime()) / 864e5 < 28) return null;
    let cur = 0, prev = 0;
    for (let i = 0; i < 28; i++) {
      const n = this.trends.days[this.dayKey(Date.now() - i * 864e5)]?.u?.[uid]?.[0] ?? 0;
      if (i < 14) cur += n; else prev += n;
    }
    if (cur + prev < 4) return null;
    if (cur >= prev * 1.5 + 1) return { dir: "up", cur, prev };
    if (cur <= prev * 0.5 - 1) return { dir: "down", cur, prev };
    return null;
  }

  /** The three weekday / hour slots (one per day) where the most followed people are usually in voice together. */
  bestSlots() {
    const people = Object.entries(this.habits.users).filter(([uid, u]) => this.isTracked(uid) && u.total >= HABIT_MIN_JOINS);
    if (people.length < 2) return [];
    const grid = [];
    for (const [, u] of people) {
      const days = this.habitDays(u);
      for (let d = 0; d < 7; d++) for (let hr = 0; hr < 24; hr++) {
        const pr = this.slotProb(u, days, d, hr);
        if (pr != null) (grid[d * 24 + hr] ??= { d, hr, sum: 0 }).sum += pr;
      }
    }
    const bestPerDay = new Map();
    for (const c of grid) if (c && c.sum >= 1.5 && (!bestPerDay.get(c.d) || c.sum > bestPerDay.get(c.d).sum)) bestPerDay.set(c.d, c);
    return [...bestPerDay.values()].sort((a, b) => b.sum - a.sum).slice(0, 3).map((c) => ({ d: c.d, hr: c.hr, n: Math.round(c.sum) }));
  }

  /** Best 3-hour window and the two strongest weekdays, for the one-line summary. */
  habitSummary(u) {
    const byHour = Array(24).fill(0), byDay = Array(7).fill(0);
    for (const [k, n] of Object.entries(u.slots)) { const [d, hr] = k.split("-").map(Number); byHour[hr] += n; byDay[d] += n; }
    let from = 0, best = -1;
    for (let i = 0; i <= 21; i++) { const sum = byHour[i] + byHour[i + 1] + byHour[i + 2]; if (sum > best) { best = sum; from = i; } }
    const fmt = new Intl.DateTimeFormat(this.lang(), { weekday: "short" });
    const days = byDay.map((n, d) => [n, d]).filter(([n]) => n > 0).sort((a, b) => b[0] - a[0]).slice(0, 2)
      .map(([, d]) => fmt.format(new Date(2024, 0, 7 + d))); // 7 Jan 2024 is a Sunday
    return { from, to: from + 3, days: days.join(", ") };
  }

  // ───────────────────────── sync between PCs ─────────────────────────
  // Each PC writes its own files in a folder that OneDrive (or any other service) copies, and only reads those of the others:
  // two PCs never write to the same file, so the service never has a conflict to solve.
  // `<id>.json`: settings and follows with the date of their last change, and the events of the last 30 days seen by this PC.
  // `<id>.base.json`: the whole record, refreshed once a day, read by a PC that joins or was away for too long.
  // Settings and follows: the latest change of each item wins. Activity: each event is counted once, whoever saw it.

  loadSync(raw) {
    const s = { id: "", host: hostName(), gen: 0, seq: 0, stamp: {}, shadow: {}, join: {}, log: [], peers: {}, erased: {}, forgot: {}, baseAt: 0, baseSeq: -1, ...(raw ?? {}) };
    if (s.host !== hostName()) Object.assign(s, { id: "", host: hostName(), gen: 0 }); // the BetterDiscord folder was copied to another PC: this one is a PC of its own
    s.id ||= Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    this.sync = s;
    this.syncFiles = {}; // file name -> date and size when it was last read
    this.syncPeers = new Map(); // id -> { name, at }
    this.syncState = "busy"; // "busy" | "ok" | "missing" | "fail"
    this.syncDirty = true; // say that this PC is there
  }

  /** Is sync on, for one kind of data ("syncFollows", "syncPrefs", "syncStats") or at all? */
  syncing(kind) { return !!this.cfg.syncOn && (!kind || !!this.cfg[kind]); }

  /** The folder of the user (chosen, else OneDrive), and the one of the plugin in it. */
  syncRoot() { return this.cfg.syncDir || ["OneDrive", "OneDriveConsumer", "OneDriveCommercial"].map((k) => ENV()[k]).find(Boolean) || ""; }

  syncFolder() {
    const root = this.syncRoot();
    if (!root) return "";
    const path = require("path");
    return path.basename(root).toLowerCase() === "voiceradar" ? root : path.join(root, "VoiceRadar");
  }

  syncTouch() { this.syncDirty = true; this.dirty.add("sync"); this.scheduleFlush(); }

  /** Everything shared from the options, one entry per setting, person, channel, squad and note. */
  flatCfg() {
    const out = {};
    if (this.syncing("syncPrefs")) for (const k of SYNC_PREFS) out[`set:${k}`] = this.cfg[k];
    if (this.syncing("syncFollows")) for (const map of SYNC_MAPS) for (const [id, v] of Object.entries(this.cfg[map])) out[`${map}:${id}`] = v;
    return out;
  }

  /** Called at each save: date what changed since the last one. */
  syncNote() {
    if (!this.syncing()) return;
    const s = this.sync, now = this.flatCfg();
    let changed = false;
    for (const p of new Set([...Object.keys(now), ...Object.keys(s.shadow)])) {
      if (!this.syncing(syncKind(p))) continue;
      const json = JSON.stringify(now[p]);
      if (json === s.shadow[p]) continue;
      if (json === undefined) delete s.shadow[p]; else s.shadow[p] = json;
      s.stamp[p] = Math.max(Date.now(), (s.stamp[p] ?? 0) + 1);
      changed = true;
    }
    if (!changed) return;
    this.syncTouch();
    clearTimeout(this.syncSoon);
    this.syncSoon = setTimeout(() => this.syncRun(), 5000);
  }

  /** Sync, or one kind of data, was just turned on. What is already in the folder wins; lists are put together. */
  syncJoin(...kinds) {
    const s = this.sync, now = Date.now(), flat = this.flatCfg();
    kinds = kinds.filter((k) => this.syncing(k));
    for (const p of Object.keys(s.stamp)) if (kinds.includes(syncKind(p))) { delete s.stamp[p]; delete s.shadow[p]; }
    // before any real change, and the PC that joined first comes before the next ones
    for (const [p, v] of Object.entries(flat)) if (kinds.includes(syncKind(p))) { s.stamp[p] = 1e10 - Math.floor(now / 1000); s.shadow[p] = JSON.stringify(v); }
    for (const k of kinds) s.join[k] = now;
    s.gen ||= now;
    this.syncFiles = {};
    this.syncState = "busy";
    this.syncTouch();
    return this.syncRun();
  }

  // ── events: kept 30 days with the PCs that saw each one, `by`: { id: when } ("" is this PC), 3 days while sync is off so that turning it on counts nothing twice ──

  /** An event at one moment. False when another PC already reported it: it is counted already. */
  notePoint(k, u, c, t, by = "") {
    const s = this.sync;
    let near = null;
    for (const e of s.log) {
      if (e.k !== k || e.u !== u || e.c !== c) continue;
      if (by in e.by) { if (by && e.by[by] === t) return false; continue; } // read before; two events of one PC are always two events
      const gap = Math.abs(e.t - t);
      if (gap < SYNC_NEAR && !(near && Math.abs(near.t - t) <= gap)) near = e;
    }
    const known = !!near;
    if (near) near.by[by] = t; else s.log.push(near = { k, u, c, t, d: 0, by: { [by]: t } });
    if (!by) near.n = ++s.seq;
    this.logTouch();
    return !known;
  }

  /** A stretch of time. Returns the part that no other PC has counted, and whether it is a session of its own. */
  noteSpan(k, u, c, from, to, by = "") {
    const s = this.sync;
    if (by && s.log.some((e) => e.k === k && e.u === u && e.c === c && e.by[by] === from && e.d === to - from)) return { ms: 0, first: false };
    const out = uncovered(s.log, k, u, c, from, to);
    s.log.push({ k, u, c, t: from, d: to - from, by: { [by]: from }, ...(by ? {} : { n: ++s.seq }) });
    this.logTouch();
    return out;
  }

  logTouch() {
    if (this.syncing("syncStats")) return this.syncTouch();
    const s = this.sync, limit = Date.now() - 3 * 864e5;
    if (s.log[0]?.t < limit) s.log = s.log.filter((e) => e.t + e.d > limit);
    this.dirty.add("sync");
    this.scheduleFlush();
  }

  /** One line of another PC's record. `count` is false when the figures already hold it: it is only remembered. */
  applyRow([, k, u, c, t, d], by, count) {
    if (k === "s" || k === "w" || k === "m") {
      const { ms, first } = this.noteSpan(k, u, c, t, t + d, by);
      if (count && ms > 0) this.addSpan(k, u, c, ms, first, t + d, d);
    } else if (this.notePoint(k, u, c, t, by) && count) {
      if (k === "h") this.addHabit(u, t); else if (k === "p") this.addPair(u, t); else this.addEvent(u, c, k === "j" ? "join" : "leave", t);
    }
  }

  // ── reading and writing ──

  /** One round: read what the others changed, then write what changed here. Runs every minute, and soon after a change. */
  async syncRun() {
    if (!this.syncing() || this.syncBusy) return;
    this.syncBusy = true;
    const was = this.syncState, gone = () => window.VoiceRadarLive !== this || !this.syncing();
    try {
      const fs = require("fs"), path = require("path"), root = this.syncRoot(), dir = this.syncFolder();
      if (!root || !fs.existsSync(root)) { this.syncState = "missing"; return; }
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      const done = { prefs: false, follows: false, stats: false };
      for (const f of fs.readdirSync(dir)) {
        if (!/^[a-z0-9]{8,24}\.json$/.test(f) || f === `${this.sync.id}.json`) continue; // copies made by OneDrive are left out
        const st = fs.statSync(path.join(dir, f)), key = `${st.mtimeMs}|${st.size}`;
        if (this.syncFiles[f] === key) continue;
        const p = await this.readShared(path.join(dir, f));
        if (gone()) return;
        if (p?.id !== f.slice(0, -5)) continue; // not complete yet: next round
        this.syncPeers.set(p.id, { name: fit(p.name, "").slice(0, 40), at: fit(p.at, 0) });
        if (p.f !== SYNC_FORMAT) { this.syncFiles[f] = key; continue; } // written by a later version of the plugin
        this.applyCfg(p, done);
        const all = !this.syncing("syncStats") || !Array.isArray(p.log) || await this.applyStats(p, path.join(dir, `${p.id}.base.json`), done);
        if (gone()) return;
        if (all) this.syncFiles[f] = key;
      }
      this.syncShow(done);
      if (this.syncDirty) this.syncWrite();
      this.syncState = "ok";
      this.syncedAt = Date.now();
    } catch (e) {
      this.syncState = "fail";
      if (was !== "fail") this.warn("sync failed", e);
    } finally {
      this.syncBusy = false;
      this.drawSyncState?.();
    }
  }

  /** What is not written yet, when the plugin or Discord stops. */
  syncLast() {
    if (!this.syncing() || !this.syncDirty || this.syncState !== "ok") return;
    try { this.syncWrite(); } catch (e) { this.warn("sync failed", e); }
  }

  /** A file of the folder, or null while OneDrive is still bringing it. */
  readShared(file) {
    return new Promise((done) => {
      setTimeout(() => done(null), 20000);
      require("fs").readFile(file, "utf8", (e, text) => { try { const x = e ? null : JSON.parse(text); done(x?.app === "VoiceRadar" ? x : null); } catch { done(null); } });
    });
  }

  /** The two files of this PC. */
  syncWrite() {
    const s = this.sync, fs = require("fs"), path = require("path"), dir = this.syncFolder(), now = Date.now(), stats = this.syncing("syncStats");
    const put = (name, data) => fs.writeFileSync(path.join(dir, name), JSON.stringify({ app: "VoiceRadar", f: SYNC_FORMAT, v: this.localVersion(), id: s.id, at: now, ...data }));
    const end = (e) => e.t + e.d;
    s.log = s.log.filter((e) => end(e) > now - SYNC_DAYS * 864e5).sort((a, b) => end(a) - end(b)).slice(-SYNC_MAX);
    for (const [p, ts] of Object.entries(s.stamp)) if (!(p in s.shadow) && ts < now - 400 * 864e5) delete s.stamp[p]; // removed long ago
    const rows = s.log.filter((e) => e.n).sort((a, b) => a.n - b.n).map((e) => [e.n, e.k, e.u, e.c, e.by[""], e.d]);
    if (stats && (s.baseSeq < 0 || now - s.baseAt > 864e5 || (rows[0]?.[0] ?? s.seq + 1) > s.baseSeq + 1)) {
      put(`${s.id}.base.json`, { gen: s.gen, seq: s.seq, peers: s.peers, erased: s.erased, forgot: s.forgot, stats: this.stats, days: this.trends.days, cs: this.trends.cs, habits: this.habits.users });
      s.baseAt = now; s.baseSeq = s.seq;
    }
    put(`${s.id}.json`, {
      name: s.host,
      cfg: Object.fromEntries(Object.entries(s.stamp).filter(([p]) => this.syncing(syncKind(p))).map(([p, ts]) => [p, [ts, p in s.shadow ? JSON.parse(s.shadow[p]) : null]])),
      ...(stats ? { gen: s.gen, seq: s.seq, log: rows, erased: s.erased, forgot: s.forgot,
        history: this.history.filter((e) => e.type === "join" || e.type === "leave"),
        seen: Object.fromEntries(Object.entries(this.habits.users).map(([uid, u]) => [uid, [u.lastSeen ?? 0, u.lastLeft ?? 0, u.absentFor ?? 0]])) } : {}),
    });
    this.syncDirty = false;
    this.dirty.add("sync");
    this.scheduleFlush();
  }

  /** Settings and follows of another PC: what changed there after its last change here. */
  applyCfg(p, done) {
    const s = this.sync, now = Date.now();
    for (const [key, entry] of Object.entries(p.cfg ?? {})) {
      const at = key.indexOf(":"), map = key.slice(0, at), id = key.slice(at + 1), kind = syncKind(key), ts = entry?.[0];
      if (!this.syncing(kind) || !(map === "set" ? SYNC_PREFS : SYNC_MAPS).includes(map === "set" ? id : map)) continue;
      if (!Number.isFinite(ts) || ts <= (s.stamp[key] ?? 0) || ts > now + 864e5) continue;
      if (entry[1] == null) {
        if (map === "set") continue;
        if (key in s.shadow && ts < s.join[kind]) { s.stamp[key] = now; this.syncTouch(); continue; } // removed there before this PC joined: lists are put together, so it stays
        delete this.cfg[map][id];
        delete s.shadow[key];
      } else {
        const v = map === "set" ? cleanSetting(id, entry[1]) : cleanFollow(map, id, entry[1]);
        if (v === undefined) continue;
        const old = map === "set" ? null : this.cfg[map][id];
        if (map === "set") this.cfg[id] = v;
        else if (old && typeof old === "object") { for (const k of Object.keys(old)) delete old[k]; Object.assign(old, v); } // an open panel holds this very object
        else this.cfg[map][id] = v;
        s.shadow[key] = JSON.stringify(v);
      }
      s.stamp[key] = ts;
      done[map === "set" ? "prefs" : "follows"] = true;
      this.syncTouch(); // a PC that only sees this one gets it too
    }
  }

  /** Activity of another PC. False when its record has not arrived yet. */
  async applyStats(p, baseFile, done) {
    const s = this.sync, now = Date.now();
    const rows = p.log.filter((r) => Array.isArray(r) && Number.isInteger(r[0]) && /^[jlspwmh]$/.test(r[1]) && /^[\d|]{0,50}$/.test(r[2]) && /^\d{0,22}$/.test(r[3]) && r[4] > 0 && r[4] < now + 864e5 && r[5] >= 0 && r[5] < 30 * 864e5);
    const seq = fit(p.seq, 0), known = s.peers[p.id]?.gen === p.gen ? s.peers[p.id] : null;
    let from = known ? known.seq : -1, mark = !known?.marked;
    if (from < 0 || (rows[0]?.[0] ?? seq + 1) > from + 1) {
      const b = await this.readShared(baseFile);
      if (!b || b.gen !== p.gen || window.VoiceRadarLive !== this || !this.syncing("syncStats")) return false;
      this.applyErased(b);
      this.mergeBase(b);
      from = Math.max(from, fit(b.seq, 0)); mark = true; done.stats = true;
      // that record already holds what it had read from the others
      for (const [id, x] of Object.entries(b.peers ?? {})) {
        const cur = s.peers[id];
        if (id !== s.id && id !== p.id && /^[a-z0-9]{8,24}$/.test(id) && (!cur || x.gen > cur.gen || (x.gen === cur.gen && x.seq > cur.seq))) s.peers[id] = { gen: x.gen, seq: x.seq, marked: false };
      }
    }
    if (this.applyErased(p)) done.stats = true;
    for (const r of rows) if (mark || r[0] > from) { this.applyRow(r, p.id, r[0] > from); if (r[0] > from) done.stats = true; }
    s.peers[p.id] = { gen: p.gen, seq: Math.max(from, seq), marked: true };
    if (this.mergeHistory(p.history)) done.stats = true;
    for (const [uid, x] of Object.entries(p.seen ?? {})) {
      const u = isId(uid) ? this.habits.users[uid] : null, [seen, left, absent] = fit(x, [0, 0, 0]);
      if (!u) continue;
      if (seen > (u.lastSeen ?? 0)) { u.lastSeen = seen; done.stats = true; }
      if (left > (u.lastLeft ?? 0)) { u.lastLeft = left; done.stats = true; }
      if (absent > (u.absentFor ?? 0)) u.absentFor = absent; // the other PC already told about this absence
    }
    this.dirty.add("sync");
    if (done.stats) for (const k of ["stats", "trends", "habits", "history", "digest"]) this.dirty.add(k);
    this.scheduleFlush();
    return true;
  }

  /** Put the whole record of another PC with this one. The same evenings may be in both: the larger figure is kept, never the sum. */
  mergeBase(b) {
    const before = this.digest ? this.digestSnapshot() : null, same = (k) => fit(b.erased?.[k], 0) === (this.sync.erased[k] ?? 0), sum = (o, f) => Object.values(o).reduce((n, x) => n + f(x), 0);
    if (same("stats")) {
      const { since, best, ...rest } = fit(b.stats, STATS_SHAPE), st = most(this.stats, rest);
      if (since) st.since = Math.min(st.since, since);
      if (best?.ms > (st.best?.ms ?? 0)) st.best = best;
      st.time.ms = sum(st.byUser, (o) => o.ms ?? 0);
    }
    const days = this.trends.days;
    for (const [key, day] of Object.entries(fit(b.days, DAYS_SHAPE))) {
      const d = days[key] = most(days[key] ?? { j: 0, ms: 0, u: {} }, day);
      d.j = sum(d.u, (x) => x[0]); d.ms = sum(d.u, (x) => x[1]); // the total is the one of its people
    }
    if (/^\d{4}-\d\d-\d\d$/.test(b.cs) && b.cs < this.trends.cs) this.trends.cs = b.cs;
    if (same("habits")) for (const [uid, x] of Object.entries(fit(b.habits, HABITS_SHAPE))) {
      if (!isId(uid) || (this.sync.forgot[uid] ?? 0) !== fit(b.forgot?.[uid], 0)) continue;
      const mine = this.habits.users[uid], since = Math.min(mine?.since || Infinity, x.since || Date.now());
      const u = this.habits.users[uid] = most(mine ?? { name: "", slots: {}, last: {} }, x);
      u.since = since; u.total = sum(u.slots, (n) => n);
    }
    // the next summary tells what is new, not what was merged
    if (before) {
      const after = this.digestSnapshot(), g = this.digest;
      for (const k of ["join", "leave", "ms"]) g[k] = (g[k] ?? 0) + after[k] - before[k];
      for (const k of ["byHour", "byDay"]) if (g[k]) g[k] = g[k].map((n, x) => n + after[k][x] - before[k][x]);
      for (const k of ["byUser", "byChannel"]) for (const [id, o] of Object.entries(after[k])) {
        const x = ((g[k] ??= {})[id] ??= { name: o.name, join: 0, ms: 0 }), y = before[k][id];
        x.join += o.join - (y?.join ?? 0); x.ms = (x.ms ?? 0) + o.ms - (y?.ms ?? 0);
      }
    }
  }

  /** Lines of history that this PC does not have. The same event seen by both is a few moments apart. */
  mergeHistory(list) {
    const since = this.sync.erased.history ?? 0, key = (e) => [e.type, e.sid ? `s${e.sid}` : e.uid, e.cid, e.msg ? 1 : 0].join("|");
    const theirs = (Array.isArray(list) ? list : []).slice(0, HISTORY_MAX).filter((e) => (e?.type === "join" || e?.type === "leave") && isId(e.uid) && isId(e.cid) && e.ts > since && e.ts < Date.now() + 864e5);
    const left = new Map();
    for (const e of this.history) { const k = key(e); (left.get(k) ?? left.set(k, []).get(k)).push(e.ts); }
    const take = (e, ok) => { const at = left.get(key(e)) ?? [], x = at.findIndex((ts) => ok(Math.abs(ts - e.ts))); if (x >= 0) at.splice(x, 1); return x >= 0; };
    const fresh = theirs.filter((e) => !take(e, (gap) => gap === 0)).filter((e) => !take(e, (gap) => gap < SYNC_NEAR));
    if (!fresh.length) return false;
    const last = this.history.length >= HISTORY_MAX ? this.history[this.history.length - 1].ts : 0;
    const add = fresh.filter((e) => e.ts > last).map((e) => ({ ts: e.ts, uid: e.uid, name: fit(e.name, ""), cid: e.cid, channel: fit(e.channel, "") || null, guild: fit(e.guild, "") || null, type: e.type,
      ...(e.dur > 0 ? { dur: fit(e.dur, 0) } : {}), ...(e.squad ? { squad: fit(e.squad, ""), sid: fit(e.sid, "") } : {}), ...(e.msg ? { msg: fit(e.msg, "") } : {}) }));
    if (!add.length) return false;
    this.history = [...this.history, ...add].sort((a, b) => b.ts - a.ts).slice(0, HISTORY_MAX);
    return true;
  }

  // ── erasing goes to every PC: otherwise the others would bring the data back ──

  /** "stats", "habits" or "history", from the buttons of Settings > Data. */
  eraseData(kind) {
    const now = Date.now();
    if (this.syncing("syncStats")) { this.sync.erased[kind] = now; this.syncTouch(); }
    this.wipe(kind, now);
    this.flush();
  }

  forgetHabits(list) {
    for (const uid of list) {
      delete this.habits.users[uid];
      if (this.syncing("syncStats")) { this.sync.forgot[uid] = Date.now(); this.syncTouch(); }
    }
    this.dirty.add("habits");
    this.flush();
  }

  /** Empty one kind of data up to a date; what was seen after it is counted again from the events. */
  wipe(kind, until) {
    const later = this.sync.log.filter((e) => e.t + e.d > until).sort((a, b) => a.t - b.t);
    if (kind === "history") this.history = this.history.filter((e) => e.ts > until);
    if (kind === "habits") { this.habits = { users: {} }; for (const e of later) if (e.k === "h") this.addHabit(e.u, e.t); }
    if (kind === "stats") {
      this.stats = this.emptyStats();
      this.stats.since = until;
      const done = [];
      for (const e of later) {
        if (e.k === "j" || e.k === "l") this.addEvent(e.u, e.c, e.k === "j" ? "join" : "leave", e.t, false);
        else if (e.k === "p") this.addPair(e.u, e.t);
        else if (e.k !== "h") { const { ms, first } = uncovered(done, e.k, e.u, e.c, e.t, e.t + e.d); done.push(e); if (ms > 0) this.addSpan(e.k, e.u, e.c, ms, first, e.t + e.d, e.d, false); }
      }
    }
    this.dirty.add(kind);
    this.scheduleFlush();
  }

  /** What another PC erased since. */
  applyErased(p) {
    const s = this.sync, limit = Date.now() + 864e5;
    let any = false;
    for (const kind of ["stats", "habits", "history"]) {
      const ts = fit(p.erased?.[kind], 0);
      if (ts <= (s.erased[kind] ?? 0) || ts > limit) continue;
      s.erased[kind] = ts; this.wipe(kind, ts); any = true;
    }
    for (const [uid, x] of Object.entries(p.forgot ?? {})) {
      const ts = fit(x, 0);
      if (!isId(uid) || ts <= (s.forgot[uid] ?? 0) || ts > limit) continue;
      s.forgot[uid] = ts;
      delete this.habits.users[uid];
      for (const e of s.log) if (e.k === "h" && e.u === uid && e.t > ts) this.addHabit(uid, e.t);
      this.dirty.add("habits"); any = true;
    }
    if (any) this.syncTouch();
    return any;
  }

  /** After a round that changed something: save it and show it, without closing or moving what is open. */
  syncShow({ prefs, follows, stats }) {
    if (!prefs && !follows && !stats) return;
    if (prefs || follows) { this.trackedIds = null; this.writeCfg(); this.seedSquads(); }
    if (prefs) { this.renderButton(); this.syncLook(); }
    const e = this.sheet?.entry;
    if (e?.kind === "squad" && !this.cfg.squads[e.id]) this.closeSheet();
    const typing = this.modal?.contains(document.activeElement) && document.activeElement.matches("input:not([type=checkbox]),textarea,select");
    if (prefs && this.modal && !this.sheet && !this.palette && !this.tour && !typing) this.refreshModal?.(); else this.liveRefresh?.();
  }

  /** One line for Settings > Data. */
  syncStatus() {
    if (this.syncState === "missing") return this.t(this.syncRoot() ? "sync.missing" : "sync.noDir");
    if (this.syncState === "fail") return this.t("sync.fail");
    if (this.syncState !== "ok") return this.t("upd.busy");
    const names = [...new Set([...this.syncPeers.values()].filter((p) => p.at > Date.now() - 30 * 864e5).map((p) => p.name || "PC"))];
    return this.t(names.length ? "sync.with" : "sync.alone", { time: this.clock(this.syncedAt), names: names.join(", ") });
  }

  // ───────────────────────── notifications helpers ─────────────────────────

  pushHistory(entry) {
    this.history.unshift(entry);
    if (this.history.length > HISTORY_MAX) this.history.length = HISTORY_MAX;
    this.saveHistory();
    if (this.renderHistory) this.renderHistory();
  }

  isDnd() {
    const me = this.UserStore.getCurrentUser()?.id;
    try { return this.PresenceStore?.getStatus(me) === "dnd"; } catch { return false; }
  }

  /** Display name from Discord's cache. A user Discord has not loaded falls back to `keep` (a name saved earlier), then to the raw ID. */
  userName(uid, keep) {
    const u = this.UserStore?.getUser(uid);
    return u?.globalName || u?.username || keep || uid;
  }

  /** Ask Discord for users missing from its cache, once each, then redraw so saved IDs turn into names. */
  resolveUsers(ids, done) {
    // Discord's "fetch user by ID" helper has a minified export name: find it by what its code does
    this.UserFetcher ??= (() => {
      let fn = false;
      BdApi.Webpack.getModule((m) => {
        if (!m || (typeof m !== "object" && typeof m !== "function")) return false;
        try { for (const k of Object.keys(m)) { const f = m[k]; if (typeof f === "function" && f.length === 1) { const src = String(f); if (src.length < 700 && src.includes("USER_UPDATE") && /\.USER\(\w+\)/.test(src) && src.includes("getUser")) { fn = f; return true; } } } } catch {}
        return false;
      });
      return fn;
    })();
    const fetcher = this.UserFetcher;
    if (!fetcher) return;
    const todo = ids.filter((id) => /^\d{15,}$/.test(id) && !this.UserStore?.getUser(id) && !(this.userAsked ??= new Set()).has(id)).slice(0, 20);
    if (!todo.length) return;
    todo.forEach((id) => this.userAsked.add(id));
    Promise.allSettled(todo.map((id) => fetcher(id))).then(() => done?.());
  }

  formatNames(ids) {
    const names = ids.map((id) => this.userName(id));
    if (names.length === 1) return names[0];
    if (names.length <= 3) return `${names.slice(0, -1).join(", ")} ${this.t("names.and")} ${names.at(-1)}`;
    return this.t("names.andOthers", { list: names.slice(0, 2).join(", "), n: names.length - 2 });
  }

  /** Localized "X joined/left Y" sentence. */
  describe(type, names, channelName, guildName, plural) {
    const where = `${channelName ?? "?"}${guildName ? ` (${guildName})` : ""}`;
    return this.t(`msg.${type}.${plural ? "many" : "one"}`, { names, where });
  }

  deliver(ids, channelId, type, sound = "", extra = {}) {
    if (this.cfg.skipOwnChannel && this.SelectedChannelStore?.getVoiceChannelId?.() === channelId) return this.trace("alert", `${type} skipped: my own channel`);
    const channel = this.ChannelStore.getChannel(channelId);
    const guild = channel?.guild_id ? this.GuildStore.getGuild(channel.guild_id) : null;
    const msg = extra.msg ?? this.describe(type, this.formatNames(ids), channel?.name ?? channelId, guild?.name, ids.length > 1);

    // a priority person gets through a pause, quiet hours, focus mode and Do Not Disturb
    const held = extra.vip ? null : this.muteReason();
    if (held) this.trace("alert", `${type} held back: ${held}`);
    if (held) return this.addMissed(ids, channelId, type, msg, held);

    this.emit(msg, channelId, type, ids[0], { names: ids.length ? this.formatNames(ids) : "", tip: ids.map((id) => this.userName(id)).join(", "), avatars: ids, game: type === "join" ? this.gamesLine(ids) : "", ...extra, sound, silent: !extra.vip && this.quietState() === "silent", single: ids.length === 1 && !extra.avatars?.length });
  }

  /** A notice that is not about a voice channel (absence, summary): same filters, no Join button. */
  notify(msg, { uid = null, title, sound = "", action = null, glyph = "bell" } = {}) {
    if (this.cfg.skipDnd && this.isDnd()) return;
    const quiet = this.quietState();
    if (quiet === "mute") return;
    this.emit(msg, null, "info", uid, { title, sound, icon: glyph, silent: quiet === "silent", noJoin: true, action, single: !!uid });
  }

  /** Output a notification according to the user's settings (toast, Windows notification, sound). */
  emit(msg, channelId, type, firstUid, { sound = "", silent = false, ...extra } = {}) {
    if (channelId) this.lastAlert = { cid: channelId, ts: Date.now() };
    this.trace("alert", `${type} shown: ${this.cfg.mode}${silent ? ", silent" : ""}`);
    if (this.cfg.mode === "discord" || this.cfg.mode === "both") this.showToast(msg, channelId, type, firstUid, extra);
    if (this.cfg.mode === "windows" || this.cfg.mode === "both") this.showWindows([msg, type === "join" && extra.game, extra.unusual && this.t("badge.unusual")].filter(Boolean).join(" · "), channelId, extra.title, extra.action?.run);
    if (this.cfg.sound && !silent) this.playSound(type, sound);
  }

  /** Fire a fake "join" notification so the user can preview their settings. */
  testNotification() {
    const me = this.UserStore.getCurrentUser();
    const channelId = this.SelectedChannelStore?.getChannelId?.();
    const channel = this.ChannelStore.getChannel(channelId);
    const guild = channel?.guild_id ? this.GuildStore.getGuild(channel.guild_id) : null;
    const msg = this.describe("join", me?.globalName || me?.username || "VoiceRadar", channel?.name ?? "test", guild?.name, false);
    this.emit(msg, channelId, "join", me?.id, { single: true, names: me?.globalName || me?.username || "VoiceRadar" });
  }

  // ───────────────────────── notifications ─────────────────────────

  /** Who else is in the channel of an alert about `about`: the names, what is left to count, and the full list. Bots are left out, followed people come first. */
  whoIsThere(cid, about) {
    const inside = [...this.current].filter(([uid, c]) => c === cid && !this.UserStore?.getUser(uid)?.bot).map(([uid]) => uid);
    const known = (uid) => !!this.UserStore?.getUser(uid), rank = (uid) => (this.isTracked(uid) ? 0 : known(uid) ? 1 : 2);
    const others = inside.filter((uid) => !about.includes(uid)).sort((a, b) => rank(a) - rank(b)), gone = about.length === 1 && !inside.includes(about[0]);
    if (!others.length) return { inside, others, text: gone ? this.t("who.gone") : about.length === 1 ? this.t("who.alone") : "", more: "" };
    const shown = others.filter(known).slice(0, others.length < 4 ? 3 : others.length === 4 ? 2 : 3), rest = others.length - shown.length;
    const names = rest ? shown.map((uid) => this.userName(uid)).join(", ") : this.formatNames(shown);
    return { inside, others, tip: others.filter(known).map((uid) => this.userName(uid)).join(", "),
      text: !shown.length ? (rest === 1 ? this.t("live.countOne") : this.t("live.count", { n: rest })) : this.t(gone ? "who.still" : "who.with", { names }),
      more: !rest || !shown.length ? "" : rest === 1 ? this.t("who.moreOne") : this.t("who.more", { n: rest }) };
  }

  showToast(msg, channelId, type, firstUid, extra = {}) {
    this.syncAccentInk();
    // every alert has the same four parts: a 44px lead, what happened, who, where; then its buttons on one row
    const t = this.t.bind(this);
    const avatarOf = (uid) => this.avatarOf(uid);
    const people = extra.avatars?.length ? extra.avatars : firstUid ? [firstUid] : [];
    const lead = !people.length ? h("div", { class: "pc-toast-lead" }, icon(extra.icon ?? "bell", 20))
      : people.length === 1 ? h("div", { class: "pc-toast-lead" }, avatarOf(people[0]))
      : h("div", { class: `pc-toast-lead many${people.length === 2 ? " two" : ""}` }, people.slice(0, people.length > 4 ? 3 : 4).map(avatarOf),
        people.length > 4 ? h("div", { class: "pc-avatar rest", textContent: `+${Math.min(99, people.length - 3)}` }) : null);

    let timer = null;
    const dismiss = () => { clearTimeout(timer); this.liveListeners?.delete(draw); toast.remove(); };
    const button = (cls, key, run, tip) => h("button", { class: `pc-btn ${cls}sm`, textContent: t(key), title: tip ?? "", onclick: () => { run(); dismiss(); } });
    const glyph = (name, key, tip, run) => h("button", { class: "pc-btn ghost sm pc-toast-ic", title: `${t(key)}: ${t(tip)}`, "aria-label": `${t(key)}: ${t(tip)}`, onclick: run }, icon(name, 16));
    const channel = channelId ? this.ChannelStore?.getChannel(channelId) : null, guild = channel?.guild_id ? this.GuildStore?.getGuild(channel.guild_id) : null;
    // the toast body is deliberately not clickable: joining requires an explicit click on a button
    const canJoin = channelId && !extra.noJoin && type !== "leave" && this.SelectedChannelStore?.getVoiceChannelId?.() !== channelId;
    const actions = [
      extra.action ? h("button", { class: "pc-btn sm", textContent: extra.action.label, onclick: () => { extra.action.run(); dismiss(); } }) : null,
      canJoin ? button("", "toast.join", () => this.joinChannel(channelId, true)) : null,
      ...(extra.ask ?? []).map((id) => h("button", { class: "pc-btn ghost sm ask", textContent: t("near.ask", { name: short(this.userName(id), 14) }), title: `${this.userName(id)}: ${t("msg.tip")}`, onclick: () => { this.openDM(id); dismiss(); } })),
      canJoin && !extra.ask?.length ? button("ghost ", "toast.joinMuted", () => this.joinChannel(channelId, true, true)) : null,
      // looking first must not cost the Join button: the toast stays
      channelId && type !== "leave" ? glyph("eye", "view.open", "view.tip", () => { keep(); this.viewChannel(channelId); }) : null,
      // a message button for alerts about one person (not a squad, not the summary); an icon beside Join, where two more words would not fit
      !firstUid || !extra.single ? null : canJoin ? glyph("message", "msg.open", "msg.tip", () => { this.openDM(firstUid); dismiss(); }) : button("ghost ", "msg.open", () => this.openDM(firstUid), t("msg.tip"))].filter(Boolean);
    const whereEl = h("div", { class: "pc-toast-where" }), whoEl = h("div", { class: "pc-toast-who", "aria-live": "off" }), withWho = channelId && type !== "leave";
    /** Where and who, again at every arrival and departure while the toast is on screen. */
    const draw = () => {
      if (toast.dataset.in && !toast.isConnected) return this.liveListeners?.delete(draw); // pushed out by newer alerts
      const { n, max } = channelId ? this.seats(channelId) : { n: 0, max: 0 };
      const where = !channelId ? "" : [extra.place || (channel?.name !== extra.names && channel?.name), extra.place ? "" : guild?.name, max ? `${n}/${max}` : n > 1 && !withWho ? t("live.count", { n }) : ""].filter(Boolean).join(" · ");
      if (whereEl.textContent !== where) whereEl.textContent = whereEl.title = where;
      if (!withWho) return;
      const who = this.whoIsThere(channelId, people);
      // looked at, then joined or emptied: nothing left to decide
      if (toast.dataset.kept && (!who.inside.length || who.inside.includes(this.UserStore?.getCurrentUser()?.id))) return dismiss();
      const key = JSON.stringify([who.text, who.more, who.tip]);
      if (whoEl.dataset.key === key) return;
      whoEl.dataset.key = key;
      whoEl.title = who.tip || who.text;
      whoEl.replaceChildren(...[who.text, who.more].filter(Boolean).map((textContent) => h("span", { textContent })));
      this.resolveUsers(who.others, () => draw());
    };
    /** After a look at the channel, the toast waits for an answer: no countdown, and one per channel. */
    const keep = () => {
      clearTimeout(timer);
      for (const other of [...this.toastHost.children]) if (other !== toast && other.dataset.kept === channelId) other.remove();
      toast.dataset.kept = channelId;
      toast.querySelector(".pc-toast-bar")?.remove();
    };
    const toast = h("div", { class: `pc-toast ${type}`, role: "status", onkeydown: (e) => { if (e.key === "Escape") { e.stopPropagation(); dismiss(); } } },
      lead,
      h("div", { class: "pc-toast-body" },
        h("div", { class: "pc-toast-title" }, h("i"), extra.vip ? icon("star", 12) : null, h("span", { textContent: extra.title ?? t(`toast.k.${type}`), title: extra.title ?? "" }),
          extra.figure ? h("b", { textContent: extra.figure }) : null,
          extra.unusual ? h("span", { class: "pc-badge warn", textContent: t("badge.unusual"), title: t("badge.unusualTip") }) : null),
        h("div", { class: "pc-toast-msg", textContent: extra.names || msg, title: extra.tip ?? "" }),
        extra.game ? gameLine(extra.game) : null,
        whereEl, whoEl,
        extra.note ? h("div", { class: "pc-toast-where", textContent: extra.note, title: extra.note }) : null),
      h("button", { class: "pc-toast-x", title: t("toast.close"), "aria-label": t("toast.close"), onclick: dismiss }, icon("x", 16)),
      actions.length ? h("div", { class: "pc-toast-actions" }, actions) : null);
    if (extra.color) toast.style.setProperty("--tc", extra.color);
    this.toastHost.className = `pc-toasts ${TOAST_POS.includes(this.cfg.toastPos) ? this.cfg.toastPos : "br"}`;
    draw();
    this.toastHost.append(toast);
    toast.dataset.in = "1";
    if (channelId) this.liveListeners?.add(draw);
    // a burst of alerts must not fill the screen: the oldest ones leave first (they stay in the history), those looked at last
    while (this.toastHost.children.length > TOASTS_MAX) ([...this.toastHost.children].slice(0, -1).find((e) => !e.dataset.kept) ?? this.toastHost.firstChild).remove();
    // the bar shows the time left; pointing at the toast or tabbing into it holds it
    let left = this.cfg.toastSecs * 1000, since = 0;
    if (left <= 0) return;
    const line = h("i", { class: "pc-toast-bar" });
    line.style.animationDuration = `${left}ms`;
    toast.append(line);
    const run = () => { clearTimeout(timer); toast.classList.remove("held"); if (toast.dataset.kept) return; since = Date.now(); timer = setTimeout(dismiss, left); };
    const hold = () => { if (toast.classList.contains("held")) return; clearTimeout(timer); left = Math.max(1000, left - (Date.now() - since)); toast.classList.add("held"); };
    const free = () => { if (toast.classList.contains("held") && !toast.matches(":hover") && !toast.contains(document.activeElement)) run(); };
    toast.addEventListener("mouseenter", hold);
    toast.addEventListener("focusin", hold);
    toast.addEventListener("mouseleave", () => free());
    toast.addEventListener("focusout", () => setTimeout(free));
    run();
  }

  showWindows(msg, channelId, title, onOpen = null) {
    try {
      const n = new Notification(title ?? "VoiceRadar", { body: msg, silent: true });
      // web notifications cannot carry action buttons: a click only opens the channel, it never joins it
      n.onclick = () => {
        if (onOpen) { this.focusApp(); onOpen(); } else if (channelId) this.joinChannel(channelId, false); else this.focusApp();
        n.close();
      };
    } catch (e) {
      this.warn("Windows notification failed", e);
    }
  }

  /** Bring the Discord window to the front, even from the tray, minimized or behind another window. */
  focusApp() {
    try {
      const w = globalThis.DiscordNative?.window;
      w?.restore?.();
      w?.focus?.();
    } catch (e) { this.warn("could not focus the window", e); }
    window.focus();
  }

  /** Open the channel in the UI. */
  openChannel(channelId) {
    const ch = this.ChannelStore?.getChannel(channelId);
    try {
      this.Transition?.transitionTo(`/channels/${ch?.guild_id ?? "@me"}/${channelId}`);
    } catch (e) { this.warn("navigation failed", e); }
  }

  /** Go and see a channel without connecting to it: what covers Discord closes, the voice call stays as it is. */
  viewChannel(channelId) {
    this.trace("action", `view: ${this.Transition ? "opened" : "navigation not found"}`);
    this.closePeek();
    this.closeModal?.();
    this.openChannel(channelId);
    this.focusApp();
  }

  /** Show the window on the channel; when `voice` is true also connect to it (optionally muted). */
  /** Open the private conversation with a person. It never sends anything: writing is up to the user. */
  async openDM(uid) {
    if (uid === this.UserStore?.getCurrentUser()?.id) return BdApi.UI.showToast(this.t("msg.self"), { type: "info" }); // the test alert is about me
    try {
      const cid = await this.PrivateChannels?.ensurePrivateChannel(uid);
      if (!cid) throw new Error("no conversation");
      this.trace("action", `conversation: ${this.Transition ? "opened" : "navigation not found"}`);
      this.closeModal?.();
      this.Transition?.transitionTo(`/channels/@me/${cid}`);
      this.focusApp();
    } catch (e) {
      this.warn("could not open the conversation", e);
      BdApi.UI.showToast(this.t("msg.fail"), { type: "error" });
    }
  }

  joinChannel(channelId, voice, muted = false) {
    this.focusApp();
    this.openChannel(channelId);
    if (!voice) return;
    try {
      // mute first, so nothing is ever transmitted when arriving
      if (muted) {
        const media = BdApi.Webpack.getModule((m) => typeof m?.toggleSelfMute === "function", { searchExports: true });
        const store = BdApi.Webpack.getStore("MediaEngineStore");
        if (media && !store?.isSelfMute?.()) media.toggleSelfMute();
      }
      this.trace("action", `join${muted ? " muted" : ""}: ${this.ChannelActions ? "asked Discord" : "Discord function not found"}`);
      this.ChannelActions?.selectVoiceChannel(channelId);
      // connecting can make Discord restore the previous view: open the voice channel again once it settled
      setTimeout(() => { this.focusApp(); this.openChannel(channelId); }, 400);
    } catch (e) { this.warn("voice connection failed", e); }
  }

  // ───────────────────────── sounds ─────────────────────────

  getSoundModule() {
    if (this.soundMod !== undefined) return this.soundMod;
    const { Webpack } = BdApi;
    this.soundMod =
      Webpack.getModule((m) => typeof m?.playNotificationSound === "function", { searchExports: true }) ??
      Webpack.getByKeys("playSound", "createSound") ??
      Webpack.getModule((m) => typeof m?.playSound === "function", { searchExports: true }) ??
      Webpack.getByKeys("playSound") ??
      Webpack.getModule((m) => typeof m?.createSound === "function", { searchExports: true }) ??
      null;
    console.log("[VoiceRadar] Discord sound module:", this.soundMod ? Object.keys(this.soundMod) : "not found");
    return this.soundMod;
  }

  /**
   * Run `fn` while recording every media element that starts playing, so a long Discord sound (call ring) can be stopped
   * even when the sound module hands back nothing to stop it with. The hook is removed again shortly after.
   */
  captureAudio(fn) {
    const proto = globalThis.HTMLMediaElement?.prototype;
    const caught = new Set();
    if (proto) {
      const orig = proto.play;
      const hook = function (...args) { caught.add(this); return orig.apply(this, args); };
      proto.play = hook;
      setTimeout(() => { if (proto.play === hook) proto.play = orig; }, 500);
    }
    try { fn(); } catch (e) { this.warn("Discord sound failed", e); }
    this.activeSounds.push(() => { for (const a of caught) { try { a.loop = false; a.pause(); a.currentTime = 0; } catch {} } });
  }

  tryDiscordSound(name) {
    const m = this.getSoundModule();
    if (!m) return false;
    this.lastSoundName = name;
    try {
      // current Discord builds expose playNotificationSound(name, volume); older ones playSound / createSound
      // keep whatever the module returns so a long sound (call ring) can be stopped from the test button
      const keep = (v) => this.activeSounds.push(v);
      if (typeof m.playNotificationSound === "function") { this.captureAudio(() => keep(m.playNotificationSound(name, this.cfg.volume))); return true; }
      if (typeof m.playSound === "function") { this.captureAudio(() => keep(m.playSound(name, this.cfg.volume))); return true; }
      if (typeof m.createSound === "function") { this.captureAudio(() => { const snd = m.createSound(name, this.cfg.volume); snd?.play?.(); keep(snd); }); return true; }
    } catch (e) {
      this.warn("Discord sound failed", e);
    }
    return false;
  }

  /** Stop every sound started by the plugin (Discord sound handles and built-in oscillators). */
  stopSounds() {
    const list = this.activeSounds.splice(0);
    console.log("[VoiceRadar] stopping sounds:", list.map((x) => (x && typeof x === "object" ? `object(${Object.keys(x).slice(0, 8)})` : typeof x)));
    for (const h of list) {
      try {
        if (typeof h === "function") h();
        else if (h && typeof h === "object") {
          if (typeof h.loop === "boolean") h.loop = false;
          for (const k of ["stop", "pause", "destroy", "dispose"]) if (typeof h[k] === "function") { h[k](); break; }
        }
      } catch (e) { this.warn("stop sound failed", e); }
    }
    // some builds expose a module-level stop instead of a handle
    const m = this.soundMod;
    for (const k of ["stopSound", "stopSounds", "stopAllSounds"]) {
      try { if (typeof m?.[k] === "function") m[k](this.lastSoundName); } catch {}
    }
  }

  /** Synthesized two-note chime (Web Audio): rising for joins, falling for leaves. */
  playBuiltin(type) {
    try {
      const ctx = (this.audioCtx ??= new (window.AudioContext || window.webkitAudioContext)());
      if (ctx.state === "suspended") ctx.resume();
      const notes = type === "leave" ? [660, 440] : [660, 880];
      const vol = Math.max(0.01, this.cfg.volume) * 0.35;
      notes.forEach((freq, i) => {
        const t0 = ctx.currentTime + i * 0.13;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.2);
        this.activeSounds.push(() => { try { gain.gain.cancelScheduledValues(0); gain.gain.value = 0; osc.stop(); } catch {} });
      });
      return true;
    } catch (e) {
      this.warn("built-in beep failed", e);
      return false;
    }
  }

  /** Returns "discord" | "builtin" | "fallback" (Discord requested but beep used) | "none". */
  playSound(type, override = "") {
    const played = this.startSound(type, override);
    this.trace("sound", `${type}: ${{ discord: "Discord sound", builtin: "built-in sound", fallback: "Discord sound failed, built-in sound used", none: "nothing could play" }[played]}`);
    return played;
  }

  startSound(type, override) {
    this.activeSounds = this.activeSounds.filter(Boolean).slice(-8);
    const name = override || (type === "leave" ? this.cfg.soundLeave : this.cfg.soundJoin);
    if (this.cfg.soundSource === "discord") {
      if (this.tryDiscordSound(name)) return "discord";
      return this.playBuiltin(type) ? "fallback" : "none";
    }
    return this.playBuiltin(type) ? "builtin" : "none";
  }

  // ───────────────────────── context menus ─────────────────────────

  setChannelFlag(id, flag) {
    const rule = (this.cfg.channels[id] ??= this.newChannelRule());
    rule[flag] = !rule[flag];
    const r = this.cfg.channels[id];
    if (!r.join && !r.leave && r.filterMode === "off" && !r.filterUsers.length && !r.sound && !r.from && !r.minUsers) delete this.cfg.channels[id];
    this.save();
  }

  setUserFlag(id, flag) {
    const rule = (this.cfg.users[id] ??= { join: false, leave: false });
    rule[flag] = !rule[flag];
    if (!rule.join && !rule.leave && !rule.vip && !rule.sound && !rule.color && !rule.from && !rule.onlyChannel && !rule.game && !rule.stream) delete this.cfg.users[id];
    this.save();
  }

  createSquad(members = []) {
    const n = Object.keys(this.cfg.squads).length;
    const id = (() => { let k = Date.now(); while (this.cfg.squads[`sq${k.toString(36)}`]) k++; return `sq${k.toString(36)}`; })(); // several can be created at once by an import
    this.cfg.squads[id] = {
      name: this.t("squads.defaultName", { n: n + 1 }),
      color: SQUAD_COLORS[n % SQUAD_COLORS.length],
      members: [...members], minPresent: 2, sound: "", enabled: true, scope: "channel", vip: false,
    };
    this.save();
    this.seedSquads();
    return id;
  }

  /** A squad as a short text code that can be pasted in any chat: "VR1:" + base64 of its settings. */
  squadCode(sq) {
    const data = { n: sq.name, c: sq.color, m: sq.members, p: sq.minPresent, s: sq.scope ?? "channel", v: !!sq.vip };
    return `VR1:${btoa(unescape(encodeURIComponent(JSON.stringify(data))))}`;
  }

  /** Create a squad from a share code. Returns the new squad id, or null when the code is not valid. Everything is checked: a code is text from someone else. */
  importSquad(code) {
    try {
      const m = /^VR1:([A-Za-z0-9+/=]+)$/.exec(String(code).trim());
      if (!m) return null;
      const d = JSON.parse(decodeURIComponent(escape(atob(m[1]))));
      const members = [...new Set(Array.isArray(d.m) ? d.m.filter((x) => /^\d{15,22}$/.test(x)) : [])].slice(0, 50);
      if (!members.length) return null;
      const id = this.createSquad(members), sq = this.cfg.squads[id];
      if (typeof d.n === "string" && d.n.trim()) sq.name = d.n.trim().slice(0, 32);
      if (SQUAD_COLORS.includes(d.c)) sq.color = d.c;
      sq.minPresent = Math.min(Math.max(2, Number(d.p) | 0 || 2), Math.max(2, members.length));
      if (d.s === "guild") sq.scope = "guild";
      sq.vip = d.v === true;
      this.save();
      this.seedSquads();
      return id;
    } catch { return null; }
  }

  /**
   * The one VoiceRadar entry of a Discord menu. Discord caps a submenu at 360px, then hides the rest behind a scroll: about 8 lines.
   * A "toggle" is a React hook in BetterDiscord: their number must not change while a menu is open, so grey one out, never remove it. `sections` always come in the same order (join, alerts, squads, card);
   * empty ones are left out and a line separates the others. `state` shows under the name, so it reads without opening the submenu.
   */
  addMenu(tree, id, state, sections) {
    const children = tree?.props?.children;
    if (!Array.isArray(children)) return;
    const items = sections.map((s) => s.filter(Boolean)).filter((s) => s.length).flatMap((s, i) => (i ? [{ type: "separator" }, ...s] : s));
    children.push(BdApi.ContextMenu.buildItem({ type: "separator" }), BdApi.ContextMenu.buildItem({ type: "submenu", label: "VoiceRadar", subtext: state.filter(Boolean).join(" · "), id, items }));
  }

  /** Followed, alerts off (a rule that keeps its settings) or not followed. */
  ruleState(rule) { return this.t(rule?.join || rule?.leave || rule?.game || rule?.stream ? "menu.stFollowing" : rule ? "menu.stOff" : "menu.stNone"); }

  patchChannelMenu(tree, props) {
    const channel = props?.channel;
    if (!channel || ![2, 13].includes(channel.type)) return; // voice and stage channels only
    const t = this.t.bind(this), cid = channel.id, rule = this.cfg.channels[cid];
    // people in voice right now (not me, not bots), to put them all in a squad at once
    const me = this.UserStore?.getCurrentUser()?.id;
    const inside = Object.keys(this.VoiceStateStore?.getVoiceStatesForChannel?.(cid) ?? {});
    const here = inside.filter((id) => id !== me && !this.UserStore?.getUser(id)?.bot);
    const flag = (k, label) => ({ type: "toggle", id: `pc-${k}`, label: t(label), checked: !!rule?.[k], action: () => this.setChannelFlag(cid, k) });
    const newSquad = { type: "text", id: "pc-ch-sq-new", label: t("menu.newSquadHere"), action: () => this.openEntry("squad", this.createSquad(here)) };
    const squads = Object.entries(this.cfg.squads).map(([sid, sq]) => {
      const missing = here.filter((id) => !sq.members.includes(id));
      return {
        type: "text", id: `pc-ch-sq-${sid}`, label: sq.name, subtext: missing.length ? t("menu.toAdd", { n: missing.length }) : t("menu.allIn"), disabled: !missing.length,
        action: () => {
          sq.members.push(...missing.filter((id) => !sq.members.includes(id)));
          this.save();
          this.seedSquads();
          BdApi.UI.showToast(t("menu.addedTo", { n: missing.length, name: sq.name }), { type: "success" });
        },
      };
    });
    this.addMenu(tree, "presence-checker-channel", [inside.length === 1 ? t("live.countOne") : inside.length ? t("live.count", { n: inside.length }) : "", this.ruleState(rule)], [
      // a click on the channel already joins it: only what Discord does not offer
      inside.includes(me) ? [] : [this.seats(cid).full
        ? { type: "text", id: "pc-ch-room", label: t(this.roomWatch.has(cid) ? "menu.roomOff" : "room.notify"), action: () => this.toggleRoom(cid) }
        : { type: "text", id: "pc-ch-muted", label: t("toast.joinMuted"), action: () => this.joinChannel(cid, true, true) },
      { type: "text", id: "pc-ch-view", label: t("menu.view"), action: () => this.viewChannel(cid) }],
      [flag("join", "menu.joins"), flag("leave", "menu.leaves")],
      !here.length ? [] : [squads.length ? { type: "submenu", id: "pc-ch-squads", label: t("menu.addAll", { n: here.length }), items: [...squads, { type: "separator" }, newSquad] } : newSquad],
      [{ type: "text", id: "pc-ch-card", label: t("menu.channelCard"), action: () => this.openEntry("channel", cid) }],
    ]);
  }

  patchUserMenu(tree, props) {
    const user = props?.user;
    if (!user) return;
    const t = this.t.bind(this), uid = user.id, rule = this.cfg.users[uid], me = this.UserStore?.getCurrentUser()?.id;
    const cid = this.current.get(uid), where = cid ? this.ChannelStore?.getChannel(cid)?.name ?? "" : "";
    const flip = (list) => { const i = list.indexOf(uid); if (i >= 0) list.splice(i, 1); else list.push(uid); this.save(); };
    const flag = (k, label) => ({ type: "toggle", id: `pc-u-${k}`, label: t(label), checked: !!rule?.[k], action: () => this.setUserFlag(uid, k) });
    const squads = Object.entries(this.cfg.squads);
    const newSquad = { type: "text", id: "pc-sq-new", label: t("menu.newSquad"), action: () => this.openEntry("squad", this.createSquad([uid])) };
    this.addMenu(tree, "presence-checker-user", [short(where, 24), this.ruleState(rule)], [
      cid && cid !== this.current.get(me) ? [
        { type: "text", id: "pc-u-join-now", label: where ? t("menu.joinCh", { channel: short(where, 24) }) : t("toast.join"), action: () => this.joinChannel(cid, true) },
        { type: "text", id: "pc-u-join-muted", label: t("toast.joinMuted"), action: () => this.joinChannel(cid, true, true) },
        { type: "text", id: "pc-u-view", label: where ? t("menu.viewCh", { channel: short(where, 24) }) : t("menu.view"), action: () => this.viewChannel(cid) }] : [],
      [flag("join", "menu.conn"), flag("leave", "menu.disc"),
        { type: "toggle", id: "pc-u-watch", label: t("menu.once"), checked: this.watchActive(uid), action: () => this.toggleWatch(uid) }],
      [squads.length ? { type: "submenu", id: "pc-u-squads", label: t("menu.squad"), items: [
        ...squads.map(([sid, sq]) => ({ type: "toggle", id: `pc-sq-${sid}`, label: sq.name, checked: sq.members.includes(uid), action: () => { flip(sq.members); this.seedSquads(); } })), { type: "separator" }, newSquad] } : newSquad],
      [{ type: "text", id: "pc-u-card", label: t("person.open"), action: () => this.openPerson(uid) }],
    ]);
  }

  // ───────────────────────── settings panel ─────────────────────────

  channelLabel(id) {
    const ch = this.ChannelStore?.getChannel(id);
    if (!ch) return { title: id, sub: this.t("unknownChannel") };
    const g = ch.guild_id ? this.GuildStore?.getGuild(ch.guild_id) : null;
    return { title: ch.name ?? id, sub: `${g?.name ?? this.t("dm")} · ${id}` };
  }

  formatTime(ts) {
    const d = new Date(ts);
    const loc = this.lang();
    const time = d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" });
    if (d.toDateString() === new Date().toDateString()) return time;
    return `${d.toLocaleDateString(loc, { day: "2-digit", month: "2-digit" })} ${time}`;
  }

  /** `only: "rules"` renders just the followed channels and people (used by the title bar modal). */
  localVersion() {
    return BdApi.Plugins.get(PLUGIN_ID)?.version ?? "?";
  }

  async fetchPlugin() {
    const res = await BdApi.Net.fetch(PLUGIN_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const js = await res.text();
    // refuse anything that does not look like this plugin (error page, captive portal...)
    const version = /@version\s+([\d.]+)/.exec(js.slice(0, 800))?.[1];
    if (!/@name\s+VoiceRadar\b/.test(js.slice(0, 800)) || !version || !js.includes("module.exports") || !js.trimEnd().endsWith("};")) throw new Error("unexpected content");
    return { js, version };
  }

  /** Read the published version without installing anything. */
  async checkPluginUpdate() {
    const { js, version } = await this.fetchPlugin();
    this.remoteVersion = version;
    this.remoteNews = this.readNews(js);
    this.checkedAt = Date.now();
    this.renderButton?.(); // the radar button shows a dot while a newer version exists
    this.refreshModal?.();
  }

  /** New features of the published file that the installed version does not have: read as text, never run. */
  readNews(js) {
    const out = [], from = js.indexOf("const CHANGELOG = ["), text = js.slice(from, js.indexOf("\n];", from));
    if (from < 0) return out;
    for (const part of text.split(/\n  \{ v: /).slice(1)) {
      const v = /^"([\d.]+)"/.exec(part)?.[1];
      if (!v || !newer(v, this.localVersion())) continue;
      for (const [line] of part.matchAll(/\["n"(?:, "(?:[^"\\]|\\.)*")+\]/g)) { try { const x = JSON.parse(line); if (x[1] && x[2]) out.push(x); } catch {} }
    }
    return out;
  }

  /** The option of Settings > About: install what was found, but never under the user's hands, and only one try per version. */
  async autoInstall() {
    const v = this.updateAvailable();
    if (!v || !this.cfg.updateCheck || !this.cfg.autoUpdate || this.modal || this.digestModal || this.peek || this.autoTried === v) return;
    this.autoTried = v;
    try { await this.installPluginUpdate(true); }
    catch (e) { this.warn("automatic update failed", e); }
  }

  /** The published version when it is newer than the installed one, else null. */
  updateAvailable() {
    return this.remoteVersion && newer(this.remoteVersion, this.localVersion()) ? this.remoteVersion : null;
  }

  /** Overwrite the plugin file; BetterDiscord notices the change and reloads the plugin by itself. */
  async installPluginUpdate(quiet = false) {
    const { js, version } = await this.fetchPlugin();
    if (quiet && (this.modal || !newer(version, this.localVersion()))) { this.autoTried = null; return; } // the window was opened meanwhile: later
    this.cfg.quietUpdate = quiet ? version : "";
    this.save();
    const fs = require("fs"), path = require("path");
    fs.writeFileSync(path.join(BdApi.Plugins.folder, "VoiceRadar.plugin.js"), js);
    this.remoteVersion = null;
    this.renderButton?.();
    if (!quiet) BdApi.UI.showToast(this.t("upd.done", { version }), { type: "success" });
  }

  /** What Settings → Plugins shows: the whole interface lives in the VoiceRadar window. */
  getSettingsPanel() {
    if (window.VoiceRadarLive === this) BdApi.DOM.addStyle("VoiceRadar", CSS);
    const t = (k, v) => this.t(k, v);
    const open = (label, cls, tab) => h("button", { class: `pc-btn ${cls}`, textContent: label, onclick: () => this.openSettingsModal(tab) });
    return h("div", { class: "pc-root" }, h("div", { class: "pc-card" },
      h("h3", { textContent: "VoiceRadar" }),
      h("div", { class: "pc-desc", textContent: t("bd.desc") }),
      h("div", { class: "pc-sub" }, open(t("bd.open"), "", "live"), open(t("bd.openSettings"), "ghost", "settings"))));
  }

  /** One page of the VoiceRadar window: "live", "activity" or "settings". */
  buildPanel({ only = "live" } = {}) {
    if (window.VoiceRadarLive === this) BdApi.DOM.addStyle("VoiceRadar", CSS);
    const cfg = this.cfg;
    const t = (k, v) => this.t(k, v);
    const set = (k) => (v) => { cfg[k] = v; this.save(); };
    const ui = this.state(); // where the user was, kept while the window is closed
    ui.hiq ??= ""; // list search texts (the context-menu shortcut creates `ui` without them)


    // ── UI helpers ──
    const sw = (checked, onChange) =>
      h("label", { class: "pc-switch" }, h("input", { type: "checkbox", checked, onchange: (e) => onChange(e.target.checked) }), h("span"));
    const row = (title, desc, control) =>
      h("div", { class: "pc-row" },
        h("div", { class: "pc-row-label" }, h("div", { class: "pc-row-title", textContent: title }), desc && h("div", { class: "pc-desc", textContent: desc })),
        control);
    const select = (opts, value, onChange) => {
      const s = h("select", { class: "pc-select", onchange: () => onChange(s.value) },
        Object.entries(opts).map(([v, l]) => h("option", { value: v, textContent: l })));
      s.value = value;
      return s;
    };
    const seg = (opts, value, onChange) => {
      const d = h("div", { class: "pc-seg" });
      for (const [v, l] of Object.entries(opts)) {
        const b = h("button", { class: v === value ? "on" : "", textContent: l });
        b.onclick = () => { [...d.children].forEach((c) => c.classList.remove("on")); b.classList.add("on"); onChange(v); };
        d.append(b);
      }
      return d;
    };
    const plain = (value, min, max, onChange) =>
      h("input", { class: "pc-input", type: "number", min, max, value, style: "width:80px",
        onchange: (e) => { const v = Math.min(max, Math.max(min, Number(e.target.value) || 0)); e.target.value = v; onChange(v); } });
    const time = (value, onChange) => h("input", { class: "pc-input", type: "time", value, style: "width:122px", onchange: (e) => e.target.value && onChange(e.target.value) });
    // one test button per sound: Test starts it, the same button then reads Stop (call rings are long and loop)
    const testBtn = (type, getSound = () => "") => {
      const b = h("button", { class: "pc-btn ghost sm pc-test" });
      const label = (stop) => b.replaceChildren(icon(stop ? "stop" : "play", 12), h("span", { textContent: stop ? t("sound.stop") : t("sound.test") }));
      label(false);
      let playing = false, timer = null;
      const idle = () => { playing = false; clearTimeout(timer); label(false); b.classList.remove("danger"); b.classList.add("ghost"); };
      b.onclick = () => {
        if (playing) { this.stopSounds(); idle(); return; }
        this.stopSounds();
        const r = this.playSound(type, getSound());
        BdApi.UI.showToast(t(`test.${r}`), { type: r === "none" ? "error" : "info" });
        if (r === "none") return;
        playing = true; label(true); b.classList.remove("ghost"); b.classList.add("danger");
        if (r !== "discord") timer = setTimeout(idle, 600); // the built-in chime ends by itself
      };
      return b;
    };
    const soundPick = (value, onChange) => {
      let cur = value || "";
      return h("div", { class: "pc-sub" },
        select({ "": t("rule.soundDefault"), ...Object.fromEntries(SOUND_IDS.map((id) => [id, t(`snd.${id}`)])) }, cur, (v) => { cur = v; onChange(v); }),
        testBtn("join", () => cur));
    };
    const chip = (label, on, onClick) => {
      // a tick shows the state without relying on colour alone: the chip reads as a checkbox, not as an action button
      const b = h("button", { class: "pc-chip" + (on ? " on" : ""), role: "checkbox", "aria-checked": String(!!on) }, icon("check", 12), h("span", { textContent: label }));
      b.onclick = () => { const now = !b.classList.contains("on"); b.classList.toggle("on", now); b.setAttribute("aria-checked", String(now)); onClick(now); };
      return b;
    };
    /** Makes a whole row or card act as a button (click, Enter, Space); buttons inside keep their own action. */
    const opens = (el, run) => {
      el.tabIndex = 0; el.setAttribute("role", "button");
      el.onclick = run;
      el.onkeydown = (e) => { if (e.target === el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); run(); } };
      return el;
    };
    /** Same, for a list row: an arrow at its end says that the whole row opens something. Nothing else in the row may lead to the same place. */
    const opensRow = (el, run) => { el.classList.add("clickable"); el.append(icon("chev", 14)); return opens(el, run); };
    const btn = (label, cls, onClick) => h("button", { class: `pc-btn ${cls ?? ""}`, textContent: label, onclick: onClick });
    // for what cannot be undone: the first click arms the button (red, 5 s), the second one runs; the state survives a redraw
    const armedBtn = (key, label, run) => {
      const on = () => ui.arm === key && Date.now() - ui.armAt < 5000;
      const b = btn("", "ghost sm", () => {
        if (on()) { ui.arm = null; run(); paint(); return; }
        ui.arm = key; ui.armAt = Date.now(); paint();
        setTimeout(paint, 5050);
      });
      const paint = () => { b.textContent = on() ? t("squads.confirm") : label; b.classList.toggle("danger", on()); b.classList.toggle("ghost", !on()); };
      paint();
      return b;
    };
    // opens the conversation with a person (never sends anything); stops the click so a clickable row does not toggle
    const msgBtn = (uid) => h("button", { class: "pc-iconbtn", title: `${t("msg.open")}: ${t("msg.tip")}`, "aria-label": t("msg.open"), onclick: (e) => { e.stopPropagation(); this.openDM(uid); } }, icon("message", 16));
    // shows a voice channel in Discord without connecting to it
    const viewBtn = (cid) => h("button", { class: "pc-iconbtn", title: `${t("view.open")}: ${t("view.tip")}`, "aria-label": t("view.tip"), onclick: (e) => { e.stopPropagation(); this.viewChannel(cid); } }, icon("eye", 18));
    const norm = (x) => String(x ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    /** Name-or-ID match for the list filters: `q` is already normalised; an ID matches on any part of it. */
    const hit = (q, id, ...names) => !q || String(id ?? "").includes(q) || names.some((n) => norm(n).includes(q));
    const userHit = (q, id) => hit(q, id, this.userName(id), this.UserStore?.getUser(id)?.username);
    // what a person's learned habits look like: the weekday x hour map, or the learning progress while there is too little data
    const habitBody = (u) => {
      const now = new Date();
      const dayFmt = new Intl.DateTimeFormat(this.lang(), { weekday: "short" });
      const dayName = (d) => dayFmt.format(new Date(2024, 0, 7 + d)); // 7 Jan 2024 is a Sunday
      if (!u || u.total < HABIT_MIN_JOINS) {
        const bar = h("div", { class: "pc-progress" }, h("i"));
        bar.firstChild.style.width = `${Math.round(((u?.total ?? 0) / HABIT_MIN_JOINS) * 100)}%`;
        return [bar];
      }
      const days = this.habitDays(u);
      const heat = h("div", { class: "pc-heat" });
      heat.append(h("span"), ...Array.from({ length: 24 }, (_, hr) => h("span", { class: "pc-heat-h", textContent: hr % 6 === 0 ? String(hr) : "" })));
      for (const d of [1, 2, 3, 4, 5, 6, 0]) {
        heat.append(h("span", { class: `pc-heat-d${d === now.getDay() ? " today" : ""}`, textContent: dayName(d) }));
        for (let hr = 0; hr < 24; hr++) {
          const pr = Math.min(1, (u.slots[`${d}-${hr}`] ?? 0) / days[d]);
          const cell = h("span", { class: `pc-cell${d === now.getDay() && hr === now.getHours() ? " now" : ""}`, title: t("habits.cell", { day: dayName(d), hour: hr, pct: Math.round(pr * 100) }) });
          if (pr > 0) cell.style.background = `color-mix(in srgb, var(--pc-accent) ${Math.round(20 + pr * 80)}%, transparent)`;
          heat.append(cell);
        }
      }
      const span = Math.max(1, Math.round((Date.now() - u.since) / 864e5));
      return [heat, h("div", { class: "pc-desc", textContent: t("habits.observed", { n: u.total, d: span }) })];
    };
    // one line telling when a person is usually connected ("Usually 19-22h, mostly Fri, Sat") or how far the learning is
    const habitMeta = (u) => {
      if (u && u.total >= HABIT_MIN_JOINS) { const sm = this.habitSummary(u); return t("habits.summary", { from: sm.from, to: sm.to, days: sm.days }); }
      return t("habits.learning", { n: u?.total ?? 0, need: HABIT_MIN_JOINS });
    };
    const hourLabel = (hr) => `${String(hr).padStart(2, "0")}:00`;
    /** Filter box for a list: keeps `ui[key]` and calls `redraw` as the user types. */
    const filterBox = (key, redraw, ph = "list.search") => {
      const input = h("input", { class: "pc-input", placeholder: t(ph), value: ui[key], autocomplete: "off", spellcheck: false });
      input.oninput = () => {
        ui[key] = input.value;
        const at = input.selectionStart;
        redraw();
        // redrawing a panel that holds the box detaches it: give the focus (and the caret) back so typing goes on
        if (document.activeElement !== input) { input.focus(); try { input.setSelectionRange(at, at); } catch {} }
      };
      const clear = h("button", { class: "pc-find-x", title: t("filter.clear"), onclick: () => { input.value = ""; input.dispatchEvent(new Event("input")); input.focus(); } }, icon("x", 14));
      const box = h("div", { class: "pc-find" }, icon("search", 16), input, clear);
      input.addEventListener("input", () => box.classList.toggle("has-text", !!input.value));
      box.classList.toggle("has-text", !!input.value);
      return box;
    };
    /** Text input that accepts an ID, or a name with live suggestions when `search(query)` is given. */
    const addRow = (placeholder, onAdd, search) => {
      const input = h("input", { class: "pc-input pc-grow", placeholder, autocomplete: "off", spellcheck: false });
      const pop = h("div", { class: "pc-pop", style: "display:none" });
      let items = [], rows = [], active = 0;
      const choose = (id, item) => { pop.style.display = "none"; input.value = ""; onAdd(id, item); };
      const setActive = (n) => {
        if (!rows.length) return;
        active = (n + rows.length) % rows.length;
        rows.forEach((r, k) => r.classList.toggle("on", k === active));
        rows[active].scrollIntoView({ block: "nearest" });
      };
      // the typed part of a name in bold, when the text keeps its length once normalised
      const lit = (text, q) => {
        const at = norm(text).length === text.length ? norm(text).indexOf(q) : -1;
        return at < 0 ? text : [text.slice(0, at), h("b", { textContent: text.slice(at, at + q.length) }), text.slice(at + q.length)];
      };
      const refresh = () => {
        const q = norm(input.value.trim());
        items = q.length >= 1 && search ? search(q).slice(0, 8) : [];
        // people first, then channels, each under a small heading when both kinds are listed
        if (items.some((i) => i.kind)) items.sort((a, b) => (a.kind === "channel") - (b.kind === "channel"));
        const mixed = new Set(items.map((i) => i.kind)).size > 1;
        rows = [];
        const nodes = [];
        let last = null;
        for (const i of items) {
          if (mixed && i.kind !== last) nodes.push(h("div", { class: "pc-opt-head", textContent: t(i.kind === "channel" ? "flt.channels" : "flt.users") }));
          last = i.kind;
          const row = h("div", { class: "pc-opt", onmousedown: (e) => { e.preventDefault(); choose(i.id, i); }, onmousemove: () => { const k = rows.indexOf(row); if (k !== active) setActive(k); } },
            i.avatar ? h("img", { class: "pc-avatar", src: i.avatar }) : (i.kind ? h("span", { class: "pc-opt-ico" }, icon(i.kind === "channel" ? "volume" : "user", 16)) : null),
            h("div", { class: "pc-opt-text" }, h("div", { class: "pc-opt-name" }, lit(i.label, q)), i.sub ? h("div", { class: "pc-opt-sub", textContent: i.sub }) : null));
          rows.push(row);
          nodes.push(row);
        }
        pop.replaceChildren(...nodes);
        active = 0;
        rows[0]?.classList.add("on");
        pop.style.display = items.length ? "" : "none";
        if (!items.length) return;
        // fixed positioning escapes the scrolling modal/panel that would otherwise clip the list
        const r = input.getBoundingClientRect();
        const below = innerHeight - r.bottom;
        pop.style.left = `${r.left}px`;
        pop.style.width = `${r.width}px`;
        pop.style.top = below >= Math.min(260, pop.scrollHeight + 8) ? `${r.bottom + 4}px` : "auto";
        pop.style.bottom = below >= Math.min(260, pop.scrollHeight + 8) ? "auto" : `${innerHeight - r.top + 4}px`;
      };
      const go = () => {
        const v = input.value.trim();
        if (!v) { input.focus(); return; } // an empty box is not an error: just put the cursor there
        if (isId(v)) return choose(v, null);
        if (items.length) return choose(items[active]?.id ?? items[0].id, items[active] ?? items[0]);
        BdApi.UI.showToast(search ? t("search.none") : t("invalidId"), { type: "error" });
      };
      input.oninput = refresh;
      input.onblur = () => { pop.style.display = "none"; };
      // no `&&` shortcut here: a handler returning false cancels the keystroke and nothing could be typed
      input.onkeydown = (e) => {
        if (e.key === "Enter") { e.preventDefault(); go(); } // what was added redraws the panel: the same key must not press the button that takes the focus
        else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && items.length) { e.preventDefault(); setActive(active + (e.key === "ArrowDown" ? 1 : -1)); }
      };
      return h("div", { class: "pc-sub" }, h("div", { class: "pc-grow pc-combo" }, input, pop), btn(t("add"), "", go));
    };
    // suggestions come from what Discord already holds in memory: friends first, then every user it has seen
    const searchUsers = (q) => {
      const friends = new Set(this.RelationshipStore?.getFriendIDs?.() ?? []);
      const out = [];
      for (const u of Object.values(this.UserStore?.getUsers?.() ?? {})) {
        if (u.bot) continue;
        const hay = norm(`${u.globalName ?? ""} ${u.username ?? ""}`);
        const idHit = /^\d+$/.test(q) && u.id.includes(q);
        if (!hay.includes(q) && !idHit) continue;
        let avatar = null;
        try { avatar = u.getAvatarURL?.(undefined, 32, false); } catch {}
        const starts = hay.startsWith(q) || norm(u.username).startsWith(q);
        out.push({ id: u.id, label: u.globalName || u.username, sub: `@${u.username}${friends.has(u.id) ? " ★" : ""}`, avatar, rank: (friends.has(u.id) ? 0 : 2) + (starts || u.id.startsWith(q) ? 0 : 1) });
      }
      return out.sort((a, b) => a.rank - b.rank);
    };
    const searchVoiceChannels = (q) => {
      const out = [];
      try {
        for (const g of Object.values(this.GuildStore?.getGuilds?.() ?? {})) {
          const chans = this.ChannelStore?.getMutableGuildChannelsForGuild?.(g.id) ?? {};
          for (const c of Object.values(chans)) {
            if (c.type !== 2 && c.type !== 13) continue;
            const idHit = /^\d+$/.test(q) && c.id.includes(q);
            if (norm(c.name).includes(q) || idHit) out.push({ id: c.id, label: c.name, sub: g.name, rank: norm(c.name).startsWith(q) || c.id.startsWith(q) ? 0 : 1 });
          }
        }
      } catch (e) { this.warn("channel search failed", e); }
      return out.sort((a, b) => a.rank - b.rank);
    };
    const labelled = (ids, prefix) => Object.fromEntries(ids.map((id) => [id, t(`${prefix}.${id}`)]));

    const root = h("div", { class: "pc-root" });
    const liveFns = [];

    // ── backup: export / import the followed channels and people ──
    const exportData = async () => {
      const text = JSON.stringify({ app: "VoiceRadar", v: 1, channels: cfg.channels, users: cfg.users, squads: Object.values(cfg.squads).map((sq) => this.squadCode(sq)), notes: cfg.notes }, null, 2);
      try { await navigator.clipboard.writeText(text); BdApi.UI.showToast(t("data.exported"), { type: "success" }); }
      catch (e) { this.warn("clipboard failed", e); BdApi.UI.showToast(String(e), { type: "error" }); }
    };
    const importData = (text) => {
      let data;
      try { data = JSON.parse(text); } catch { data = null; }
      if (!data || data.app !== "VoiceRadar" || typeof data.channels !== "object" || typeof data.users !== "object") return BdApi.UI.showToast(t("data.invalid"), { type: "error" });
      let c = 0, u = 0;
      const have = new Set(Object.values(cfg.squads).map((sq) => this.squadCode(sq)));
      for (const code of Array.isArray(data.squads) ? data.squads.slice(0, 50) : []) if (!have.has(code)) this.importSquad(code);
      for (const [id, text] of Object.entries(data.notes ?? {})) if (isId(id) && typeof text === "string") cfg.notes[id] = text.slice(0, 160);
      for (const [id, r] of Object.entries(data.channels ?? {})) {
        const rule = cleanFollow("channels", id, r);
        if (!rule) continue;
        cfg.channels[id] = rule;
        c++;
      }
      for (const [id, r] of Object.entries(data.users ?? {})) {
        const rule = cleanFollow("users", id, r);
        if (!rule) continue;
        cfg.users[id] = rule;
        u++;
      }
      this.save(); this.onFollowChange?.();
      BdApi.UI.showToast(t("data.imported", { c, u }), { type: "success" });
    };
    const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const copyCsv = async (rows) => {
      try { await navigator.clipboard.writeText(rows.map((r) => r.map(csvCell).join(",")).join("\n")); BdApi.UI.showToast(t("data.csvCopied"), { type: "success" }); }
      catch (e) { this.warn("clipboard failed", e); BdApi.UI.showToast(String(e), { type: "error" }); }
    };
    const statsCsv = () => copyCsv([
      ["kind", "id", "name", "joins", "leaves", "seconds_in_voice", "seconds_with_me"],
      ...Object.entries(this.stats.byUser).map(([id, o]) => ["person", id, o.name, o.join, o.leave, Math.round((o.ms ?? 0) / 1000), Math.round((this.stats.together[id] ?? 0) / 1000)]),
      ...Object.entries(this.stats.byChannel).map(([id, o]) => ["channel", id, o.name, o.join, o.leave, Math.round((o.ms ?? 0) / 1000), ""]),
    ]);
    const historyCsv = () => copyCsv([
      ["time", "type", "person", "channel", "server", "seconds", "message"],
      ...this.history.map((e) => [new Date(e.ts).toISOString(), e.type, e.name ?? "", e.channel ?? "", e.guild ?? "", e.dur ? Math.round(e.dur / 1000) : "", e.msg ?? ""]),
    ]);
    const importBox = h("div", { class: "pc-sub pc-pad", style: "flex-direction:column;align-items:stretch" });
    const openImport = () => {
      const area = h("textarea", { class: "pc-input", rows: 6, placeholder: t("data.importTitle"), style: "width:100%;font-family:monospace;font-size:12px" });
      importBox.replaceChildren(area, btn(t("data.importGo"), "", () => { importData(area.value); importBox.replaceChildren(); }));
      area.focus();
    };
    const avatarEl = (uid, cls = "pc-avatar", size = 32) => {
      let url = null;
      try { url = this.UserStore?.getUser(uid)?.getAvatarURL?.(undefined, size, false); } catch {}
      if (url) return h("img", { class: cls, src: url, alt: "" });
      // no avatar known: a neutral disc with the initial instead of a broken image
      const d = h("div", { class: `${cls} pc-initial`, textContent: (this.userName(uid) || "?").slice(0, 1).toUpperCase() });
      d.style.width = d.style.height = `${size - 6}px`;
      return d;
    };
    // server icon for a voice channel (rounded square); initial of the server or channel name when there is none
    const channelEl = (cid, size = 34) => {
      const ch = this.ChannelStore?.getChannel(cid);
      const g = ch?.guild_id ? this.GuildStore?.getGuild(ch.guild_id) : null;
      let url = null;
      try { url = g?.getIconURL?.(64, false) ?? (g?.icon ? `https://cdn.discordapp.com/icons/${g.id}/${g.icon}.png?size=64` : null); } catch {}
      if (url) return h("img", { class: "pc-avatar pc-guild", src: url, alt: "" });
      const d = h("div", { class: "pc-avatar pc-guild pc-initial", textContent: (g?.name || ch?.name || "?").slice(0, 1).toUpperCase() });
      d.style.width = d.style.height = `${size - 6}px`;
      return d;
    };
    /** Any avatar of a person can be a door to their card. */
    const personBtn = (uid, content, cls = "") => h("button", { class: `pc-av-btn ${cls}`, title: `${this.userName(uid)}: ${t("person.open")}`, "aria-label": `${this.userName(uid)}: ${t("person.open")}`, onclick: (e) => { e.stopPropagation(); this.openPerson(uid); } }, content);
    /** Colour choice: the first swatch means "none" or "automatic". */
    const swatches = (value, onPick, noneLabel) => h("div", { class: "pc-sub pc-swatches", role: "radiogroup" }, [...(noneLabel ? [""] : []), ...SQUAD_COLORS].map((c) => {
      const on = (value ?? "") === c;
      const d = h("button", { class: `pc-swatch${on ? " on" : ""}${c ? "" : " none"}`, role: "radio", "aria-checked": String(on), title: c || noneLabel, "aria-label": c || noneLabel, onclick: () => onPick(c) });
      if (c) d.style.background = c;
      return d;
    }));
    const sndName = (id) => (id ? t(`snd.${id}`) : "");

    // ── settings: one page of blocks, sub-options shown only when their switch is on ──
    const group = (title, rows, right) => h("section", { class: "pc-group" },
      title || right ? h("div", { class: "pc-group-h" }, h("span", { textContent: title ?? "" }), right ?? null) : null,
      h("div", { class: "pc-group-b" }, rows));
    const note = (text) => h("div", { class: "pc-group-note", textContent: text });
    const sub = (el) => { el.classList.add("sub"); return el; };
    const unitInput = (value, min, max, unit, onChange) => h("div", { class: "pc-num" }, plain(value, min, max, onChange), h("span", { class: "pc-desc", textContent: unit }));
    const resetView = () => { if (only === "settings") keepFocus(root, () => root.replaceChildren(settingsView())); };
    const toggleKey = (key, extra) => (v) => { cfg[key] = v; this.save(); extra?.(v); resetView(); };

    const catNotif = () => {
      const hotkeyInput = h("input", { class: "pc-input", readOnly: true, value: cfg.hotkey, "aria-label": t("hotkey.key"), style: "text-align:center;cursor:pointer",
        onkeydown: (e) => {
          if (e.key === "Tab") return;
          e.preventDefault();
          e.stopPropagation();
          const c = comboOf(e);
          if (c) { cfg.hotkey = c; this.save(); hotkeyInput.value = c; }
        } });
      return [
        row(t("notif.type"), t("notif.typeDesc"), seg(labelled(MODE_IDS, "mode"), cfg.mode, toggleKey("mode"))),
        ...(cfg.mode !== "windows" ? [row(t("toast.pos"), null, select(labelled(TOAST_POS, "toast.pos"), cfg.toastPos, set("toastPos"))),
          row(t("beh.toastSecs"), t("beh.toastSecsDesc"), unitInput(cfg.toastSecs, 0, 120, t("unit.s"), set("toastSecs")))] : []),
        row(t("hotkey.on"), t("hotkey.desc"), sw(cfg.hotkeyOn, toggleKey("hotkeyOn"))),
        ...(cfg.hotkeyOn ? [sub(row(t("hotkey.key"), t("hotkey.keyDesc"), hotkeyInput))] : []),
        row(t("beh.cooldown"), t("beh.cooldownDesc"), unitInput(cfg.cooldown, 0, 3600, t("unit.s"), set("cooldown"))),
        row(t("beh.batch"), t("beh.batchDesc"), unitInput(cfg.batchSecs, 0, 60, t("unit.s"), set("batchSecs"))),
        row(t("notif.test"), t("notif.testDesc"), btn(t("sound.test"), "ghost sm", () => this.testNotification())),
      ];
    };

    const catSound = () => {
      const sounds = labelled(SOUND_IDS, "snd");
      const pick = (key, type) => h("div", { class: "pc-sub", style: "flex-wrap:nowrap" }, select(sounds, cfg[key], set(key)), testBtn(type));
      const slider = (() => {
        const label = h("span", { class: "pc-desc", textContent: `${Math.round(cfg.volume * 100)}%`, style: "min-width:36px;text-align:right" });
        const input = h("input", { type: "range", min: 0, max: 100, value: Math.round(cfg.volume * 100), style: "width:200px",
          oninput: (e) => { label.textContent = `${e.target.value}%`; },
          onchange: (e) => { cfg.volume = Number(e.target.value) / 100; this.save(); } });
        return h("div", { class: "pc-sub", style: "flex-wrap:nowrap" }, input, label);
      })();
      return [
        row(t("sound.enable"), null, sw(cfg.sound, toggleKey("sound"))),
        ...(cfg.sound ? [
          sub(row(t("sound.source"), t("sound.sourceDesc"), select({ discord: t("source.discord"), builtin: t("source.builtin") }, cfg.soundSource, set("soundSource")))),
          sub(row(t("sound.join"), null, pick("soundJoin", "join"))),
          sub(row(t("sound.leave"), null, pick("soundLeave", "leave"))),
          sub(row(t("sound.volume"), null, slider)),
        ] : []),
      ];
    };

    const catCalm = () => {
      const range = (ka, kb) => h("div", { class: "pc-sub", style: "flex-wrap:nowrap" }, time(cfg[ka], set(ka)), h("span", { class: "pc-desc", textContent: "→" }), time(cfg[kb], set(kb)));
      return [
        row(t("sec.quiet"), t("quiet.desc"), sw(cfg.quietOn, toggleKey("quietOn"))),
        ...(cfg.quietOn ? [sub(row(t("quiet.range"), null, range("quietStart", "quietEnd"))),
          sub(row(t("quiet.weekend"), null, sw(cfg.quietWeekend, toggleKey("quietWeekend")))),
          ...(cfg.quietWeekend ? [sub(row(t("quiet.weRange"), null, range("quietWeStart", "quietWeEnd")))] : []),
          sub(row(t("quiet.action"), null, seg(labelled(QUIET_ACTIONS, "quiet"), cfg.quietAction, set("quietAction")))),
        ] : []),
        row(t("focus.game"), null, sw(cfg.focusGame, toggleKey("focusGame"))),
        row(t("focus.voice"), null, sw(cfg.focusVoice, toggleKey("focusVoice"))),
        ...(cfg.focusGame || cfg.focusVoice ? [sub(row(t("focus.action"), null, seg(labelled(QUIET_ACTIONS, "quiet"), cfg.focusAction, set("focusAction"))))] : []),
        row(t("beh.skipDnd"), null, sw(cfg.skipDnd, set("skipDnd"))),
        row(t("beh.skipOwn"), t("beh.skipOwnDesc"), sw(cfg.skipOwnChannel, set("skipOwnChannel"))),
        row(t("recap.on"), t("recap.desc"), sw(cfg.recap, set("recap"))),
        note(t("focus.desc")),
      ];
    };

    const catSmart = () => {
      return [
        row(t("habits.learn"), t("habits.desc"), sw(cfg.habitLearn, toggleKey("habitLearn"))),
        ...(cfg.habitLearn ? [sub(row(t("habits.unusual"), t("habits.unusualDesc"), sw(cfg.habitUnusual, set("habitUnusual"))))] : []),
        row(t("absence.on"), t("absence.desc"), sw(cfg.absenceOn, toggleKey("absenceOn"))),
        ...(cfg.absenceOn ? [sub(row(t("absence.days"), null, unitInput(cfg.absenceDays, 1, 90, t("unit.d"), set("absenceDays"))))] : []),
        row(t("digest.label"), t("digest.desc"), seg({ off: t("digest.off"), daily: t("digest.daily"), weekly: t("digest.weekly") }, cfg.digest, (v) => {
          cfg.digest = v; this.save();
          if (v !== "off" && !this.digest) this.takeDigestSnapshot();
          resetView();
        })),
        ...(cfg.digest !== "off" ? [sub(row(t("digest.hour"), null, unitInput(cfg.digestHour, 0, 23, "h", set("digestHour")))), sub(row(t("digest.preview"), null, btn(t("digest.view"), "ghost sm", () => this.previewDigest())))] : []),
      ];
    };

    /** People no longer followed: their habits come back if you follow them again. Forget one person, or everyone. */
    const formerRows = () => {
      const ids = Object.keys(this.habits.users).filter((uid) => !this.isTracked(uid));
      if (!ids.length) return [];
      const forget = (list) => { this.forgetHabits(list); resetView(); };
      const fold = h("button", { class: `pc-fold${ui.hFormer ? " open" : ""}`, "aria-expanded": String(!!ui.hFormer), onclick: () => { ui.hFormer = !ui.hFormer; resetView(); } }, icon("chev", 16), h("span", { textContent: t("act.formerN", { n: ids.length }) }));
      return [row(t("habits.former"), t("habits.formerDesc"), h("div", { class: "pc-sub", style: "flex-wrap:nowrap" }, fold, armedBtn("former", t("habits.formerClear"), () => forget(ids)))),
        ...(ui.hFormer ? ids.map((uid) => sub(row(this.userName(uid, this.habits.users[uid].name), habitMeta(this.habits.users[uid]), armedBtn(`hab${uid}`, t("remove"), () => forget([uid]))))) : [])];
    };

    const catLook = () => {
      const look = (key) => (v) => { cfg[key] = v; this.save(); this.syncLook(); resetView(); };
      return [
        row(t("lang.label"), null, seg({ auto: t("lang.auto"), en: "English", fr: "Français" }, cfg.language, (v) => { cfg.language = v; this.save(); this.renderButton(); this.refreshModal?.(); })),
        row(t("look.accent"), t("look.accentDesc"), swatches(cfg.accent, look("accent"), t("look.auto"))),
        row(t("look.density"), null, seg({ cosy: t("look.cosy"), dense: t("look.dense") }, cfg.density, look("density"))),
        row(t("look.motion"), t("look.motionDesc"), sw(cfg.motion, look("motion"))),
      ];
    };

    const catBar = () => [
        row(t("btn.title"), t("btn.desc"), sw(cfg.showButton, (v) => { cfg.showButton = v; this.save(); this.renderButton(); resetView(); })),
        ...(cfg.showButton ? [sub(row(t("btn.peek"), t("btn.peekDesc"), sw(cfg.btnPeek, (v) => { cfg.btnPeek = v; this.save(); this.renderButton(); }))),
          sub(row(t("btn.count"), t("btn.countDesc"), sw(cfg.showCount, (v) => { cfg.showCount = v; this.save(); this.syncButton(); })))] : []),
    ];

    /** Turned on: this PC joins with what is already in the folder. Before save(), which would date every setting as just changed. */
    const syncTurn = (key) => (v) => { cfg[key] = v; if (v) this.syncJoin(...(key === "syncOn" ? SYNC_KINDS : [key])); else this.syncTouch(); this.save(); resetView(); };
    const syncRows = () => {
      const cut = (el) => { const d = el.querySelector(".pc-desc"); d.classList.add("pc-cut"); d.title = d.textContent; return sub(el); };
      const choose = async () => {
        try {
          const r = await BdApi.UI.openDialog({ mode: "open", openDirectory: true, openFile: false, title: t("sync.dir"), defaultPath: this.syncRoot() || undefined });
          if (r?.canceled || !r?.filePaths?.[0]) return;
          cfg.syncDir = r.filePaths[0];
          this.syncJoin(...SYNC_KINDS); this.save(); resetView();
        } catch (e) { this.warn("folder choice failed", e); BdApi.UI.showToast(t("sync.fail"), { type: "error" }); }
      };
      const state = cut(row(t("sync.state"), this.syncStatus(), btn(t("sync.now"), "ghost sm", () => { this.syncTouch(); this.syncRun(); })));
      this.drawSyncState = () => { if (!state.isConnected) return; const d = state.querySelector(".pc-desc"); d.title = d.textContent = this.syncStatus(); };
      return [cut(row(t("sync.dir"), this.syncFolder() || t("sync.noDir"), btn(t("sync.choose"), "ghost sm", choose))),
        sub(row(t("sync.follows"), t("sync.followsDesc"), sw(cfg.syncFollows, syncTurn("syncFollows")))),
        sub(row(t("sync.prefs"), t("sync.prefsDesc"), sw(cfg.syncPrefs, syncTurn("syncPrefs")))),
        sub(row(t("sync.stats"), t("sync.statsDesc"), sw(cfg.syncStats, syncTurn("syncStats")))), state];
    };

    const catData = () => [
      row(t("sync.on"), t("sync.desc"), sw(cfg.syncOn, syncTurn("syncOn"))),
      ...(cfg.syncOn ? syncRows() : []),
      row(t("data.follows"), t("data.desc"), h("div", { class: "pc-sub", style: "flex-wrap:nowrap" }, btn(t("data.export"), "ghost sm", exportData), btn(t("data.import"), "ghost sm", openImport))),
      importBox, // empty, so not shown, until Import is pressed
      row(t("data.csv"), t("data.csvDesc"), h("div", { class: "pc-sub", style: "flex-wrap:nowrap" }, btn(t("data.csvStats"), "ghost sm", statsCsv), btn(t("data.csvHistory"), "ghost sm", historyCsv))),
      note(t(this.syncing("syncStats") ? "erase.descSync" : "erase.desc")),
      row(t("erase.stats"), t("erase.statsDesc"), armedBtn("stats", t("erase.go"), () => this.eraseData("stats"))),
      row(t("erase.habits"), t("erase.habitsDesc"), armedBtn("habits", t("erase.go"), () => { this.eraseData("habits"); resetView(); })),
      ...formerRows(),
      row(t("erase.history"), t("erase.historyDesc"), armedBtn("history", t("erase.go"), () => this.eraseData("history"))),
    ];

    const catAbout = () => {
      const local = this.localVersion(), remote = this.remoteVersion;
      const hasUpdate = !!remote && newer(remote, local);
      const updBtn = (label, cls, work, failKey) => {
        const b = h("button", { class: `pc-btn ${cls}`, textContent: label, onclick: async () => {
          b.disabled = true; b.textContent = t("upd.busy");
          try { await work(); }
          catch (err) { BdApi.UI.showToast(t(failKey, { error: err.message }), { type: "error", timeout: 6000 }); }
          resetView();
        } });
        return b;
      };
      const page = (id, desc) => opensRow(row(t(HELP[id]), desc, null), () => this.openHelp(id));
      return [
        row(t("upd.title"),
          hasUpdate ? t("upd.available", { remote, local }) : remote ? t("upd.latest", { version: local }) : t("upd.status", { version: local }),
          hasUpdate ? updBtn(t("upd.install"), "sm", () => this.installPluginUpdate(), "upd.fail") : updBtn(t("upd.check"), "ghost sm", () => this.checkPluginUpdate(), "upd.checkFail")),
        row(t("upd.auto"), t("upd.autoDesc"), sw(cfg.updateCheck, (v) => { cfg.updateCheck = v; this.save(); resetView(); })),
        cfg.updateCheck ? sub(row(t("upd.now"), t("upd.nowDesc"), sw(cfg.autoUpdate, set("autoUpdate")))) : null,
        opensRow(row(t("tour.name"), t("tour.desc"), null), () => this.startTour()),
        page("report", t("rep.short")), page("credits", t("cred.author")),
      ].filter(Boolean);
    };

    const CATS = { notif: catNotif, sound: catSound, calm: catCalm, smart: catSmart, bar: catBar, look: catLook, data: catData, about: catAbout };
    const CAT_ICONS = { notif: "bell", sound: "volume", calm: "moon", smart: "sparkles", bar: "radar", look: "palette", data: "save", about: "info" };
    /** Wide enough: a grid of pairs, so two blocks side by side start and end on the same lines. Each pair has about the same number of rows. */
    const settingsView = () => {
      const two = window.matchMedia(WIDE).matches, order = two ? ["notif", "smart", "sound", "look", "calm", "data", "bar", "about"] : Object.keys(CATS);
      return h("div", { class: `pc-settings${two ? " two" : ""}` }, order.map((k) => {
        const el = h("section", { class: "pc-setsec" },
          h("div", { class: "pc-set-h" }, icon(CAT_ICONS[k], 16), h("span", { textContent: t(`set.cat.${k}`) })), group(null, CATS[k]()));
        el.dataset.cat = k;
        return el;
      }));
    };

    /** [{ d: Date, v }] for the last n days, today last. */
    const lastDays = (n, value) => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - n + 1 + i); return { d, v: value(this.dayKey(d.getTime())) }; });
    /** Small daily bar chart; today is hatched because it is still running. */
    const dayBars = (days, tip) => {
      const fmt = new Intl.DateTimeFormat(this.lang(), { day: "numeric", month: "short" }), max = Math.max(1, ...days.map((x) => x.v));
      return [h("div", { class: "pc-bars pc-days" }, days.map((x, i) => {
        const bar = h("div", { class: `pc-bar${x.v ? " peak" : ""}${x.v && i === days.length - 1 ? " partial" : ""}`, title: `${fmt.format(x.d)}: ${tip(x)}` });
        bar.style.height = x.v ? `${Math.max(6, Math.round((x.v / max) * 100))}%` : "2px";
        return h("div", { class: "pc-bar-col" }, bar);
      })), h("div", { class: "pc-axis" }, h("span", { textContent: fmt.format(days[0].d) }), h("span", { style: "text-align:right", textContent: t("habits.today") }))];
    };

    /** No right column in a narrow window: what it holds goes at the end of the page. */
    const dockless = () => window.matchMedia(NARROW).matches;

    // ── activity: one period and one metric for the figures, the chart and the ranking; the whole record below ──
    const activityHost = h("div", { class: "pc-stats" });
    const renderActivity = () => {
      const st = this.stats, days = this.trends.days, keys = Object.keys(days).sort(), now = new Date();
      const first = keys[0] ? new Date(`${keys[0]}T12:00:00`) : null;
      ui.per ??= "7"; ui.met ??= "count";
      const all = ui.per === "all", len = all ? 0 : Number(ui.per);
      const mode = ui.met, timed = mode !== "count";
      const fig = (v) => (timed ? (v ? this.fmtDur(v) : "0 min") : String(v));
      const dayAt = (back) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - back);
      const add = (o, x) => { o.j += x.j; o.ms += x.ms; for (const [uid, [j, ms]] of Object.entries(x.u ?? {})) { const y = (o.u[uid] ??= [0, 0]); y[0] += j; y[1] += ms; }
        for (const [cid, [j, ms]] of Object.entries(x.c ?? {})) { const y = (o.c[cid] ??= [0, 0]); y[0] += j; y[1] += ms; }
        for (const [uid, by] of Object.entries(x.w ?? {})) for (const [cid, ms] of Object.entries(by)) { o.w[uid] = (o.w[uid] ?? 0) + ms; o.wc[cid] = (o.wc[cid] ?? 0) + ms; } };
      const between = (from, to) => { const o = { from, to, j: 0, ms: 0, u: {}, c: {}, w: {}, wc: {} }; for (const k of keys) { const at = new Date(`${k}T12:00:00`); if (at >= from && at < to) add(o, days[k]); } return o; };
      const cur = between(dayAt(len - 1), dayAt(-1)), prev = between(dayAt(2 * len - 1), dayAt(len - 1));
      // a comparison needs the whole period before: with half of it on record, everyone would look more active
      const compared = !all && !!first && first < new Date(dayAt(2 * len - 1).getTime() + 864e5);
      // channels and time with you have a record of their own, younger: same rule, and its first day is given while the period is not covered
      const since = new Date(`${this.trends.cs}T12:00:00`), comparedC = !all && since < dayAt(2 * len - 1);
      const from = !all && since >= dayAt(len - 1) ? ` ${t("act.from", { date: new Intl.DateTimeFormat(this.lang(), { dateStyle: "medium" }).format(since) })}` : "";
      const delta = (a, b, text, ok = compared) => (ok && (a || b) ? h("span", { class: `pc-delta${a > b ? " up" : a < b ? " down" : ""}`, title: t("act.vs", { n: len }), textContent: text }) : null);
      const pct = (a, b) => (!b ? t("tr.new") : a === b ? "=" : `${a > b ? "+" : ""}${Math.round(((a - b) / b) * 100)} %`);

      // ranking: the figure that decides the order, what changed since the period before, a bar below
      const ranking = (kind, entries, meet) => {
        const open = ui[`rk${kind}`], own = kind === "channel" || mode === "you", rows = entries.filter((e) => e.v > 0 || e.b > 0).sort((x, y) => y.v - x.v || y.b - x.b), m = Math.max(1, ...rows.map((e) => e.v));
        if (!rows.length) return h("div", { class: "pc-empty", textContent: t(all ? "tr.none" : own && from ? "act.soon" : mode === "you" ? "act.quietYou" : "act.quiet") });
        return [h("div", { class: "pc-stat-list" }, (open ? rows : rows.slice(0, 5)).map((e) => {
          const fill = h("i");
          fill.style.width = `${e.v ? Math.max(4, Math.round((e.v / m) * 100)) : 0}%`;
          const el = h("div", { class: "pc-stat-row", title: meet ? t("stats.meetTip") : e.tip ?? "" },
            kind === "user" ? avatarEl(e.id, "pc-avatar", 34) : channelEl(e.id),
            h("div", { class: "pc-stat-main" },
              h("div", { class: "pc-stat-line" }, h("span", { class: "pc-stat-name", textContent: e.name, title: e.name }), h("b", { class: "pc-stat-fig", textContent: fig(e.v) }, e.v === e.b ? null : delta(e.v, e.b, `${e.v > e.b ? "+" : "-"}${fig(Math.abs(e.v - e.b))}`, own ? comparedC : compared))),
              h("div", { class: "pc-stat-track" }, fill)));
          el.dataset.entry = `${kind}:${e.id}`;
          return opensRow(el, () => this.toggleEntry(kind, e.id));
        })), rows.length > 5 ? h("div", { class: "pc-more" }, btn(open ? t("list.showLess") : t("list.showAll", { n: rows.length }), "ghost sm", () => { ui[`rk${kind}`] = !open; keepFocus(activityHost, renderActivity); })) : null];
      };
      const total = (o) => (timed ? o.ms ?? 0 : o.join ?? 0);
      const tipOf = (o) => `${t("stats.count", { join: o.join, leave: o.leave })}${o.ms ? ` · ${this.fmtDur(o.ms)}` : ""}`;
      const chName = (id) => this.ChannelStore?.getChannel(id)?.name ?? st.byChannel[id]?.name ?? id;
      const ids = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])];
      let people, places;
      if (!all && mode === "you") {
        const shared = (a, b, name) => ids(a, b).map((id) => ({ id, name: name(id), v: a[id] ?? 0, b: comparedC ? b[id] ?? 0 : 0 }));
        people = shared(cur.w, prev.w, (id) => this.userName(id, st.byUser[id]?.name));
        places = shared(cur.wc, prev.wc, chName);
      } else if (!all) {
        const k = timed ? 1 : 0;
        const ranked = (a, b, name, ok) => ids(a, b).map((id) => { const c = a[id] ?? [0, 0]; return { id, name: name(id), v: c[k], b: ok ? b[id]?.[k] ?? 0 : 0, tip: t("tr.tip", { j: c[0], time: this.fmtDur(c[1]) }) }; });
        people = ranked(cur.u, prev.u, (id) => this.userName(id, st.byUser[id]?.name), compared);
        places = ranked(cur.c, prev.c, chName, comparedC);
      }
      else if (mode === "you") {
        people = Object.entries(st.together).map(([id, ms]) => ({ id, name: this.userName(id, st.byUser[id]?.name), v: ms }));
        const by = {};
        for (const o of Object.values(st.togetherBy ?? {})) for (const [cid, ms] of Object.entries(o)) by[cid] = (by[cid] ?? 0) + ms;
        places = Object.entries(by).map(([id, ms]) => ({ id, name: chName(id), v: ms }));
      } else {
        people = Object.entries(st.byUser).map(([id, o]) => ({ id, name: this.userName(id, o.name), v: total(o), tip: tipOf(o) }));
        places = Object.entries(st.byChannel).map(([id, o]) => ({ id, name: o.name, v: total(o), tip: tipOf(o) }));
      }

      // the chart: 14 or 30 days, or the whole record by week, then by month once it is long
      const chart = () => {
        const buckets = [];
        const monday = dayAt((now.getDay() + 6) % 7), weeks = first ? Math.ceil((monday - first) / (7 * 864e5)) + 1 : 1, byWeek = weeks <= 26;
        if (!all) for (let k = (len === 7 ? 14 : len) - 1; k >= 0; k--) buckets.push(between(dayAt(k), dayAt(k - 1)));
        else if (byWeek) for (let k = Math.max(4, weeks) - 1; k >= 0; k--) buckets.push(between(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() - 7 * k), new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() - 7 * k + 7)));
        else for (let k = (now.getFullYear() - first.getFullYear()) * 12 + now.getMonth() - first.getMonth(); k >= 0; k--) buckets.push(between(new Date(now.getFullYear(), now.getMonth() - k, 1), new Date(now.getFullYear(), now.getMonth() - k + 1, 1)));
        const N = buckets.length, val = (b) => (timed ? b.ms : b.j), max = Math.max(1, ...buckets.map(val));
        const fmt = new Intl.DateTimeFormat(this.lang(), all && !byWeek ? { month: "short" } : { day: "numeric", month: "short" }), label = (b) => fmt.format(b.from);
        const bars = h("div", { class: "pc-bars" }, buckets.map((b, i) => {
          // the last bucket is still running: hatched, so a short bar does not read as a drop
          const bar = h("div", { class: `pc-bar${len !== 7 || i >= 7 ? " peak" : ""}${i === N - 1 ? " partial" : ""}`, title: `${label(b)}: ${t("tr.tip", { j: b.j, time: this.fmtDur(b.ms) })}${i === N - 1 ? ` (${t("tr.running")})` : ""}` });
          bar.style.height = val(b) ? `${Math.max(6, Math.round((val(b) / max) * 100))}%` : "2px";
          return h("div", { class: "pc-bar-col" }, bar);
        }));
        // dashed average over the buckets the record covers; its figure is in the title, a label on the line would cut a tall bar
        const kept = buckets.filter((b) => b.to > first);
        const avg = kept.length >= 2 ? kept.reduce((n, b) => n + val(b), 0) / kept.length : 0;
        if (avg > 0) {
          const line = h("div", { class: "pc-avg" });
          line.style.bottom = `${Math.round((avg / max) * 100)}%`;
          bars.append(line);
        }
        const about = avg > 0 ? ` · ${t("tr.avg", { v: fig(timed ? avg : avg >= 10 ? Math.round(avg) : Math.round(avg * 10) / 10) })}` : "";
        return section(`${t(all ? "act.chartAll" : "act.chart")}${about}`, h("div", { class: "pc-chart" }, bars, h("div", { class: "pc-axis ends" }, h("span", { textContent: label(buckets[0]) }), h("span", { textContent: N > 6 ? label(buckets[Math.floor(N / 2)]) : "" }), h("span", { textContent: all ? label(buckets[N - 1]) : t("habits.today") }))));
      };
      // who came when: every figure of the map (boxes, totals, names) is a sum of the same counts, so they always add up
      const visits = {}; // uid -> weekday -> hour -> times
      const came = (uid, d, hr, n) => { const u = (visits[uid] ??= {}), x = (u[d] ??= Array(24).fill(0)); x[hr] += n; };
      for (const [uid, u] of Object.entries(this.habits.users)) if (this.isTracked(uid)) for (const [k, n] of Object.entries(u.slots ?? {})) { const [d, hr] = k.split("-").map(Number); came(uid, d, hr, n); }
      if (!Object.keys(visits).length) for (const ev of this.history) if (ev.type === "join" && this.isTracked(ev.uid)) { const at = new Date(ev.ts); came(ev.uid, at.getDay(), at.getHours(), 1); } // habits not learnt: what the history still holds
      const sum = (k) => Object.values(st.byUser).reduce((n, o) => n + (o[k] ?? 0), 0);
      const kpi = (value, label, a, b, title) => h("div", { class: "pc-kpi", title: title ?? "" }, h("div", { class: "pc-kpi-top" }, h("b", { textContent: String(value) }), a == null ? null : delta(a, b, pct(a, b))), h("span", { textContent: label }));
      // days of the week, Monday first (Date#getDay is 0 for Sunday)
      const dayOrder = [1, 2, 3, 4, 5, 6, 0];
      const dayFmt = new Intl.DateTimeFormat(this.lang(), { weekday: "short" });
      const dayName = (d) => dayFmt.format(new Date(2024, 0, 7 + d)); // 7 Jan 2024 is a Sunday
      const rhythm = () => {
        const BLOCK = 3, blocks = Array.from({ length: 24 / BLOCK }, (_, b) => b), span = (b) => `${b * BLOCK}-${(b + 1) * BLOCK} h`;
        /** Who came on day `d` in the block `b`; null means every day, or the whole day. The most frequent first, with their usual hour. */
        const who = (d, b) => Object.entries(visits).map(([uid, u]) => {
          const hours = Array(24).fill(0);
          for (const [day, x] of Object.entries(u)) if (d == null || Number(day) === d) x.forEach((n, hr) => { if (b == null || Math.floor(hr / BLOCK) === b) hours[hr] += n; });
          return { uid, n: hours.reduce((p, c) => p + c, 0), hr: hours.indexOf(Math.max(...hours)) };
        }).filter((x) => x.n).sort((p, c) => c.n - p.n);
        const count = (d, b) => who(d, b).reduce((n, x) => n + x.n, 0);
        const cells = dayOrder.flatMap((d) => blocks.map((b) => ({ d, b, n: count(d, b) }))), best = cells.reduce((p, c) => (c.n > p.n ? c : p));
        if (!best.n) return h("div", { class: "pc-empty", textContent: t("rh.empty") });
        const same = (p, c) => p.d === c.d && p.b === c.b;
        const at = ui.rh && count(ui.rh.d, ui.rh.b) ? ui.rh : best; // the busiest box is open at first: the page answers before any click
        const longDay = (d) => { const x = new Intl.DateTimeFormat(this.lang(), { weekday: "long" }).format(new Date(2024, 0, 7 + d)); return x[0].toUpperCase() + x.slice(1); };
        const when = ({ d, b }) => (d == null ? t("rh.week", { time: span(b) }) : b == null ? t("rh.day", { day: longDay(d) }) : t("rh.at", { day: longDay(d), time: span(b) }));
        const joins = (n) => t(n === 1 ? "rh.one" : "rh.n", { n });
        const pick = (slot, n, cls, text, row, col) => {
          const on = same(slot, at), tip = `${when(slot)}: ${joins(n)}`;
          const el = n ? h("button", { class: `${cls}${on ? " on" : ""}`, textContent: text, title: tip, "aria-label": tip, "aria-pressed": String(on), tabIndex: on ? 0 : -1, onclick: () => { ui.rh = slot; ui.rhAll = false; redraw(); } }) : h("span", { class: `${cls} none`, textContent: text === "0" ? "" : text });
          Object.assign(el.dataset, { row, col });
          return el;
        };
        const map = h("div", { class: "pc-rh", role: "group", "aria-label": t("stats.rhythm") }, h("span"),
          blocks.map((b) => pick({ d: null, b }, count(null, b), "pc-rh-l", span(b), 0, b + 1)), h("span", { class: "pc-rh-t", textContent: t("rh.total") }),
          dayOrder.flatMap((d, r) => [
            pick({ d, b: null }, count(d, null), `pc-rh-l day${d === now.getDay() ? " today" : ""}`, dayName(d), r + 1, 0),
            ...blocks.map((b) => {
              const { n } = cells[r * blocks.length + b], el = pick({ d, b }, n, `pc-rh-c${d === now.getDay() && b === Math.floor(now.getHours() / BLOCK) ? " now" : ""}`, String(n), r + 1, b + 1);
              if (n) el.classList.add(`l${Math.ceil((n / best.n) * 4)}`); // four shades
              return el;
            }),
            h("span", { class: "pc-rh-t", textContent: String(count(d, null)) })]));
        // one Tab stop for the whole map, then the arrows go to the next box that holds something
        map.onkeydown = (ev) => {
          const step = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[ev.key], from = ev.target.dataset;
          if (!step || !from.row) return;
          ev.preventDefault();
          for (let r = Number(from.row) + step[0], c = Number(from.col) + step[1]; r >= 0 && r <= 7 && c >= 0 && c <= blocks.length; r += step[0], c += step[1]) {
            const next = map.querySelector(`button[data-row="${r}"][data-col="${c}"]`);
            if (next) { ev.target.tabIndex = -1; next.tabIndex = 0; next.focus(); return; }
          }
        };
        const people = who(at.d, at.b), CAP = 6, shown = ui.rhAll ? people : people.slice(0, CAP);
        return h("div", { class: "pc-chart pc-rh-box" }, map,
          h("div", { class: "pc-legend" }, h("span", { class: "pc-rh-c now" }), h("span", { textContent: t("rh.now") })),
          h("div", { class: "pc-rh-who" },
            h("div", { class: "pc-rh-head", role: "status" }, h("b", { textContent: when(at) }), h("span", { class: "pc-desc", textContent: `${joins(count(at.d, at.b))}${same(at, best) ? ` · ${t("rh.best")}` : ""}` })),
            h("div", { class: "pc-rh-people" }, shown.map((x) => h("button", { class: "pc-rh-p", title: t("person.open"), onclick: (ev) => { ev.stopPropagation(); this.openPerson(x.uid); } },
              avatarEl(x.uid, "pc-avatar", 28), h("span", { class: "pc-rh-n" }, h("b", { textContent: this.userName(x.uid, this.habits.users[x.uid]?.name) }), h("span", { class: "pc-desc", textContent: t("rh.often", { n: x.n, hour: x.hr }) }))))),
            people.length > CAP ? h("div", { class: "pc-more" }, btn(ui.rhAll ? t("list.showLess") : t("list.showAll", { n: people.length }), "ghost sm", () => { ui.rhAll = !ui.rhAll; redraw(); })) : null));
      };
      const section = (title, ...body) => h("div", { class: "pc-sect" }, h("div", { class: "pc-sect-title", textContent: title }), ...body);
      const mineBlock = () => {
        const mine = lastDays(14, (key) => this.mineOn(key));
        if (!mine.some((x) => x.v)) return [h("div", { class: "pc-empty", textContent: t("mine.empty") })];
        return [h("div", { class: "pc-chart" }, dayBars(mine, (x) => this.fmtDur(x.v))), h("div", { class: "pc-desc", textContent: t("mine.week", { t: this.fmtDur(mine.slice(7).reduce((n, x) => n + x.v, 0)) }) })];
      };
      const recordsBlock = () => {
        const day = Object.entries(days).sort(([, a], [, b]) => b.j - a.j)[0], best = st.best;
        const streaks = Object.keys(this.habits.users).filter((id) => this.isTracked(id)).map((id) => [id, this.streak(id)]).sort((a, b) => b[1] - a[1])[0];
        const date = (ts) => new Intl.DateTimeFormat(this.lang(), { day: "numeric", month: "short" }).format(ts);
        const rec = (label, value, who, uid) => { const el = h("div", { class: "pc-rec" }, h("span", { class: "pc-desc", textContent: label }), h("b", { textContent: value }), h("span", { class: "pc-mv-ab", textContent: who })); return uid ? opensRow(el, () => this.openPerson(uid)) : el; }; // the avatar-less rows are not highlighted: one person can hold several records
        const rows = [
          best ? rec(t("rec.session"), this.fmtDur(best.ms), `${this.userName(best.uid, st.byUser[best.uid]?.name)} · ${date(best.ts)}`, best.uid) : null,
          day?.[1].j ? rec(t("rec.day"), t("rec.dayN", { n: day[1].j }), date(new Date(`${day[0]}T12:00:00`))) : null,
          streaks?.[1] >= 2 ? rec(t("rec.streak"), t("rec.streakN", { n: streaks[1] }), this.userName(streaks[0], this.habits.users[streaks[0]]?.name), streaks[0]) : null].filter(Boolean);
        return rows.length ? h("div", { class: "pc-group" }, h("div", { class: "pc-group-b" }, rows)) : h("div", { class: "pc-empty", textContent: t("tr.none") });
      };
      const avgMs = st.time.n ? st.time.ms / st.time.n : 0, slots = this.bestSlots();
      const hasData = all ? Object.keys(st.byUser).length > 0 : keys.length > 0;
      const choice = (label, opts, value, run) => { const el = seg(opts, value, run); el.setAttribute("role", "group"); el.setAttribute("aria-label", label); return el; };
      const redraw = () => keepFocus(activityHost, renderActivity);
      this.resolveUsers([...new Set([...people.map((e) => e.id), ...Object.keys(st.byUser)])], () => { if (activityHost.isConnected) redraw(); });
      activityHost.replaceChildren(...[
        h("div", { class: "pc-act-bar" },
          choice(t("act.period"), { "p7": t("act.p7"), "p30": t("act.p30"), "pall": t("act.pall") }, `p${ui.per}`, (v) => { ui.per = v.slice(1); redraw(); }),
          choice(t("act.metric"), { count: t("stats.joins"), time: t("stats.byTime"), you: t("stats.withYou") }, mode, (v) => { ui.met = v; redraw(); })),
        h("div", { class: "pc-desc", textContent: all ? t("stats.desc", { date: new Date(st.since).toLocaleDateString(this.lang()) }) : first ? t("tr.since", { date: new Intl.DateTimeFormat(this.lang(), { dateStyle: "medium" }).format(first), n: keys.length }) + from : t("tr.collecting") }),
        ...(!hasData ? [h("div", { class: "pc-empty", textContent: t(all ? "stats.empty" : "tr.empty") })] : [
          h("div", { class: `pc-kpis${all ? " four" : ""}` }, all
            ? [kpi(sum("join"), t("stats.joins"), null, null, t("stats.count", { join: sum("join"), leave: sum("leave") })), kpi(st.time.ms ? this.fmtDur(st.time.ms) : "-", t("stats.time")), kpi(avgMs ? this.fmtDur(avgMs) : "-", t("stats.avg")), kpi(Object.keys(st.byUser).length, t("stats.peopleN"))]
            : [kpi(cur.j, t("stats.joins"), cur.j, prev.j), kpi(cur.ms ? this.fmtDur(cur.ms) : "-", t("stats.time"), cur.ms, prev.ms), kpi(Object.keys(cur.u).length, t("stats.peopleN"), Object.keys(cur.u).length, Object.keys(prev.u).length)]),
          keys.length && mode !== "you" ? chart() : null,
          h("div", { class: "pc-cols rk" }, section(t(mode === "you" ? "stats.together" : "stats.people"), ranking("user", people)), section(t(mode === "you" ? "stats.meet" : "stats.channels"), ranking("channel", places, mode === "you")))]),
        keys.length || Object.keys(st.byUser).length ? h("div", { class: "pc-desc", textContent: t("act.always") }) : null,
        ...(keys.length || Object.keys(st.byUser).length ? [
          section(t("stats.rhythm"), h("div", { class: "pc-desc", textContent: t("rh.desc") }), rhythm(),
            cfg.habitLearn ? null : h("div", { class: "pc-sub" }, h("span", { class: "pc-desc", textContent: t("habits.off") }), btn(t("habits.openSet"), "ghost sm", () => this.goTab("settings", "smart")))),
          slots.length ? section(t("habits.together"), h("div", { class: "pc-soon slots" }, slots.map((c) => h("div", { class: "pc-soon-chip slot", textContent: t("habits.togetherItem", { day: dayName(c.d), hour: c.hr, n: c.n }) })))) : null,
          h("div", { class: "pc-cols" }, section(t("mine.title"), ...mineBlock()), section(t("rec.title"), recordsBlock()))] : []),
        dockless() ? historyHost : null].filter(Boolean));
      this.markEntry();
    };

    // ── about: release notes, problem report, credits and license ──
    const link = (label, href, cls = "") => h("a", { class: `pc-btn ${cls}`, href, target: "_blank", rel: "noreferrer noopener", textContent: label });
    const helpSheet = (id) => {
      const lang = this.lang() === "fr" ? 2 : 1;
      const installed = this.localVersion();

      const creditsView = () => h("div", { class: "pc-setcol" },
        group(t("cred.title"), [h("div", { class: "pc-pad pc-credits" }, h("div", { textContent: t("cred.author") }), h("div", { textContent: t("cred.bd") }),
          h("div", { class: "pc-sub", style: "margin-top:6px" }, link(t("cred.source"), `${REPO_URL}/tree/main/Plugins/VoiceRadar`, "ghost sm")))]),
        group(t("lic.title"), [h("div", { class: "pc-pad" }, h("div", { class: "pc-desc", textContent: t("lic.desc") }),
          h("div", { class: "pc-sub", style: "margin-top:10px" }, link(t("lic.full"), `${REPO_URL}/blob/main/LICENSE`, "ghost sm")))]));

      // a problem report: GitHub opens with every field filled in, the person reads it and sends it there
      const reportView = () => {
        const rep = (ui.rep ??= { kind: "alert", what: "", exp: "", log: true });
        const wrap = h("div", { class: "pc-rep" });
        const draw = () => {
          const idea = rep.kind === "idea";
          let issue;
          const pre = h("pre", { class: "pc-rep-log", tabIndex: 0 });
          const update = () => { issue = this.buildIssue(rep); pre.textContent = issue.diag; };
          const area = (key, ph, label, rows, max) => h("textarea", { class: "pc-input pc-rep-area", rows, maxLength: max, placeholder: ph, value: rep[key], "aria-label": label, oninput: (e) => { rep[key] = e.target.value; e.target.classList.remove("bad"); update(); } });
          const what = area("what", t("rep.whatPh"), t(idea ? "rep.idea" : "rep.what"), 3, 1000);
          const ready = () => {
            if (rep.what.trim().length > 4) { update(); return true; }
            what.classList.add("bad"); what.focus();
            BdApi.UI.showToast(t("rep.empty"), { type: "warning" });
            return false;
          };
          const kinds = Object.fromEntries(Object.keys(REPORT_KINDS).map((k) => [k, t(`rep.k.${k}`)]));
          update();
          wrap.replaceChildren(
            h("div", { class: "pc-desc", textContent: t("rep.desc") }),
            group(null, [
              stack(t("rep.kind"), null, select(kinds, rep.kind, (v) => { rep.kind = v; draw(); })),
              stack(t(idea ? "rep.idea" : "rep.what"), t("rep.names"), what),
              !idea && stack(t("rep.exp"), null, area("exp", t("rep.optional"), t("rep.exp"), 1, 400)),
              !idea && row(t("rep.log"), t("rep.logDesc"), sw(rep.log, (v) => { rep.log = v; draw(); })),
              !idea && rep.log && h("details", { class: "pc-rep-more", open: !!ui.repOpen, ontoggle: (e) => { ui.repOpen = e.target.open; } }, h("summary", { textContent: t("rep.preview") }), pre),
            ].filter(Boolean)),
            h("div", { class: "pc-rep-foot" },
              btn(t("rep.copy"), "ghost", async () => {
                if (!ready()) return;
                try { await navigator.clipboard.writeText(issue.body); BdApi.UI.showToast(t("rep.copied"), { type: "success" }); }
                catch (e) { this.warn("clipboard failed", e); BdApi.UI.showToast(String(e), { type: "error" }); }
              }),
              btn(t("rep.open"), "", () => {
                if (!ready()) return;
                link("", issue.url).click();
                if (issue.cut) navigator.clipboard.writeText(issue.body).catch((e) => this.warn("clipboard failed", e)); // the address could not hold the whole text
                BdApi.UI.showToast(t(issue.cut ? "rep.cut" : "rep.opened"), { type: "info", timeout: 8000 });
              })));
        };
        draw();
        return wrap;
      };

      return [sheetHead(h("span", { class: "pc-logo" }, icon("radar", 20)), t(HELP[id]), "", `VoiceRadar v${installed}`), { report: reportView, credits: creditsView }[id]()];
    };

    // ── history: grouped by day, newest first, a page at a time ──
    const historyHost = h("div", { class: "pc-host" });
    const HIST_PAGE = 20;
    const renderHistory = () => {
      if (!historyHost.isConnected && historyHost.dataset.built) { this.renderHistory = null; return; }
      historyHost.dataset.built = "1";
      ui.hik ??= "all"; ui.hin ??= HIST_PAGE;
      const hiq = norm(ui.hiq.trim());
      const kindOf = (e) => (e.type === "join" || e.type === "leave" ? e.type : "other");
      const shown = this.history.filter((e) => (ui.hik === "all" || kindOf(e) === ui.hik) && (!hiq || hit(hiq, e.uid, e.name, this.userName(e.uid)) || hit(hiq, e.cid, e.channel, e.guild)));
      const loc = this.lang(), dayKey = (ts) => new Date(ts).toDateString();
      const today = dayKey(Date.now()), yest = dayKey(Date.now() - 864e5);
      const dayTitle = (ts) => { const k = dayKey(ts); return k === today ? t("habits.today") : k === yest ? t("history.yesterday") : new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long" }).format(ts); };
      const timeFmt = new Intl.DateTimeFormat(loc, { hour: "2-digit", minute: "2-digit" });
      // one click per row: it opens what the event is about. Join only while someone of the event is still there, on the latest event of that channel
      const offered = new Set([this.current.get(this.UserStore?.getCurrentUser()?.id)]);
      const rowOf = (e) => {
        const msg = e.msg ?? this.describe(e.type, this.userName(e.uid) || e.name, e.channel ?? e.cid, e.guild, false);
        const sid = e.squad ? (cfg.squads[e.sid] ? e.sid : Object.keys(cfg.squads).find((k) => cfg.squads[k].name === e.squad)) : null;
        const there = e.type === "join" && e.cid && !offered.has(e.cid) && (e.squad ? cfg.squads[sid]?.members ?? [] : [e.uid]).some((u) => this.current.get(u) === e.cid);
        if (there) offered.add(e.cid);
        const run = e.report ? () => this.openDigest(e.report) : sid ? () => this.openEntry("squad", sid) : e.uid && !e.squad ? () => this.openPerson(e.uid) : null;
        const el = h("div", { class: `pc-hrow ${e.type}`, title: e.report ? t("digest.view") : "" },
          h("span", { class: "pc-hdot" }),
          e.uid ? avatarEl(e.uid, "pc-avatar", 24) : h("span", { class: "pc-ph" }),
          h("div", { class: "pc-hrow-main" }, h("span", { class: "pc-hrow-msg", textContent: msg }),
            h("span", { class: "pc-hrow-time", textContent: [timeFmt.format(e.ts), e.dur ? this.fmtDur(e.dur) : ""].filter(Boolean).join(" · ") })),
          there ? btn(t("toast.join"), "ghost sm", (ev) => { ev.stopPropagation(); this.joinChannel(e.cid, true); }) : null);
        return run ? opensRow(el, run) : el;
      };
      const perDay = new Map();
      for (const e of shown) perDay.set(dayKey(e.ts), (perDay.get(dayKey(e.ts)) ?? 0) + 1);
      const days = [];
      for (const e of shown.slice(0, ui.hin)) { const k = dayKey(e.ts); if (days.at(-1)?.k !== k) days.push({ k, ts: e.ts, rows: [] }); days.at(-1).rows.push(rowOf(e)); }
      const list = h("div", { class: "pc-history" }, days.map((d) => h("section", { class: "pc-group" },
        h("div", { class: "pc-group-h" }, h("span", { textContent: dayTitle(d.ts) }), h("span", { class: "pc-count", textContent: String(perDay.get(d.k)) })),
        h("div", { class: "pc-group-b" }, d.rows))));
      if (!shown.length) list.append(h("div", { class: "pc-empty", textContent: this.history.length ? t("filter.none", { q: ui.hiq.trim() }) : t("history.empty") }));
      if (shown.length > ui.hin) list.append(h("div", { class: "pc-more" }, btn(t("list.showMore", { n: Math.min(HIST_PAGE, shown.length - ui.hin) }), "ghost sm", () => { ui.hin += HIST_PAGE; renderHistory(); })));
      const kinds = seg({ all: t("history.k.all"), join: t("history.k.join"), leave: t("history.k.leave"), other: t("history.k.other") }, ui.hik, (v) => { ui.hik = v; ui.hin = HIST_PAGE; keepFocus(historyHost, renderHistory); });
      kinds.classList.add("wide");
      historyHost.replaceChildren(
        h("div", { class: "pc-sect-title", title: t("history.desc") }, t("act.history"), h("span", { class: "pc-count", textContent: String(shown.length) })),
        historySearch, kinds,
        list);
    };
    const historySearch = filterBox("hiq", () => { ui.hin = HIST_PAGE; renderHistory(); });
    this.renderHistory = renderHistory;

    // ── rows of the Radar list ──
    const voiceCount = (cid) => this.voiceCount(cid);

    /** One line per person, channel or squad: who, where, what is on. A click shows the panel with every option. */
    const frow = ({ kind, id, lead, title, tags = [], meta, live, hour, actions, off, color }) => {
      const el = h("div", { class: `pc-frow${off ? " off" : ""}` }, lead,
        h("div", { class: "pc-li-main" },
          h("div", { class: "pc-frow-title" }, color ? (() => { const d = h("i", { class: "pc-frow-dot" }); d.style.background = color; return d; })() : null, h("span", { textContent: title, title }), tags),
          h("div", { class: `pc-frow-meta${live ? " live" : ""}`, textContent: meta, title: meta })),
        h("div", { class: "pc-frow-tog", onclick: (e) => e.stopPropagation() }, hour ? h("span", { class: "pc-frow-hour", textContent: hour }) : null, actions));
      el.dataset.entry = `${kind}:${id}`;
      return opens(el, () => this.toggleEntry(kind, id));
    };
    const tag = (ic, tip) => { const e = icon(ic, 13); e.title = tip; e.classList.add("pc-frow-tag"); return e; };
    const hoursTag = (rule) => (rule?.from ? tag("clock", `${rule.from} → ${rule.to}`) : null);
    const joinBtn = (cid) => btn(t("toast.join"), "sm", () => this.joinChannel(cid, true));
    /** The everyday alert of a row, on or off in one click. */
    const bell = (on, run, label) => {
      const tip = label ?? t(on ? "row.bellOn" : "row.bellOff");
      return h("button", { class: `pc-iconbtn pc-bell${on ? " on" : ""}`, title: tip, "aria-label": label ?? t("menu.conn"), "aria-pressed": String(!!on), onclick: (e) => { e.stopPropagation(); run(!on); this.save(); this.onFollowChange?.(); this.drawSheet(); } }, icon(on ? "bell" : "bellOff", 17));
    };
    const leaveNote = (rule) => (rule?.leave ? t(rule.join ? "row.leaves" : "row.leavesOnly") : "");

    /** `inChannel`: the card around the row already says where they are. `soon`: their forecast. */
    const userRow = (id, { inChannel, soon } = {}) => {
      const rule = cfg.users[id], cid = this.current.get(id), since = this.voiceSince.get(id), seen = this.lastSeen(this.habits.users[id]);
      const time = since ? t("live.for", { t: this.fmtDur(Date.now() - since) }) : "";
      const game = this.gameOf(id), playing = game ? t("game.on", { game: game.name }) : "", from = game?.since ? t("live.for", { t: this.fmtDur(Date.now() - game.since) }) : "";
      const state = !cid && game ? [t("game.now", { game: game.name }), from].filter(Boolean).join(" · ") : cid ? (inChannel ? time || t("habits.inVoice") : [this.channelWhere(cid), time].filter(Boolean).join(" · ")) : seen ? t("habits.seen", { ago: this.agoText(seen) }) : t("habits.neverSeen");
      const late = !cid && this.lateHour(id, this.habits.users[id]) != null ? t("habits.late") : "";
      const lead = avatarEl(id, "pc-avatar", 42);
      lead.classList.toggle("live", !!cid);
      return frow({ kind: "user", id, live: !!cid && !inChannel, color: rule?.color, title: this.userName(id), lead, hour: soon ? hourLabel(soon.hour) : "",
        meta: [state, this.voiceNote(id), cid ? playing : "", soon ? t("live.chance", { pct: soon.pct }) : "", rule?.onlyChannel ? `#${this.ChannelStore?.getChannel(rule.onlyChannel)?.name ?? rule.onlyChannel}` : "", late, leaveNote(rule)].filter(Boolean).join(" · "),
        tags: [this.isLive(id) ? h("span", { class: "pc-badge live", textContent: t("stream.on"), title: t("stream.tip") }) : null, rule?.vip ? tag("star", t("vip.label")) : null, this.watchActive(id) ? tag("bell", t("watch.row")) : null, hoursTag(rule)],
        actions: [cid ? null : msgBtn(id), bell(!!rule?.join, (v) => { (cfg.users[id] ??= { join: false, leave: false }).join = v; })] }); // a squad member may not be followed yet
    };

    const channelRow = (id, rule) => {
      const lbl = this.channelLabel(id), n = voiceCount(id);
      return frow({ kind: "channel", id, title: lbl.title, live: n > 0, lead: channelEl(id, 42), tags: [hoursTag(rule)],
        meta: [n ? (n === 1 ? t("live.countOne") : t("live.count", { n })) : "", lbl.sub.split(" · ")[0], rule.filterMode !== "off" ? t(`filter.${rule.filterMode}`) : "", rule.minUsers > 0 ? `≥ ${rule.minUsers}` : "", leaveNote(rule)].filter(Boolean).join(" · "),
        actions: [n ? joinBtn(id) : null, bell(rule.join, (v) => { rule.join = v; })] });
    };

    /** "2/3 in Wardogs", or "2 in Wardogs · 1 in General" when the members are spread out. */
    const squadState = (sq, st = this.squadStatus(sq)) => {
      const name = (cid) => this.ChannelStore.getChannel(cid)?.name ?? cid;
      const play = st.best ? null : this.byGame(sq.members)[0];
      if (play?.uids.length > 1) return t("squads.playing", { n: play.uids.length, total: sq.members.length, game: play.name });
      return !st.best ? t("squads.liveNone") : st.groups.length === 1 ? t("squads.liveAt", { n: st.best.members.length, total: sq.members.length, where: name(st.best.cid) })
        : st.groups.map((g) => t("squads.part", { n: g.members.length, where: name(g.cid) })).join(" · ");
    };
    const squadStack = (sq) => h("div", { class: "pc-mini-stack" }, sq.members.slice(0, 3).map((m) => { const a = avatarEl(m, "pc-avatar sm", 32); a.classList.toggle("live", this.current.has(m)); return a; }));
    const squadRow = (sid, sq) => {
      const st = this.squadStatus(sq);
      return frow({ kind: "squad", id: sid, title: sq.name, color: sq.color, off: sq.enabled === false, live: !!st.best, meta: squadState(sq, st), lead: squadStack(sq),
        tags: [sq.vip ? tag("star", t("vip.label")) : null, hoursTag(sq)],
        actions: [st.best ? joinBtn(st.best.cid) : null, bell(sq.enabled !== false, (v) => { sq.enabled = v; this.seedSquads(); }, `${t("squads.enabled")}: ${sq.name}`)] });
    };

    /** Start following from the search, then show the panel. */
    const addEntry = (kind, id) => {
      if (kind === "channel") cfg.channels[id] ??= this.newChannelRule({ join: true });
      else cfg.users[id] ??= { join: true, leave: false };
      this.save();
      if (this.modalTab !== "live") this.goTab("live"); else this.onFollowChange?.();
      this.openEntry(kind, id);
    };
    const newSquad = () => { const id = this.createSquad(); if (this.modalTab === "live") this.onFollowChange?.(); this.openEntry("squad", id); };

    /** Redraw a block without stealing the keyboard position. */
    const keepFocus = (host, draw) => {
      const all = () => [...host.querySelectorAll("button,input,[role=button]")], held = document.activeElement, at = host.contains(held) ? all().indexOf(held) : -1;
      draw();
      if (at >= 0) (held.isConnected ? held : all()[at])?.focus({ preventScroll: true }); // a kept element (the search of a people list) first
    };
    /** Everyone in a channel as a compact grid, followed people first. Kept per place, so a live redraw loses neither the search nor the scroll. */
    const rosters = new Map(), ROSTER_PAGE = 60;
    const roster = (key, everyone, hidden = everyone) => {
      let box = rosters.get(key);
      if (!box) {
        ui[key] ??= "";
        const list = h("div", { class: "pc-roster-list" });
        box = { list, cap: ROSTER_PAGE, state: "", el: h("div", { class: "pc-roster" }, list), find: filterBox(key, () => { box.cap = ROSTER_PAGE; list.scrollTop = 0; box.draw(); }, "list.searchShort") };
        rosters.set(key, box);
      }
      box.draw = () => {
        const q = ui[key].trim().toLowerCase(), name = (u) => this.userName(u);
        const wanted = (q ? everyone.filter((u) => u === q || name(u).toLowerCase().includes(q) || this.UserStore?.getUser(u)?.username?.toLowerCase().includes(q)) : hidden)
          .map((u) => [u, name(u), this.isTracked(u) ? 0 : 1]).sort((a, b) => a[2] - b[2] || a[1].localeCompare(b[1], undefined, { numeric: true }));
        if (everyone.length > 12 || q) { if (box.find.parentNode !== box.el) box.el.prepend(box.find); } else box.find.remove();
        const state = JSON.stringify([wanted, box.cap, q, this.lang()]);
        if (state === box.state) return;
        box.state = state;
        const count = [0, 0], nodes = [], top = box.list.scrollTop;
        for (const w of wanted) count[w[2]]++;
        wanted.slice(0, box.cap).forEach(([u, label, kind], i, a) => {
          if (count[0] && count[1] && kind !== a[i - 1]?.[2]) nodes.push(h("div", { class: "pc-roster-h", textContent: t(kind ? "live.rest" : "live.followed") }));
          nodes.push(personBtn(u, [avatarEl(u, "pc-avatar", 28), h("span", { textContent: label })], "pc-who"));
        });
        if (!wanted.length) nodes.push(h("div", { class: "pc-empty", textContent: t("filter.none", { q: ui[key].trim() }) }));
        if (wanted.length > box.cap) nodes.push(h("div", { class: "pc-more" }, btn(t("list.showMore", { n: Math.min(ROSTER_PAGE, wanted.length - box.cap) }), "ghost sm", () => { box.cap += ROSTER_PAGE; box.draw(); })));
        box.list.replaceChildren(...nodes);
        box.list.scrollTop = top;
      };
      box.draw();
      return box.el;
    };
    // ── radar page: one list sorted by presence, the radar beside it ──
    const liveHost = h("div", { class: "pc-live" });
    const sect = (title, count, ...kids) => h("section", { class: "pc-sect" }, h("div", { class: "pc-sect-title" }, title, count ? h("span", { class: "pc-count", textContent: String(count) }) : null), ...kids);
    let blipKey = "";
    let radarEl = null;
    /** Distance from the centre is time: in voice, within 2 hours, within 12 hours. */
    const radar = (inVoice, coming) => {
      const near = coming.filter((f) => f.k < 2), far = coming.filter((f) => f.k >= 2);
      const key = JSON.stringify([inVoice.map((u) => [u, this.current.get(u)]), coming, this.lang()]);
      if (radarEl && key === blipKey) return radarEl; // unchanged: keep the element, so the sweep does not jump
      blipKey = key;
      const SIZE = 304, RINGS = [[56, 8], [98, 12], [136, 16]]; // radius in px, places on the ring
      const place = (list, ring, make) => {
        const [rad, cap] = RINGS[ring], over = list.length > cap, rest = over ? list.slice(cap - 1) : [];
        const shown = over ? [...list.slice(0, cap - 1), null] : list; // the last place says how many do not fit
        return shown.map((x, i) => {
          const a = ((i / shown.length) * 360 - 90 + ring * 40) * (Math.PI / 180), el = x ? make(x) : h("div", { class: "pc-blip rest", textContent: `+${rest.length}`, title: rest.map((o) => this.userName(o.uid ?? o)).join(", ") });
          el.style.left = `${SIZE / 2 + rad * Math.cos(a)}px`; el.style.top = `${SIZE / 2 + rad * Math.sin(a)}px`;
          return el;
        });
      };
      const blip = (uid, cls, tip) => { const b = personBtn(uid, avatarEl(uid, "pc-avatar", 34), `pc-blip ${cls}`); b.title = tip; b.setAttribute("aria-label", tip); return b; };
      const soonBlip = (f) => blip(f.uid, f.k < 2 ? "near" : "far", t("live.blipSoon", { name: this.userName(f.uid), hour: hourLabel(f.hour), pct: f.pct }));
      const me = this.UserStore?.getCurrentUser()?.id;
      const self = h("div", { class: "pc-blip me", title: t("live.you") }, me ? avatarEl(me, "pc-avatar", 34) : null);
      self.style.left = self.style.top = `${SIZE / 2}px`;
      const leg = (cls, label, n) => h("span", {}, h("i", { class: cls }), label, h("b", { textContent: String(n) }));
      radarEl = h("div", { class: "pc-radar-card" },
        h("div", { class: "pc-radar" },
          h("div", { class: "pc-sweep" }), ...RINGS.map(([rad]) => { const o = h("div", { class: "pc-ring" }); o.style.width = o.style.height = `${rad * 2}px`; return o; }),
          self,
          ...place(inVoice, 0, (uid) => blip(uid, "on", t("live.blipNow", { name: this.userName(uid), where: this.channelWhere(this.current.get(uid)) }))),
          ...place(near, 1, soonBlip), ...place(far, 2, soonBlip)),
        h("div", { class: "pc-radar-leg" }, leg("on", t("habits.inVoice"), inVoice.length), leg("near", t("live.leg2"), near.length), leg("far", t("live.leg12"), far.length)));
      return radarEl;
    };
    const channelCard = (cid, uids) => {
      const mine = this.current.get(this.UserStore?.getCurrentUser()?.id) === cid;
      const n = Math.max(voiceCount(cid), uids.length), since = Math.min(...uids.map((u) => this.voiceSince.get(u)).filter(Boolean));
      const ch = this.ChannelStore?.getChannel(cid), g = ch?.guild_id ? this.GuildStore?.getGuild(ch.guild_id) : null;
      const inside = Object.keys(this.VoiceStateStore?.getVoiceStatesForChannel?.(cid) ?? {}), everyone = [...new Set([...uids, ...inside])], hidden = everyone.filter((u) => !uids.slice(0, 6).includes(u));
      const open = ui.lvOpen === cid && hidden.length > 0, seats = this.seats(cid), waiting = this.roomWatch.has(cid);
      return h("div", { class: "pc-chan" },
        h("div", { class: "pc-chan-top" }, channelEl(cid, 42),
          h("div", { class: "pc-li-main" },
            h("button", { class: "pc-link", textContent: ch?.name ?? cid, title: ch?.name ?? cid, onclick: () => this.toggleEntry("channel", cid) }),
            h("div", { class: "pc-chan-meta", textContent: [g?.name, seats.max ? `${n}/${seats.max}` : n === 1 ? t("live.countOne") : t("live.count", { n }), Number.isFinite(since) ? t("live.for", { t: this.fmtDur(Date.now() - since) }) : ""].filter(Boolean).join(" · ") })),
          h("div", { class: "pc-li-act" }, mine ? h("span", { class: "pc-badge ok", textContent: t("live.here") }) : [btn(t("toast.join"), "sm", () => this.joinChannel(cid, true)), btn(t("toast.joinMuted"), "ghost sm", () => this.joinChannel(cid, true, true))], viewBtn(cid))),
        seats.full && !mine ? h("div", { class: "pc-sub" }, h("span", { class: "pc-badge warn", textContent: t("room.full") }), chip(waiting ? t("room.on") : t("room.notify"), waiting, () => { this.toggleRoom(cid); renderLive(); })) : null,
        uids.length ? h("div", { class: "pc-chan-rows" }, uids.slice(0, 6).map((u) => userRow(u, { inChannel: true }))) : null,
        hidden.length ? h("div", { class: "pc-chan-who" }, h("button", { class: "pc-av-btn pc-who more", title: t("live.whoTip"), "aria-expanded": String(open), onclick: () => { ui.lvOpen = open ? null : cid; keepFocus(liveHost, renderLive); if (!open) this.resolveUsers(hidden, () => { if (liveHost.isConnected) keepFocus(liveHost, renderLive); }); } },
            h("span", { class: "pc-who-stack" }, hidden.slice(0, 3).map((u) => avatarEl(u, "pc-avatar", 28))), h("span", { textContent: hidden.length === 1 ? t("live.otherOne") : t("live.others", { n: hidden.length }) }), icon("chev", 12))) : null,
        open ? roster(`lvq|${cid}`, everyone, hidden) : null);
    };
    /** One column per hour: each person stands once, at the hour they usually arrive. */
    const timeline = (coming) => {
      const now = Date.now();
      return h("div", { class: "pc-tl" }, Array.from({ length: 12 }, (_, k) => {
        const here = coming.filter((f) => f.k === k), CAP = here.length > 4 ? 3 : 4;
        return h("div", { class: `pc-tl-col${here.length ? " has" : ""}` },
          h("div", { class: "pc-tl-stack" }, here.length > CAP ? h("span", { class: "pc-tl-more", textContent: `+${here.length - CAP}`, title: here.slice(CAP).map((f) => this.userName(f.uid)).join(", ") }) : null,
            here.slice(0, CAP).reverse().map((f) => { const b = personBtn(f.uid, avatarEl(f.uid, "pc-avatar", 32)); b.title = t("live.blipSoon", { name: this.userName(f.uid), hour: hourLabel(f.hour), pct: f.pct }); b.setAttribute("aria-label", b.title); return b; })),
          h("span", { class: "pc-tl-h", textContent: `${new Date(now + k * 3600000).getHours()}h` }));
      }));
    };
    const renderLive = () => {
      const tracked = this.trackedInVoice(), coming = this.upcoming(12), playing = this.trackedPlaying();
      this.isTracked("");
      const counts = { squads: Object.keys(cfg.squads).length, users: Object.keys(cfg.users).length, channels: Object.keys(cfg.channels).length }, total = counts.squads + counts.users + counts.channels;
      const around = this.dock?.firstChild;
      if (around) keepFocus(around, () => around.replaceChildren(
        sect(t("live.around"), 0, radar(tracked, coming)),
        sect(t("live.next"), 0, h("div", { class: "pc-desc", textContent: coming.length ? t("live.nextDesc") : [...this.trackedIds].some((u) => (this.habits.users[u]?.total ?? 0) >= HABIT_MIN_JOINS) ? t("live.nextEmpty") : t("live.nextNone", { n: HABIT_MIN_JOINS }) }), coming.length ? h("div", { class: "pc-chart" }, timeline(coming)) : null)));
      const follow = btn(`＋ ${t("live.start")}`, "sm", () => this.openPalette());
      if (!total) {
        liveHost.replaceChildren(h("div", { class: "pc-onb" }, h("div", { class: "pc-onb-title", textContent: t("onb.title") }),
          ...[1, 2, 3].map((n) => h("div", { class: "pc-onb-step" }, h("span", { textContent: String(n) }), h("div", { textContent: t(`onb.${n}`) }))),
          h("div", { class: "pc-sub" }, follow, btn(`＋ ${t("squads.new")}`, "ghost sm", newSquad), btn(t("tour.name"), "ghost sm", () => this.startTour()))));
        return;
      }
      // channels holding followed people, then followed channels that are not empty; the fullest first
      const chans = this.busyChannels().filter(([, uids]) => ui.filter !== "users" || uids.length);
      const shownChans = ui.lvAll ? chans : chans.slice(0, 3);
      const missed = this.missed.list, missShown = missed.slice(0, ui.msAll ? MISSED_MAX : 4);
      const missRow = (m) => {
        const still = ["join", "near", "stream"].includes(m.type) && m.ids.some((u) => this.current.get(u) === m.cid && (m.type !== "stream" || this.isLive(u)));
        return opensRow(h("div", { class: `pc-hrow ${m.type}` }, h("span", { class: "pc-hdot" }), avatarEl(m.uid, "pc-avatar", 24),
          h("span", { class: "pc-hrow-time", textContent: this.formatTime(m.ts) }), h("span", { class: "pc-hrow-msg", textContent: m.msg }), h("span", { class: "pc-badge", textContent: t(`missed.${m.reason}`) }),
          still ? btn(t("toast.join"), "ghost sm", (ev) => { ev.stopPropagation(); this.joinChannel(m.cid, true); }) : null), () => (m.ids.length > 1 && m.cid ? this.openEntry("channel", m.cid) : this.openPerson(m.uid)));
      };
      const kept = rosters.get(`lvq|${ui.lvOpen}`), scrolled = kept?.list.scrollTop ?? 0; // taken off the page, a list goes back to its top
      const all = ui.filter === "all", on = (k) => all || ui.filter === k, more = (ui.more ??= {}), CAP = 8;
      /** A titled block of rows: the first 8 with every kind on screen, the rest on demand. */
      const block = (key, title, rows, right, empty) => {
        const fold = all && rows.length > CAP && !more[key];
        return h("section", { class: "pc-sect" },
          h("div", { class: "pc-sec-head" }, h("div", { class: "pc-sect-title" }, title, h("span", { class: "pc-count", textContent: String(rows.length) })), h("span", { class: "pc-grow" }), right),
          rows.length ? h("div", { class: "pc-group" }, h("div", { class: "pc-group-b" }, (fold ? rows.slice(0, CAP) : rows).map((make) => make()))) : h("div", { class: "pc-empty", textContent: empty }),
          all && rows.length > CAP ? h("div", { class: "pc-more" }, btn(fold ? t("list.showAll", { n: rows.length }) : t("list.showLess"), "ghost sm", () => { more[key] = !more[key]; keepFocus(liveHost, renderLive); })) : null);
      };
      const byName = (a, b) => String(a).localeCompare(String(b)), expected = new Set(coming.map((f) => f.uid));
      const soon = coming.filter((f) => !playing.includes(f.uid));
      const away = Object.keys(cfg.users).filter((u) => !this.current.has(u) && !expected.has(u) && !playing.includes(u)).sort((a, b) => byName(this.userName(a), this.userName(b)));
      const squads = Object.entries(cfg.squads).map(([id, sq]) => [id, sq, sq.members.some((m) => this.current.has(m))]).sort((a, b) => b[2] - a[2] || byName(a[1].name, b[1].name));
      const channels = Object.entries(cfg.channels).sort((a, b) => (voiceCount(b[0]) > 0) - (voiceCount(a[0]) > 0) || byName(this.channelLabel(a[0]).title, this.channelLabel(b[0]).title));
      const importBar = () => {
        const input = h("input", { class: "pc-input", placeholder: t("squads.importPh"), autocomplete: "off", spellcheck: false, value: ui.impText ?? "", oninput: () => { ui.impText = input.value; } });
        const go = () => {
          const id = this.importSquad(input.value);
          if (!id) return BdApi.UI.showToast(t("squads.importBad"), { type: "error" });
          BdApi.UI.showToast(t("squads.importOk", { name: this.cfg.squads[id].name }), { type: "success" });
          ui.impOpen = false; ui.impText = ""; renderLive(); this.openEntry("squad", id);
        };
        input.onkeydown = (e) => { if (e.key === "Enter") go(); };
        return h("div", { class: "pc-import pc-sub" }, h("div", { class: "pc-grow" }, input), btn(t("squads.importGo"), "", go));
      };
      const squadBlock = () => {
        const el = block("squads", t("flt.squads"), squads.map(([id, sq]) => () => squadRow(id, sq)), [
          btn(t("squads.importShort"), "ghost sm", () => { ui.impOpen = !ui.impOpen; renderLive(); if (ui.impOpen) liveHost.querySelector(".pc-import input")?.focus(); }),
          btn(`＋ ${t("squads.new")}`, "ghost sm", newSquad)], t("empty.squads"));
        if (ui.impOpen) el.firstChild.after(importBar());
        return el;
      };
      // what happens now, then soon, then the rest; a person stands once
      liveHost.replaceChildren(...[
        h("div", { class: "pc-filters" }, ["all", "squads", "users", "channels"].map((k) => h("button", { class: `pc-fchip${ui.filter === k ? " on" : ""}`, "aria-pressed": String(ui.filter === k), onclick: () => { ui.filter = k; keepFocus(liveHost, renderLive); } },
          t(`flt.${k}`), h("b", { textContent: String(k === "all" ? total : counts[k]) }))), h("span", { class: "pc-grow" }), follow),
        on("users") ? sect(t("live.title"), chans.length, chans.length ? h("div", { class: "pc-list" }, shownChans.map(([cid, uids]) => channelCard(cid, uids))) : h("div", { class: "pc-empty", textContent: t("live.none") }),
          chans.length > 3 ? h("div", { class: "pc-more" }, btn(ui.lvAll ? t("list.showLess") : t("list.showAll", { n: chans.length }), "ghost sm", () => { ui.lvAll = !ui.lvAll; renderLive(); })) : null) : null,
        on("users") && playing.length ? block("game", t("live.playing"), playing.map((u) => () => userRow(u))) : null,
        all && missed.length ? h("section", { class: "pc-sect" },
          h("div", { class: "pc-sec-head" }, h("div", { class: "pc-sect-title" }, t("missed.title"), h("span", { class: "pc-count", textContent: String(missed.length) })), h("span", { class: "pc-grow" }),
            btn(t("missed.seen"), "ghost sm", () => { this.missed.list = []; this.dirty.add("missed"); this.flush(); renderLive(); })),
          h("div", { class: "pc-group" }, h("div", { class: "pc-group-b" }, missShown.map(missRow))),
          missed.length > 4 ? h("div", { class: "pc-more" }, btn(ui.msAll ? t("list.showLess") : t("list.showAll", { n: missed.length }), "ghost sm", () => { ui.msAll = !ui.msAll; renderLive(); })) : null) : null,
        on("users") && soon.length ? block("soon", t("live.expected"), soon.map((f) => () => userRow(f.uid, { soon: f }))) : null,
        on("squads") ? squadBlock() : null,
        on("users") && away.length ? block("away", t("live.offline"), away.map((u) => () => userRow(u))) : null,
        on("channels") && (channels.length || !all) ? block("channels", t("flt.channels"), channels.map(([id, rule]) => () => channelRow(id, rule)), null, t("empty.channels")) : null].filter(Boolean));
      this.markEntry();
      if (kept?.el.isConnected) kept.list.scrollTop = scrolled;
      this.resolveUsers([...this.trackedIds, ...missed.map((m) => m.uid)], () => { if (liveHost.isConnected) renderLive(); });
    };

    // ── side panel: one view per person, channel or squad, alerts first, then what is known, on one scroll ──
    const sheetHead = (lead, name, handle, state, on, game) => h("div", { class: "pc-sheet-head" }, lead,
      h("div", { class: "pc-li-main" }, h("div", { class: "pc-sheet-name", textContent: name, title: name }), handle ? h("div", { class: "pc-li-meta", textContent: handle }) : null, h("div", { class: `pc-sheet-state${on ? " on" : ""}`, textContent: state }), game ? gameLine(game) : null),
      h("button", { class: "pc-iconbtn", title: t("toast.close"), "aria-label": t("toast.close"), onclick: () => this.closeSheet() }, icon("x", 18)));
    /** The options set once and forgotten, folded; the count says that some are in use. */
    const moreOptions = (inUse, rows) => {
      const n = inUse.filter(Boolean).length;
      return h("div", { class: "pc-sect" },
        h("button", { class: `pc-fold${ui.shMore ? " open" : ""}`, "aria-expanded": String(!!ui.shMore), onclick: () => { ui.shMore = !ui.shMore; this.drawSheet(); } }, icon("chev", 16), h("span", { textContent: t("sheet.more") }), n ? h("span", { class: "pc-count", textContent: t("sheet.moreSet", { n }) }) : null),
        ui.shMore ? group(null, rows.filter(Boolean)) : null);
    };
    const kpiOf = (value, label) => h("div", { class: "pc-kpi" }, h("b", { textContent: value }), h("span", { textContent: label }));
    const facts = (rows) => { const kv = rows.filter(([, v]) => v); return kv.length ? h("div", { class: "pc-group pc-pad" }, h("div", { class: "pc-kv" }, kv.flatMap(([k, v]) => [h("span", { class: "pc-kv-l", textContent: k }), h("span", { class: "pc-kv-v", textContent: v })]))) : null; };
    const stack = (title, desc, control) => h("div", { class: "pc-row pc-stackrow" }, h("div", { class: "pc-row-label" }, h("div", { class: "pc-row-title", textContent: title }), desc && h("div", { class: "pc-desc", textContent: desc })), control);
    const sheetUpd = () => { this.save(); this.onFollowChange?.(); this.drawSheet(); };
    const goBtns = (cid) => { const view = btn(t("view.open"), "ghost sm", () => this.viewChannel(cid)); view.title = t("view.tip"); return [btn(t("toast.join"), "sm", () => this.joinChannel(cid, true)), btn(t("toast.joinMuted"), "ghost sm", () => this.joinChannel(cid, true, true)), view]; };
    const hoursRows = (rule) => [
      row(t("hours.on"), t("hours.desc"), sw(!!rule.from, (v) => { rule.from = v ? "18:00" : ""; rule.to = v ? "23:59" : ""; sheetUpd(); })),
      rule.from ? sub(stack(t("quiet.range"), null, h("div", { class: "pc-sub", style: "flex-wrap:nowrap" }, time(rule.from, (v) => { rule.from = v; sheetUpd(); }), h("span", { class: "pc-desc", textContent: "→" }), time(rule.to, (v) => { rule.to = v; sheetUpd(); })))) : null];
    /** Games Discord knows and those being played, by name; what was typed can be added as it is. */
    const searchGames = (rule) => (q) => {
      const had = new Set((rule.games ?? []).map(gameKey)), out = new Map(), add = (name, rank, sub_) => { const k = gameKey(name); if (k && k.includes(q) && !had.has(k) && !out.has(k)) out.set(k, { id: name, label: name, sub: sub_, rank: rank + (k === q ? -9 : k.startsWith(q) ? 0 : 3) }); };
      for (const g of this.byGame([...this.trackedIds])) add(g.name, 0, t("game.playedNow"));
      if (q.length > 1) for (const g of this.knownGames()) if (g.k.includes(q)) add(g.name, 1, "");
      const best = [...out.values()].sort((a, b) => a.rank - b.rank || a.label.length - b.label.length).slice(0, 7);
      if (!out.has(q) && !had.has(q)) best.push({ id: q, label: q, sub: t("game.typed") });
      return best;
    };
    /** The game alert of a person or a squad: a switch, then the games it is limited to. */
    const gameRows = (rule, title, desc, done) => [
      row(title, desc, sw(!!rule.game, (v) => { rule.game = v; done(); })),
      ...(rule.game ? [sub(stack(t("game.which"), rule.games?.length ? null : t("game.any"), h("div", { class: "pc-stackbox" },
        rule.games?.length ? h("div", { class: "pc-sub" }, rule.games.map((g) => h("span", { class: "pc-tag" }, h("span", { class: "pc-cut", textContent: g, title: g }), h("button", { class: "pc-x", title: t("remove"), "aria-label": `${t("remove")} ${g}`, onclick: () => { rule.games = rule.games.filter((x) => x !== g); done(); } }, icon("x", 12))))) : null,
        (rule.games?.length ?? 0) < GAMES_MAX ? addRow(t("game.ph"), (name) => { if (!rule.games?.some((x) => gameKey(x) === gameKey(name))) (rule.games ??= []).push(name); done(); }, searchGames(rule)) : null)))] : [])];
    const foot = (id, ...actions) => h("div", { class: "pc-li-foot" }, h("span", { class: "pc-desc", textContent: id }), h("div", { class: "pc-sub" }, actions));
    const people = (ids, onRemove) => h("div", { class: "pc-members" }, ids.map((m) => h("div", { class: "pc-member" }, personBtn(m, [(() => { const a = avatarEl(m, "pc-avatar sm", 28); a.classList.toggle("live", this.current.has(m)); return a; })(), h("span", { textContent: this.userName(m) })], "plain"),
      onRemove ? h("button", { class: "pc-x", title: t("remove"), "aria-label": `${t("remove")} ${this.userName(m)}`, onclick: () => onRemove(m) }, icon("x", 12)) : null)));

    const userSheet = (uid) => {
      const u = this.habits.users[uid], st = this.stats, o = st.byUser[uid], rule = cfg.users[uid], cid = this.current.get(uid), since = this.voiceSince.get(uid), seen = this.lastSeen(u);
      const name = this.userName(uid, u?.name ?? o?.name), handle = this.UserStore?.getUser(uid)?.username, game = this.gameOf(uid), friend = (this.RelationshipStore?.getFriendIDs?.() ?? []).includes(uid);
      const state = cid ? [this.isLive(uid) ? t("stream.on") : "", this.channelWhere(cid), since ? t("live.for", { t: this.fmtDur(Date.now() - since) }) : "", this.voiceNote(uid)].filter(Boolean).join(" · ") : seen ? t("habits.seen", { ago: this.agoText(seen) }) : t("habits.neverSeen");
      const follow = () => { cfg.users[uid] = { join: true, leave: false }; sheetUpd(); };
      const head = [sheetHead(h("div", { class: `pc-sheet-av${cid ? " on" : ""}` }, avatarEl(uid, "pc-avatar", 64)), name, handle ? `@${handle}` : "", state, !!cid, game && [t("game.now", { game: game.name }), game.since ? t("live.for", { t: this.fmtDur(Date.now() - game.since) }) : ""].filter(Boolean).join(" · ")),
        h("div", { class: "pc-sub" }, cid ? goBtns(cid) : null, rule ? null : btn(t("person.follow"), cid ? "ghost sm" : "sm", follow), btn(t("msg.open"), "ghost sm", () => this.openDM(uid)))];
      const set_ = (k) => (v) => { rule[k] = v; sheetUpd(); };
      const alerts = !rule ? [] : [
        sect(t("sheet.alerts"), 0, group(null, [row(t("menu.conn"), null, sw(rule.join, set_("join"))), row(t("menu.disc"), null, sw(rule.leave, set_("leave"))),
          ...gameRows(rule, t("game.row"), t(friend ? "game.rowDesc" : "game.rowFar"), sheetUpd),
          row(t("stream.row"), t("stream.desc"), sw(!!rule.stream, set_("stream"))),
          row(t("watch.row"), t("watch.rowDesc"), sw(this.watchActive(uid), () => { this.toggleWatch(uid); sheetUpd(); })), row(t("vip.label"), t("vip.desc"), sw(!!rule.vip, set_("vip")))])),
        moreOptions([rule.from, rule.onlyChannel, rule.sound, rule.color], [...hoursRows(rule),
          stack(t("rule.only"), null, h("div", { class: "pc-stackbox" }, rule.onlyChannel ? h("div", { class: "pc-sub" }, h("span", { class: "pc-tag" }, this.ChannelStore?.getChannel(rule.onlyChannel)?.name ?? rule.onlyChannel, h("button", { class: "pc-x", title: t("remove"), "aria-label": t("remove"), onclick: () => set_("onlyChannel")("") }, icon("x", 12)))) : addRow(t("ph.channelId"), set_("onlyChannel"), searchVoiceChannels))),
          stack(t("rule.sound"), null, soundPick(rule.sound, set_("sound"))), row(t("vip.color"), null, swatches(rule.color, set_("color"), t("digest.off")))])];
      const ready = u && u.total >= HABIT_MIN_JOINS, nx = ready && !cid ? this.nextLikely(u) : null, shift = ready ? this.activityShift(uid) : null, late = ready ? this.lateHour(uid, u) : null;
      const long = new Intl.DateTimeFormat(this.lang(), { weekday: "long" });
      const when = [nx ? t("habits.next", { when: nx.at.toDateString() === new Date().toDateString() ? t("habits.whenToday") : long.format(nx.at), hour: hourLabel(nx.at.getHours()), pct: nx.pct }) : "", habitMeta(u)].filter(Boolean).join(" · ");
      const rec = (key) => this.trends.days[key]?.u?.[uid] ?? [0, 0];
      const byTime = lastDays(14, (k) => rec(k)[1]).some((x) => x.v), days = lastDays(14, (k) => rec(k)[byTime ? 1 : 0]);
      const often = this.oftenWith(uid), events = this.history.filter((e) => e.uid === uid && !e.squad && (e.type === "join" || e.type === "leave")).slice(0, 5);
      const ms = st.together[uid] ?? 0, n = st.togetherN[uid] ?? 0, meet = Object.entries(st.togetherBy[uid] ?? {}).sort(([, a], [, b]) => b - a)[0], fav = this.favChannel(uid), streak = this.streak(uid);
      this.resolveUsers([uid, ...often.map(([id]) => id)], () => this.drawSheet(true));
      return [...head, ...alerts,
        h("div", { class: "pc-kpis two" }, kpiOf(String(Math.max(o?.join ?? 0, u?.total ?? 0)), t("stats.joins")) /* statistics only count people whose alerts are on, habits count everyone */, kpiOf(o?.ms ? this.fmtDur(o.ms) : "-", t("stats.time")),
          kpiOf(o?.ms && o.leave ? this.fmtDur(o.ms / o.leave) : "-", t("stats.avg")), kpiOf(ms ? this.fmtDur(ms) : "-", t("person.withYou"))),
        h("input", { class: "pc-input pc-note", value: cfg.notes[uid] ?? "", placeholder: t("note.ph"), "aria-label": t("note.label"), title: t("note.label"), maxLength: 160, onchange: (e) => { const v = e.target.value.trim(); if (v) cfg.notes[uid] = v; else delete cfg.notes[uid]; this.save(); } }),
        sect(t("person.when"), 0, h("div", { class: "pc-desc", textContent: when }), h("div", { class: "pc-chart pc-sheet-heat" }, habitBody(u))),
        days.some((x) => x.v) ? sect(t("person.last14"), 0, h("div", { class: "pc-chart" }, dayBars(days, (x) => (byTime ? this.fmtDur(x.v) : t("rec.dayN", { n: x.v }))))) : null,
        (() => { const f = facts([
          [t("stats.d.fav"), fav ? this.channelWhere(fav.cid) : ""], [t("rec.streak"), streak >= 2 ? t("rec.streakN", { n: streak }) : ""],
          [t("habits.late"), late != null ? t("habits.lateDesc", { hour: hourLabel(late) }) : ""],
          [t("habits.expected"), nx ? t("habits.why", { day: long.format(nx.at), hour: hourLabel(nx.at.getHours()), n: nx.n, weeks: nx.weeks }) : ""],
          [shift ? t(shift.dir === "up" ? "habits.moreActive" : "habits.lessActive") : "", shift ? t(shift.dir === "up" ? "habits.shiftUp" : "habits.shiftDown", { cur: shift.cur, prev: shift.prev }) : ""],
          [t("stats.d.sessions"), n > 1 ? t("stats.d.sessionsVal", { n, t: this.fmtDur(ms / n) }) : ""], [t("stats.d.ofTheirs"), ms && o?.ms >= ms ? `${Math.round((ms / o.ms) * 100)} %` : ""], [t("stats.d.meet"), meet ? this.channelWhere(meet[0]) : ""]]);
          return f ? sect(t("sheet.about"), 0, f) : null; })(),
        often.length ? sect(t("person.often"), 0, h("div", { class: "pc-chan-who" }, often.map(([id, k]) => { const b = personBtn(id, [avatarEl(id, "pc-avatar", 26), h("span", { textContent: this.userName(id) }), h("b", { textContent: String(k) })], "pc-who"); b.title = t("person.oftenTip", { n: k }); return b; }))) : null,
        events.length ? sect(t("person.sessions"), 0, eventList(events, (e) => e.channel ?? "?")) : null,
        rule ? foot(uid, armedBtn(`u${uid}`, t("menu.unfollow"), () => { delete cfg.users[uid]; delete cfg.watchOnce[uid]; this.save(); this.onFollowChange?.(); this.closeSheet(); })) : h("div", { class: "pc-desc", textContent: uid })];
    };
    const eventList = (events, label) => h("div", { class: "pc-group" }, h("div", { class: "pc-group-b" }, events.map((e) => h("div", { class: `pc-hrow ${e.type}` }, h("span", { class: "pc-hdot", title: t(`history.k.${e.type}`) }), h("span", { class: "pc-hrow-msg", textContent: label(e) }), h("span", { class: "pc-mv-ab", textContent: [e.dur ? this.fmtDur(e.dur) : "", this.formatTime(e.ts)].filter(Boolean).join(" · ") })))));

    const channelSheet = (cid) => {
      const lbl = this.channelLabel(cid), rule = cfg.channels[cid], o = this.stats.byChannel[cid], seats = this.seats(cid);
      const inside = Object.keys(this.VoiceStateStore?.getVoiceStatesForChannel?.(cid) ?? {});
      const follow = () => { cfg.channels[cid] = this.newChannelRule({ join: true }); sheetUpd(); };
      const head = [sheetHead(h("div", { class: "pc-sheet-av" }, channelEl(cid, 62)), lbl.title, lbl.sub.split(" · ")[0], inside.length ? (seats.max ? `${inside.length}/${seats.max}` : inside.length === 1 ? t("live.countOne") : t("live.count", { n: inside.length })) : t("sheet.nobody"), inside.length > 0),
        h("div", { class: "pc-sub" }, goBtns(cid), rule ? null : btn(t("person.follow"), "ghost sm", follow))];
      const set_ = (k) => (v) => { rule[k] = v; sheetUpd(); };
      const alerts = !rule ? [] : [
        sect(t("sheet.alerts"), 0, group(null, [row(t("menu.joins"), null, sw(rule.join, set_("join"))), row(t("menu.leaves"), null, sw(rule.leave, set_("leave"))),
          row(t("rule.minShort"), t("rule.minUsersDesc"), plain(rule.minUsers ?? 0, 0, 99, set_("minUsers")))])),
        moreOptions([rule.from, rule.filterMode !== "off", rule.sound], [...hoursRows(rule),
          stack(t("rule.filter"), null, h("div", { class: "pc-stackbox" }, select(labelled(FILTER_IDS, "filter"), rule.filterMode, set_("filterMode")),
            rule.filterMode !== "off" ? [rule.filterUsers.length ? people(rule.filterUsers, (m) => { rule.filterUsers = rule.filterUsers.filter((x) => x !== m); sheetUpd(); }) : null, addRow(t("ph.filterUser"), (v) => { if (!rule.filterUsers.includes(v)) rule.filterUsers.push(v); sheetUpd(); }, searchUsers)] : null)),
          stack(t("rule.sound"), null, soundPick(rule.sound, set_("sound")))])];
      const events = this.history.filter((e) => e.cid === cid && !e.squad && (e.type === "join" || e.type === "leave")).slice(0, 8);
      return [...head,
        inside.length ? sect(t("live.title"), inside.length, roster(`shq|${cid}`, inside)) : null,
        ...alerts,
        h("div", { class: "pc-kpis two" }, kpiOf(String(o?.join ?? 0), t("stats.joins")), kpiOf(o?.ms ? this.fmtDur(o.ms) : "-", t("stats.time"))),
        events.length ? sect(t("person.sessions"), 0, eventList(events, (e) => this.userName(e.uid, e.name))) : null,
        rule ? foot(cid, armedBtn(`c${cid}`, t("menu.unfollow"), () => { delete cfg.channels[cid]; this.save(); this.onFollowChange?.(); this.closeSheet(); })) : h("div", { class: "pc-desc", textContent: cid })];
    };

    const squadSheet = (sid) => {
      const sq = cfg.squads[sid];
      if (!sq) return [];
      const touch = () => { this.save(); this.seedSquads(); sheetUpd(); }, set_ = (k) => (v) => { sq[k] = v; touch(); };
      const st = this.squadStatus(sq), maxN = Math.max(2, sq.members.length), followed = Object.keys(cfg.users).filter((x) => !sq.members.includes(x));
      sq.minPresent = Math.min(Math.max(2, sq.minPresent || 2), maxN);
      const step = (d) => set_("minPresent")(Math.min(maxN, Math.max(2, sq.minPresent + d)));
      const lead = h("span", { class: "pc-logo big" }, icon("users", 28)); lead.style.setProperty("--pc-accent", sq.color);
      const head = [sheetHead(lead, sq.name, t("squads.members", { n: sq.members.length }), squadState(sq, st), !!st.best), st.best ? h("div", { class: "pc-sub" }, goBtns(st.best.cid)) : null];
      const members = sect(t("squads.members", { n: sq.members.length }), 0,
        sq.members.length ? people(sq.members, (m) => { sq.members = sq.members.filter((x) => x !== m); touch(); }) : h("div", { class: "pc-empty", textContent: t("squads.noMembers") }),
        addRow(t("squads.addPh"), (id) => { if (!sq.members.includes(id)) sq.members.push(id); touch(); }, (q) => searchUsers(q).filter((x) => !sq.members.includes(x.id))),
        followed.length ? h("div", { class: "pc-sub" }, btn(t("squads.fromFollowed"), "ghost sm", () => { sq.members.push(...followed); touch(); })) : null);
      const looks = sect(t("squads.looks"), 0, group(null, [stack(t("squads.name"), null, h("input", { class: "pc-input", value: sq.name, placeholder: t("squads.namePh"), maxLength: 32, onchange: (e) => set_("name")(e.target.value.trim() || sq.name) })),
        row(t("squads.color"), null, swatches(sq.color, set_("color")))]));
      const alerts = [
        sect(t("sheet.alerts"), 0, group(null, [row(t("squads.enabled"), null, sw(sq.enabled !== false, set_("enabled"))),
          row(t("squads.threshold"), t("squads.thresholdUnit"), h("div", { class: "pc-stepper" }, h("button", { "aria-label": "-1", textContent: "−", onclick: () => step(-1) }), h("span", { class: "pc-step-val", textContent: String(sq.minPresent) }), h("button", { "aria-label": "+1", textContent: "+", onclick: () => step(1) }))),
          row(t("near.row"), t("near.desc", { n: sq.minPresent - 1, need: sq.minPresent }), sw(!!sq.near, set_("near"))),
          ...gameRows(sq, t("game.squad"), t("game.squadDesc", { n: sq.minPresent }), touch),
          row(t("vip.label"), t("vip.desc"), sw(!!sq.vip, set_("vip")))])),
        moreOptions([sq.from, sq.scope === "guild", sq.sound], [...hoursRows(sq),
          stack(t("squads.scope"), t("squads.scopeDesc"), select({ channel: t("squads.scope.channel"), guild: t("squads.scope.guild") }, sq.scope ?? "channel", set_("scope"))),
          stack(t("rule.sound"), null, soundPick(sq.sound, set_("sound")))])];
      const { slots, known } = this.squadSlots(sq), day = new Intl.DateTimeFormat(this.lang(), { weekday: "long" });
      const when = sq.members.length < 2 ? null : sect(t("squads.when"), 0,
        h("div", { class: "pc-desc", textContent: slots.length ? t("squads.whenDesc", { n: sq.minPresent, known, total: sq.members.length }) : t("squads.whenNone", { n: sq.minPresent }) }),
        facts(slots.map((c) => { const name = day.format(new Date(2024, 0, 7 + c.d)); return [`${name[0].toUpperCase()}${name.slice(1)} ${hourLabel(c.hr)}`, t("live.chance", { pct: c.pct })]; })),
        cfg.habitLearn ? null : h("div", { class: "pc-sub" }, h("span", { class: "pc-desc", textContent: t("habits.off") }), btn(t("habits.openSet"), "ghost sm", () => this.goTab("settings", "smart"))));
      // a squad still being made asks for its members first, and keeps that order while the panel stays open
      const fresh = ((this.sheet?.entry ?? {}).fresh ??= sq.members.length < 2);
      return [...head, ...(fresh ? [members, looks, ...alerts, when] : [...alerts, when, members, looks]),
        h("div", { class: "pc-li-foot" }, btn(t("squads.share"), "ghost sm", async () => {
          try { await navigator.clipboard.writeText(this.squadCode(sq)); BdApi.UI.showToast(t("squads.shared"), { type: "success" }); }
          catch (e) { BdApi.UI.showToast(String(e), { type: "error" }); }
        }), armedBtn(`s${sid}`, t("squads.delete"), () => { delete cfg.squads[sid]; this.save(); this.seedSquads(); this.onFollowChange?.(); this.closeSheet(); }))];
    };
    this.entryView = (kind, id) => ({ user: userSheet, channel: channelSheet, squad: squadSheet, help: helpSheet })[kind](id);

    // ── search over everything: pages, people, channels, squads, settings, actions ──
    this.paletteView = () => {
      const SETTINGS = { notif: ["notif.type", "toast.pos", "beh.toastSecs", "hotkey.on", "beh.cooldown", "beh.batch"], sound: ["sound.enable", "sound.source", "sound.volume"], calm: ["sec.quiet", "focus.game", "focus.voice", "beh.skipDnd", "beh.skipOwn", "recap.on"],
        smart: ["habits.learn", "habits.unusual", "absence.on", "digest.label"], look: ["lang.label", "look.accent", "look.density", "look.motion"], bar: ["btn.title", "btn.peek", "btn.count"], data: ["sync.on", ...(cfg.syncOn ? ["sync.dir", "sync.follows", "sync.prefs", "sync.stats", "sync.state"] : []), "data.follows", "data.csv", "erase.stats", "erase.habits", "erase.history"], about: ["upd.title", "upd.auto", ...(cfg.updateCheck ? ["upd.now"] : [])] };
      const pages = ["live", "activity", "settings", "news"];
      const item = (label, sub_, lead, run, follow) => ({ label, sub: sub_, lead, run, follow }); // follow: what the Follow button of the line does
      const known = () => [...new Set([...this.trackedInVoice(), ...Object.keys(cfg.users), ...this.trackedIds])];
      const person = (id) => item(this.userName(id), this.current.has(id) ? this.channelWhere(this.current.get(id)) : this.gameOf(id) ? t("game.now", { game: this.gameOf(id).name }) : (this.UserStore?.getUser(id)?.username ? `@${this.UserStore.getUser(id).username}` : ""), avatarEl(id, "pc-avatar", 30), () => this.openPerson(id), cfg.users[id] ? null : () => addEntry("user", id));
      const channel = (c) => item(c.label, c.sub, icon("volume", 16), () => this.openEntry("channel", c.id), cfg.channels[c.id] ? null : () => addEntry("channel", c.id));
      const find = (q) => {
        const has = (...x) => x.some((y) => norm(y).includes(q));
        const live = [...new Set(this.trackedInVoice().map((id) => this.current.get(id)))];
        const actions = [
          ...live.map((c) => item(t("pal.join", { name: this.channelWhere(c) }), "", icon("volume", 16), () => this.joinChannel(c, true))),
          this.snoozed() ? item(t("pause.resume"), "", icon("bell", 16), () => this.snooze(0)) : item(`${t("pause.title")}: ${t("pause.60")}`, "", icon("bellOff", 16), () => this.snooze(Date.now() + 3600000)),
          item(t("notif.test"), "", icon("bell", 16), () => this.testNotification()),
          item(t("squads.new"), "", icon("plus", 16), newSquad),
          item(t("tour.name"), t("set.cat.about"), icon("compass", 16), () => this.startTour()),
          ...Object.entries(HELP).map(([id, key]) => item(t(key), t("set.cat.about"), icon("info", 16), () => this.openHelp(id))),
          ...live.map((c) => item(t("menu.viewCh", { channel: this.channelWhere(c) }), t("view.tip"), icon("eye", 16), () => this.viewChannel(c)))];
        const out = [];
        const add = (title, list, cap) => { if (list.length) out.push([title, list.slice(0, cap)]); };
        if (!q) { add("pal.people", known().map(person), 5); add("pal.actions", actions, 5); return out; }
        const mine = known().filter((id) => userHit(q, id)), more = q.length > 1 ? searchUsers(q).map((x) => x.id).filter((id) => !mine.includes(id)) : [];
        const chans = searchVoiceChannels(q), raw = input.value.trim();
        add("pal.people", mine.map(person), 6);
        add("pal.squads", Object.entries(cfg.squads).filter(([, sq]) => has(sq.name)).map(([id, sq]) => item(sq.name, squadState(sq), icon("users", 16), () => this.openEntry("squad", id))), 4);
        add("pal.channels", chans.filter((c) => cfg.channels[c.id]).map(channel), 4);
        const fresh = [...more.slice(0, 5).map(person), ...chans.filter((c) => !cfg.channels[c.id]).slice(0, 4).map(channel)];
        if (!fresh.length && !mine.length && !chans.length && isId(raw)) fresh.push(item(raw, t("pal.id"), icon("user", 16), () => addEntry("user", raw), () => addEntry("user", raw))); // someone Discord has not met yet
        add("pal.new", fresh, 9);
        add("pal.actions", actions.filter((a) => has(a.label)), 4);
        add("pal.pages", pages.map((tab) => item(t(`tab.${tab}`), tab === "activity" ? t("act.history") : "", icon("chev", 16), () => this.goTab(tab))).filter((p) => has(p.label, p.sub)), 4);
        // a block first when its own name matches, then its settings
        add("pal.settings", Object.entries(SETTINGS).flatMap(([cat, keys]) => { const block = t(`set.cat.${cat}`); return [
          ...(has(block) ? [item(block, t("tab.settings"), icon("settings", 16), () => this.goTab("settings", cat))] : []),
          ...keys.filter((k) => has(t(k), block)).map((k) => item(t(k), block, icon("settings", 16), () => this.goTab("settings", cat, t(k))))]; }), 6);
        return out;
      };
      const box = h("div", { class: "pc-pal", role: "dialog", "aria-label": t("nav.search") }), list = h("div", { class: "pc-pal-list", role: "listbox" });
      const input = h("input", { class: "pc-pal-in", placeholder: t("pal.ph"), autocomplete: "off", spellcheck: false, role: "combobox", "aria-expanded": "true", "aria-label": t("pal.ph") });
      let rows = [], at = 0;
      const mark = (n) => { if (!rows.length) return; at = (n + rows.length) % rows.length; rows.forEach(([el], i) => { el.classList.toggle("on", i === at); el.setAttribute("aria-selected", String(i === at)); }); rows[at][0].scrollIntoView({ block: "nearest" }); };
      const run = (it) => { this.closePalette(); it.run(); };
      const draw = () => {
        rows = [];
        const q = norm(input.value.trim());
        list.replaceChildren(...find(q).flatMap(([title, items]) => [h("div", { class: "pc-opt-head", textContent: t(title) }), ...items.map((it) => {
          const el = h("div", { class: "pc-opt", role: "option", onclick: () => run(it), onmousemove: () => { const k = rows.findIndex(([x]) => x === el); if (k !== at) mark(k); } }, h("span", { class: "pc-pal-lead" }, it.lead), h("div", { class: "pc-opt-text" }, h("div", { class: "pc-opt-name", textContent: it.label }), it.sub ? h("div", { class: "pc-opt-sub", textContent: it.sub }) : null),
            it.follow ? h("button", { class: "pc-btn ghost sm", tabIndex: -1, textContent: t("person.follow"), onclick: (e) => { e.stopPropagation(); this.closePalette(); it.follow(); } }) : null);
          rows.push([el, it]);
          return el;
        })]));
        if (!rows.length) list.append(h("div", { class: "pc-empty pc-pad", textContent: t("filter.none", { q: input.value.trim() }) }));
        list.scrollTop = 0;
        mark(0);
      };
      input.oninput = draw;
      input.onkeydown = (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); mark(at + (e.key === "ArrowDown" ? 1 : -1)); }
        else if (e.key === "Enter") { e.preventDefault(); if (rows[at]) run(rows[at][1]); }
        else if (e.key === "Tab") e.preventDefault(); // the list is driven from the field
      };
      this.isTracked("");
      draw();
      box.append(h("div", { class: "pc-pal-top" }, icon("search", 18), input), list, h("div", { class: "pc-pal-foot", textContent: t("pal.hint") }));
      return box;
    };

    /** The figures in the page, the history in the right column. */
    const activityView = () => {
      renderHistory();
      if (!dockless()) this.dock.firstChild.replaceChildren(historyHost);
      renderActivity();
      return activityHost;
    };

    // ── what is new: every release on one page, its version beside it, and the contents in the right column ──
    const newsView = () => {
      ui.newsQ ??= ""; ui.newsT ??= "all";
      const lang = this.lang() === "fr" ? 2 : 1, page = this.modal.querySelector(".pc-modal-body"), releases = this.releases(), installed = this.localVersion();
      // read now: what was unread stays marked until the window is opened again on something newer
      if (this.unreadNews()) { ui.newsFrom = cfg.newsSeen; cfg.newsSeen = installed; this.save(); const n = this.modal.querySelector(".pc-nav-news .pc-nav-n"); if (n && !this.updateAvailable()) n.textContent = ""; }
      const fresh = (r) => !!ui.newsFrom && newer(r.v, ui.newsFrom), smooth = cfg.motion && !window.matchMedia("(prefers-reduced-motion:reduce)").matches;
      /** "Today", "3 days ago", then the date. */
      const date = (d) => {
        const at = new Date(`${d}T12:00:00`), ago = Math.round((new Date().setHours(12, 0, 0, 0) - at) / 864e5);
        const text = ago >= 0 && ago < 7 ? new Intl.RelativeTimeFormat(this.lang(), { numeric: "auto" }).format(-ago, "day") : new Intl.DateTimeFormat(this.lang(), { day: "numeric", month: "short", year: "numeric" }).format(at);
        return text[0].toUpperCase() + text.slice(1);
      };
      /** A line of the changelog as [title, details]. The name of a page in front is dropped: the icon and the topic already say it. */
      const split = (line) => {
        const [, head, rest] = /^(.{3,90}?)\s?: (.+)$/.exec(line) ?? [];
        const up = (x) => x[0].toUpperCase() + x.slice(1);
        if (/^(Radar|Activity|Activité|Live|En direct|Overview|Aperçu)$/.test(head)) return split(up(rest));
        if (head) return [head, up(rest)];
        const dot = line.indexOf(". ");
        return dot > 0 ? [line.slice(0, dot), line.slice(dot + 2)] : [line, ""];
      };
      const all = releases.map((r) => ({ ...r, items: r.items.map((x) => { const [title, text] = split(x[lang]); return { title, text, topic: x[3] }; }) }));
      const chips = h("div", { class: "pc-filters pc-nw-top" }), feed = h("div", { class: "pc-nw-feed" }), index = h("div", { class: "pc-nw-index" });
      const line = (x) => {
        const [ic, tab, block] = NEWS_TOPICS[x.topic], el = h("div", { class: "pc-nw-item" }, h("span", { class: "pc-nw-ic", title: t(`cl.t.${x.topic}`) }, icon(ic, 16)),
          h("div", { class: "pc-nw-say" }, h("div", { class: "pc-nw-title", textContent: x.title }), x.text ? h("div", { class: "pc-nw-text", textContent: x.text }) : null));
        if (!tab) return el;
        el.title = t("cl.open", { page: t(`tab.${tab}`) });
        return opensRow(el, () => { if (tab === "live") ui.filter = x.topic === "squads" ? "squads" : "all"; this.goTab(tab, block); });
      };
      let marks = [], jump = null;
      const mark = (at) => marks.forEach(([, b], k) => { b.classList.toggle("on", k === at); b.tabIndex = k === at ? 0 : -1; if (k === at) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      /** The contents follow the page: the release under the filters is the current one, or the one just chosen when the page cannot scroll that far. */
      const follow = () => {
        if (!marks.length) return;
        const top = page.getBoundingClientRect().top + chips.offsetHeight + 24;
        let at = 0;
        marks.forEach(([el], k) => { if (el.getBoundingClientRect().top <= top) at = k; });
        mark(jump ?? at);
        const b = marks[jump ?? at][1], box = this.dock?.firstChild; // moved by hand: scrollIntoView would also move the page
        if (box?.contains(b)) { const r = b.getBoundingClientRect(), v = box.getBoundingClientRect(); if (r.top < v.top + 60 || r.bottom > v.bottom - 20) box.scrollTop += r.top - v.top - v.height / 2; }
      };
      const go = (k) => {
        jump = k;
        const el = marks[k][0];
        page.scrollTo({ top: page.scrollTop + el.getBoundingClientRect().top - page.getBoundingClientRect().top - chips.offsetHeight - 4, behavior: smooth ? "smooth" : "auto" });
        for (const [x] of marks) x.classList.remove("flash");
        void el.offsetWidth; // the same release chosen twice lights up twice
        el.classList.add("flash");
        follow();
      };
      const draw = () => {
        const q = norm(ui.newsQ.trim()), hits = all.map((r) => ({ ...r, items: r.items.filter((x) => !q || norm(`${x.title} ${x.text} v${r.v}`).includes(q)) }));
        const n = (topic) => hits.reduce((sum, r) => sum + r.items.filter((x) => topic === "all" || x.topic === topic).length, 0);
        const shown = hits.map((r) => ({ ...r, items: r.items.filter((x) => ui.newsT === "all" || x.topic === ui.newsT) })).filter((r) => r.items.length);
        chips.replaceChildren(...["all", ...Object.keys(NEWS_TOPICS)].map((k) => h("button", { class: `pc-fchip${ui.newsT === k ? " on" : ""}`, "aria-pressed": String(ui.newsT === k), onclick: () => { ui.newsT = k; keepFocus(chips, draw); page.scrollTop = 0; follow(); } }, t(`cl.t.${k}`), h("b", { textContent: String(n(k)) }))));
        marks = []; jump = null;
        let day = "";
        const contents = [];
        feed.replaceChildren(...(shown.length ? shown.map((r, k) => {
          const el = h("section", { class: "pc-nw-rel" },
            h("div", { class: "pc-nw-side" }, h("h2", { textContent: `v${r.v}` }), r.hi !== r.v ? h("span", { textContent: t("cl.upTo", { v: r.hi }) }) : null, h("span", { textContent: date(r.d) }),
              fresh(r) ? h("span", { class: "pc-badge soft", textContent: t("cl.new") }) : !newer(r.v, installed) && !newer(installed, r.hi) ? h("span", { class: "pc-badge", textContent: t("cl.installed") }) : null),
            h("div", { class: "pc-group" }, h("div", { class: "pc-group-b" }, r.items.map(line))));
          const b = h("button", { class: "pc-nw-go", title: r.items[0].title, onclick: () => go(k) }, h("b", { textContent: `v${r.v}` }), h("span", { textContent: r.items[0].title }), h("i", { class: fresh(r) ? "new" : "", textContent: r.items.length > 1 ? String(r.items.length) : "" }));
          if (date(r.d) !== day) { day = date(r.d); contents.push(h("div", { class: "pc-nw-day", textContent: day })); }
          contents.push(b);
          marks.push([el, b]);
          return el;
        }) : [h("div", { class: "pc-empty", textContent: q ? t("filter.none", { q: ui.newsQ.trim() }) : t("filter.none", { q: t(`cl.t.${ui.newsT}`) }) })]));
        index.replaceChildren(...contents);
        follow();
      };
      // one Tab stop for the contents, then the arrows
      index.onkeydown = (ev) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[ev.key], at = marks.findIndex(([, b]) => b === ev.target);
        if (!step || at < 0 || !marks[at + step]) return;
        ev.preventDefault(); go(at + step); marks[at + step][1].focus({ preventScroll: true });
      };
      const find = filterBox("newsQ", () => { draw(); page.scrollTop = 0; }, "cl.find");
      const unread = ui.newsFrom ? releases.filter(fresh).reduce((n, r) => n + r.items.length, 0) : 0;
      /** First thing on the page: is there an update, what it brings, one button. */
      const card = h("div", { class: "pc-group pc-nw-upd", role: "status" });
      const drawCard = (busy = "", error = "") => {
        const remote = this.updateAvailable(), auto = cfg.updateCheck && cfg.autoUpdate, brings = remote ? (this.remoteNews ?? []).map((x) => split(x[lang])[0]) : [], CAP = 4;
        const work = async (kind) => {
          drawCard(kind);
          try { await (kind === "install" ? this.installPluginUpdate() : this.checkPluginUpdate()); if (card.isConnected) drawCard(kind === "install" ? "install" : ""); } // installed: BetterDiscord loads the new version in a moment
          catch (err) { if (card.isConnected) { drawCard("", t(kind === "install" ? "upd.fail" : "upd.checkFail", { error: err.message })); card.querySelector(".pc-btn")?.focus(); } }
        };
        const run = btn(busy ? t("upd.busy") : error ? t("upd.retry") : t(remote ? "upd.install" : "upd.checkNow"), remote ? "" : "ghost sm", () => work(remote ? "install" : "check"));
        run.disabled = !!busy;
        card.classList.toggle("has", !!remote);
        card.replaceChildren(...[
          h("div", { class: "pc-nw-updh" }, h("span", { class: "pc-nw-ic" }, icon(remote ? "download" : this.checkedAt ? "check" : "info", 16)),
            h("div", { class: "pc-nw-say" }, h("div", { class: "pc-nw-title", textContent: remote ? t("upd.card", { remote }) : this.checkedAt ? t("upd.ok") : t("upd.mine", { version: installed }) }),
              h("div", { class: "pc-nw-text", textContent: remote ? t("upd.cardDesc", { local: installed }) : this.checkedAt ? t("upd.checked", { version: installed, time: this.clock(this.checkedAt) }) : t("upd.never") })), run),
          error ? h("div", { class: "pc-nw-err", role: "alert", textContent: error }) : null,
          brings.length ? h("div", { class: "pc-nw-new" }, h("b", { textContent: t("upd.brings") }), h("ul", {}, brings.slice(0, CAP).map((x) => h("li", { textContent: x })), brings.length > CAP ? h("li", { textContent: t("upd.more", { n: brings.length - CAP }) }) : null)) : null,
          h("div", { class: "pc-nw-auto" }, h("span", { textContent: auto ? (remote ? t("upd.autoWait") : t("upd.autoOn")) : t("upd.autoOff") }), btn(t("habits.openSet"), "ghost sm", () => this.goTab("settings", "about", t(cfg.updateCheck ? "upd.now" : "upd.auto"))))].filter(Boolean));
      };
      drawCard();
      const lead = h("div", { class: "pc-desc", textContent: unread ? t("cl.unread", { n: unread }) : t("cl.lead") });
      if (!dockless()) this.dock.firstChild.replaceChildren(find, sect(t("cl.versions"), releases.length, index));
      const free = () => { jump = null; }, gone = () => { if (feed.isConnected) follow(); else { page.removeEventListener("scroll", gone); page.removeEventListener("wheel", free); page.removeEventListener("pointerdown", free); } };
      page.addEventListener("scroll", gone); page.addEventListener("wheel", free, { passive: true }); page.addEventListener("pointerdown", free);
      draw();
      setTimeout(follow, 0); // once on the page
      return h("div", { class: "pc-nw" }, card, lead, dockless() ? find : null, chips, feed);
    };

    // keep live bits (presence rings, "in voice" badges, forecast) fresh while the panel is on screen
    let liveTimer = null;
    const refresh = () => {
      if (root.isConnected) root.dataset.seen = "1";
      else if (root.dataset.seen) { this.liveListeners?.delete(refresh); return; }
      clearTimeout(liveTimer);
      liveTimer = setTimeout(() => { if (!root.isConnected) return; liveFns.forEach((f) => f()); this.drawSheet(true); if (activityHost.isConnected) keepFocus(activityHost, renderActivity); if (historyHost.isConnected) keepFocus(historyHost, renderHistory); }, 400);
    };
    this.liveListeners?.add(refresh);

    this.onFollowChange = () => { if (liveHost.isConnected) keepFocus(liveHost, renderLive); };
    // only the tab on screen is computed
    if (only === "live") { liveFns.push(() => keepFocus(liveHost, renderLive)); renderLive(); root.replaceChildren(liveHost); }
    else if (only === "activity") root.replaceChildren(activityView());
    else if (only === "news") root.replaceChildren(newsView());
    else root.replaceChildren(settingsView());
    return root;
  }
};
