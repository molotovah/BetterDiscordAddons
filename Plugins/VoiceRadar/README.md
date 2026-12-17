<div align="center">

# 🔔 VoiceRadar — Discord voice channel join notifier

**A BetterDiscord plugin that notifies you the moment someone joins or leaves a voice channel — even when you're not in it.**

![Version](https://img.shields.io/badge/version-0.17.1-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/VoiceRadar/VoiceRadar.plugin.js)

[Overview](#-overview) · [Screenshots](#-screenshots) · [Install](#-install) · [Features](#-features) · [📚 Guide](docs/README.md) · [Usage](#-usage) · [FAQ](#-faq)

</div>

---

## 📖 Overview

> Formerly *PresenceChecker*. Your settings are migrated automatically; delete the old `PresenceChecker.plugin.js` from your plugins folder.

**VoiceRadar** is a free **BetterDiscord plugin** for **voice channel notifications**: follow a Discord voice or stage channel, or a
specific friend, and get an in-app toast, a Windows notification and/or a sound as soon as they connect or disconnect — without being in the
channel yourself. Handy to know when your friends are online in voice, to catch a gaming session starting, or to monitor a community channel.

## 🖼️ Screenshots

<div align="center">

![Following: live strip, squads, people and channels with a search box](screenshots/voiceradar-following.png)

| Search by name or ID | Activity |
| :---: | :---: |
| ![Following list filtered by "raid"](screenshots/voiceradar-search.png) | ![Statistics](screenshots/voiceradar-activity.png) |
| **Habits** | **History** |
| ![Habits heatmap](screenshots/voiceradar-habits.png) | ![History](screenshots/voiceradar-history.png) |
| **Squads** | **Alerts** |
| ![A squad's options](screenshots/voiceradar-squad.png) | ![Toasts with Join and Join muted](screenshots/voiceradar-toast.png) |

<sub>These pictures are rendered automatically by GitHub Actions from the plugin itself, with invented people and channels.</sub>

</div>

> 📚 **New here?** The [**VoiceRadar guide**](docs/README.md) walks through every feature with pictures.

## 📦 Install

1. Install [BetterDiscord](https://betterdiscord.app).
2. [Download `VoiceRadar.plugin.js`](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/VoiceRadar/VoiceRadar.plugin.js) and drop it in your BetterDiscord plugins folder (**Settings → Plugins → Open Plugins Folder**).
3. Enable **VoiceRadar** in **Settings → Plugins**.

Updates are one click away: a red dot appears on the bell when a newer version is published (see [Updates](#updates)).

## ✨ Features

### Follow

- **Voice channels** — right-click any voice or stage channel → **VoiceRadar** → notify on joins and/or leaves.
- **People** — right-click a user → follow their connections/disconnections across *every* voice channel.
- **Squads** — group friends and get a single alert when enough of them are in the same voice channel ("Les potes: A, B in Wardogs (2/4)").
  - Live status, Join / Join muted buttons, a colour and a sound per squad.
  - Add people from the context menu, by name search, or from your followed list.
  - Members spread over several channels are shown on the squad row ("2 in Wardogs · 1 in General").
  - Count members **in the same channel** (default) or **on the same server**: the alert then names every channel and Join goes to the fullest one.
- **Search by name or ID, everywhere** — every add box (follow, squads, user filters, "only in this channel") accepts a username/display name or a voice channel name (live suggestions, friends first), a partial ID, or a full ID. The Following, Habits and History lists each have a search box that matches names and IDs too.
- **Notify me once** — right-click any user → **VoiceRadar** → one alert on their next connection in the next 12 hours, whatever your rules.

### Notifications

- **Two styles, or both** — an in-app toast with a **Join** button, and/or a native Windows notification.
- **Join muted** — a second button on the toast joins the channel with your microphone already muted.
- **Join shortcut** — a keyboard shortcut (default `Ctrl+Shift+J`, changeable) joins the latest alert from anywhere in Discord.
- **Sounds** — a Discord sound or a built-in beep, with separate join/leave sounds, a volume slider and a custom sound for any followed channel, person or squad.

### Filters & quiet

- **Per-channel user filter** — notify for *everyone*, *only some users* or *everyone except some users*.
- **Smart alerts** — per channel, notify only when at least N people are connected; per person, notify only in one chosen voice channel.
- **Anti-spam** — per-person repeat delay and grouping ("A, B and 2 others joined …").
- **Smart muting** — ignores the channel you are already in and "Do Not Disturb".
- **Quiet hours** — events are still recorded, but nothing pops up; separate weekday and weekend ranges, with a "silent toast" option.
- **Focus mode** — no pop-ups while you are playing a game and/or connected to a voice channel.
- **Priority people** — mark a followed person as *Priority* (with an optional colour): their alerts get through quiet hours, focus mode and Do Not Disturb.

### Insights

- **Habits & forecast** — learns locally when your followed people and squad members usually join voice (weekday × hour heatmap), lists who is *likely soon*, and flags a join at an *unusual* time with a badge. Nothing leaves your PC, and it only learns while Discord is open.
- **Statistics** (*Activity* tab) — most active people and busiest channels (by joins or by time), joins by hour and by day of the week, a weekday × hour heatmap, and **voice sessions** (total time in voice, average session, time spent with you).
- **Recent activity** (*Activity* tab) — a persistent history of the latest matching events with session durations, each with a Join button.
- **Absence alert** — a warning when someone you follow regularly has not been in voice for N days (once per absence).
- **Activity summary** — an optional daily or weekly notification: joins, time in voice, most active person, busiest slot.

### Interface

- **One window, three views**
  - *Following* — one search box for people and channels, filters, a live "in voice now" strip with Join buttons, and one compact list of people, channels and squads (click a row to open its options). Press `/` to jump to the add box.
  - *Activity* — overview, habits, history.
  - *Settings* — five categories, sub-options shown only when their switch is on.
- **Quick access button** — a bell in the title bar (next to the EclipseSwitch button) opens the window in one click; it can be turned off. Settings → Plugins only offers buttons that open the same window.
- **English & French** — follows Discord's language or pick one manually.

### Data & updates

- **CSV export** — copy the stats or the history to the clipboard as CSV.
- **Backup** — export your followed channels and people to the clipboard and import them on another PC.
- <a id="updates"></a>**In-app update** — a red dot on the bell (and an "Update to vX" button in the window) shows when a newer version is published; one click installs it (General settings also have a button). The published version number is read at startup and every 6 hours (switch it off in General); the plugin file itself is only downloaded when you click Update.

## 🚀 Usage

1. Enable the plugin in **Settings → Plugins**.
2. Right-click a voice channel → **VoiceRadar** → tick **Notify on joins**.
3. Open the **Settings** tab of the window to pick notification style, sounds and anti-spam options, and hit **Send** to preview. Sound tests (also on each channel, person and squad sound) have a **Stop** button for long sounds.

> The toast only connects you when you press **Join**. Clicking a Windows notification opens the channel
> without joining it (web notifications can't carry buttons).

## ❓ FAQ

**The Discord sound is silent.** Switch *Sound source* to **Built-in beep** in the settings.

**I get nothing right after enabling the plugin.** Events during the first 5 seconds are ignored on purpose, to
avoid a burst of false alerts while Discord loads voice states.

**Does it work for servers I have muted?** It only needs Discord to receive the voice events of that server.

---

<div align="center">

[← Back to all addons](../../README.md) · [💖 Support](https://paypal.me/molotovah) · © molotovah, all rights reserved

</div>
