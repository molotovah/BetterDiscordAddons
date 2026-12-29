<div align="center">

# 🔔 VoiceRadar: Discord voice channel notifier

**A BetterDiscord plugin that tells you the moment someone joins or leaves a voice channel, even when you are not in it.**

![Version](https://img.shields.io/badge/version-0.54.0-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/VoiceRadar/VoiceRadar.plugin.js)

[Overview](#-overview) · [Install](#-install) · [Highlights](#-highlights) · [📚 Guide](docs/README.md) · [FAQ](#-faq)

![Radar: who is in voice, who is expected and everyone you follow](screenshots/voiceradar-live.png)

</div>

---

## 📖 Overview

Follow a voice or stage channel, a friend, or a whole **squad**, and get an in-app toast, a Windows notification and/or a sound as soon
as they connect or disconnect, with **Join** one click away. Then let it learn: VoiceRadar knows when your friends usually show up, tells
you who is expected tonight and draws the rhythm of your week. Everything runs locally and nothing about you is sent anywhere: the only network request looks for a newer version, and you can switch it off. If you turn sync on, a copy goes in your own OneDrive folder.

- 📡 **A real radar**: who is in voice in the centre, who is expected further out, and Join on every active channel.
- 🎯 **Never miss the session**: toast with *Join* and *Join muted*, Windows notification, sound, a global Join shortcut.
- 👥 **Squads**: one alert when enough friends are together or when a single one is missing, their best times, shareable with a code.
- 🎮 **Games**: see what your friends play, in voice or not, and be told when they start a game you chose.
- 🧠 **Habits and forecasts**: *"Likely today around 21:00"*, *"later than usual"*, best times to find people.
- 📊 **Insights**: a map of the week that shows who comes when, trends by day, week or month with green and red changes, history grouped by day.
- ⚡ **One click everywhere**: Join and Message buttons wherever a person or a join appears.
- 🔄 **Same on all your PCs**: what you follow, your settings and your activity, through your OneDrive folder.
- 🌙 **Calm when you need it**: one-click pause with a recap of what you missed, quiet hours, focus mode while gaming or in voice, priority people, anti-spam.

> Formerly *PresenceChecker*. Your settings are migrated automatically; delete the old `PresenceChecker.plugin.js` from your plugins folder.

## 📦 Install

1. Install [BetterDiscord](https://betterdiscord.app).
2. [Download `VoiceRadar.plugin.js`](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/VoiceRadar/VoiceRadar.plugin.js) into your plugins folder (*Settings → Plugins → Open Plugins Folder*).
3. Enable **VoiceRadar**, then right-click a voice channel → **VoiceRadar** → **Notify on joins**.
4. Click the **radar icon** in the title bar: a [guided tour](docs/getting-started.md#the-guided-tour) shows the essentials in one minute.

Updates are one click away: a red dot on the radar icon shows when a newer version is published, and **What's new** says what it brings and installs it. It can also [install by itself](docs/settings-and-data.md#updates) if you turn that on.

## ✨ Highlights

Each line links to the part of the [guide](docs/README.md) that explains it.

| | |
| --- | --- |
| **Radar**: one page with who is in voice, who is expected and everyone you follow, active channels with Join and View, missed alerts, the next 12 hours, and an alert when a full channel has room | [Radar](docs/live.md) |
| **One side panel** beside the list for each person, channel and squad: every alert option, figures, habits and private note | [Radar](docs/live.md#the-side-panel) |
| **Follow** channels, people and **squads** (shareable with a code), with search by name or ID everywhere | [Following](docs/following.md) · [Squads](docs/squads.md) |
| **Alerts** that say who is already there, with **Join** and **Join muted** buttons, an eye to look at the channel first, **Message** on alerts about one person, Windows notifications, sounds, a Join shortcut | [Notifications](docs/notifications.md) |
| **Filters and quiet**: per-channel user filters, a pause button, quiet hours, a recap of missed alerts, focus mode, priority people, anti-spam | [Quiet hours and focus](docs/quiet-and-focus.md) |
| **Insights**: one Activity page over 7 days, 30 days or everything, with what changed since the period before, a clickable map of the week that shows who comes when, learned habits with forecasts that explain themselves ("later than usual", "more or less active"), history grouped by day with filters, absence alerts, activity summary | [Activity](docs/activity.md) |
| **Quick actions**: point at the radar icon to join without opening the window; **View** a channel without joining it; Join, Join muted and Message in one click from alerts, the Radar page, a person's panel and the history, and **search everything with Ctrl+K** | [Navigation](docs/navigation.md) |
| **What's new**: an update card that says what the next version brings and installs it, then every new feature by version, with contents, topics and search | [What's new](docs/settings-and-data.md#whats-new) · [Updates](docs/settings-and-data.md#updates) |
| **One missing**: an alert when a squad is one person short, with who is online to message, and the **best times** of each squad | [Squads](docs/squads.md#one-missing) |
| **Game alerts** for a person or a squad, any game or only those you choose, off by default | [Game alerts](docs/following.md#game-alerts) |
| **Live alerts** when someone shares their screen in voice, and who is **really available**: live, muted, deafened, AFK or on their own | [Live alerts](docs/following.md#live-alerts) · [Radar](docs/live.md#in-voice-now) |
| **Sync between PCs**: what you follow, settings and activity stay the same through OneDrive or any shared folder, each part optional, and nothing is counted twice | [Sync](docs/settings-and-data.md#sync) |
| **Yours**: every setting on one page, accent colour, density, backup, CSV export, English and French | [Settings and data](docs/settings-and-data.md) |

<div align="center">

| **What's new and updates** | **A person's panel** |
| :---: | :---: |
| ![The update card and the new features by version](screenshots/voiceradar-news.png) | ![State, figures, habits and company of one person](screenshots/voiceradar-card.png) |
| **Search everything** | **Activity** |
| ![Search over people, channels, squads, settings and actions](screenshots/voiceradar-palette.png) | ![Statistics](screenshots/voiceradar-activity.png) |
| **Squads**, shareable with a code | **Alerts** |
| ![A squad's options](screenshots/voiceradar-squad.png) | ![Toasts with Join and Join muted](screenshots/voiceradar-toast.png) |
| **The last 30 days** | **Habits, in the panel** |
| ![Time in voice per day and who is more or less active](screenshots/voiceradar-trends.png) | ![When a person usually connects and what is expected](screenshots/voiceradar-habits.png) |
| **When they come, and records** | **History, always in view** |
| ![Weekday by hour map with totals](screenshots/voiceradar-rhythm.png) | ![History grouped by day with Join and Message](screenshots/voiceradar-history.png) |

<sub>Pictures are rendered by GitHub Actions from the plugin itself, with invented people and channels.</sub>

</div>

## ❓ FAQ

**I get nothing right after enabling the plugin.** Events in the first 5 seconds are ignored on purpose, to avoid false alerts while Discord loads voice states.

**The Discord sound is silent.** Set *Sound source* to **Built-in beep** in *Settings → Sounds*.

**The figures show no comparison.** The daily record starts when you update to 0.30.0 and fills in as people join voice. A period is compared with the one before once both are on record: after 14 days for *7 days*, 60 for *30 days*.

**How do I share a squad?** Open the squad and press *Copy share code*, send the code to a friend, and they press *Import* on the Radar page. The code holds only user IDs.

**I use Discord on two PCs.** Turn on *Settings → Data → Sync between my PCs* on both. It goes through your OneDrive folder, or another one you choose. [How it works](docs/settings-and-data.md#sync).

**How do I update?** Open **What's new** and press *Update now*. To have it done for you, turn on *Settings → About → Install updates automatically*: it waits until the VoiceRadar window is closed. Your settings are kept.

**Does it send messages for me?** Never. The Message button only opens the private conversation.

**Does it join channels by itself?** Never. A toast only connects you when you press **Join**; **View** and a click on a Windows notification only show the channel.

---

<div align="center">

[← Back to all addons](../../README.md) · 💖 Support: [Patreon](https://www.patreon.com/molotovah) · [PayPal](https://paypal.me/molotovah) · © molotovah, [GPL-3.0](../../LICENSE)

</div>
