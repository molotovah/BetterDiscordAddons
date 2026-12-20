<div align="center">

# 🔔 VoiceRadar: Discord voice channel notifier

**A BetterDiscord plugin that tells you the moment someone joins or leaves a voice channel, even when you are not in it.**

![Version](https://img.shields.io/badge/version-0.31.0-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/VoiceRadar/VoiceRadar.plugin.js)

[Overview](#-overview) · [Install](#-install) · [Highlights](#-highlights) · [📚 Guide](docs/README.md) · [FAQ](#-faq)

![Following: live strip, squads, people and channels](screenshots/voiceradar-following.png)

</div>

---

## 📖 Overview

Follow a voice or stage channel, a friend, or a whole **squad**, and get an in-app toast, a Windows notification and/or a sound as soon
as they connect or disconnect. Handy to know when friends are online in voice, to catch a gaming session starting, or to keep an eye on a
community channel. Everything runs locally; nothing is sent anywhere.

> Formerly *PresenceChecker*. Your settings are migrated automatically; delete the old `PresenceChecker.plugin.js` from your plugins folder.

## 📦 Install

1. Install [BetterDiscord](https://betterdiscord.app).
2. [Download `VoiceRadar.plugin.js`](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/VoiceRadar/VoiceRadar.plugin.js) into your plugins folder (*Settings → Plugins → Open Plugins Folder*).
3. Enable **VoiceRadar**, then right-click a voice channel → **VoiceRadar** → **Notify on joins**.

Updates are one click away: a red dot on the radar icon shows when a newer version is published.

## ✨ Highlights

Each line links to the part of the [guide](docs/README.md) that explains it.

| | |
| --- | --- |
| **Follow** channels, people and **squads** (shareable with a code), with search by name or ID everywhere | [Following](docs/following.md) · [Squads](docs/squads.md) |
| **Alerts** with **Join** and **Join muted** buttons, a **Message** button on alerts about one person, Windows notifications, sounds, a Join shortcut | [Notifications](docs/notifications.md) |
| **Filters and quiet**: per-channel user filters, quiet hours, focus mode, priority people, anti-spam | [Quiet hours and focus](docs/quiet-and-focus.md) |
| **Insights**: statistics with a weekly rhythm map, a year of **trends** by day, week or month, learned habits with forecasts that explain themselves ("later than usual", "more or less active"), history, absence alerts, activity summary | [Activity](docs/activity.md) |
| **Data**: backup, CSV export, in-app update, English and French | [Settings and data](docs/settings-and-data.md) |

<div align="center">

| Search by name or ID | Activity |
| :---: | :---: |
| ![Following list filtered by "raid"](screenshots/voiceradar-search.png) | ![Statistics](screenshots/voiceradar-activity.png) |
| **Squads**, shareable with a code | **Alerts** |
| ![A squad's options](screenshots/voiceradar-squad.png) | ![Toasts with Join and Join muted](screenshots/voiceradar-toast.png) |
| **Trends** | **Habits** |
| ![Joins per week and who is more or less active](screenshots/voiceradar-trends.png) | ![Who is in voice, who is expected, and why](screenshots/voiceradar-habits.png) |

<sub>Pictures are rendered by GitHub Actions from the plugin itself, with invented people and channels.</sub>

</div>

## ❓ FAQ

**I get nothing right after enabling the plugin.** Events in the first 5 seconds are ignored on purpose, to avoid false alerts while Discord loads voice states.

**The Discord sound is silent.** Set *Sound source* to **Built-in beep** in *Settings → Sounds*.

**The Trends tab is empty.** The long-term record starts when you update to 0.30.0 and fills in as people join voice. Give it a few days; it keeps up to a year.

**How do I share a squad?** Open the squad and press *Copy share code*, send the code to a friend, and they press *Import squad* in Following. The code holds only user IDs.

**Does it send messages for me?** Never. The Message button only opens the private conversation.

**Does it join channels by itself?** Never. A toast only connects you when you press **Join**; clicking a Windows notification only opens the channel.

---

<div align="center">

[← Back to all addons](../../README.md) · 💖 Support: [Patreon](https://www.patreon.com/molotovah) · [PayPal](https://paypal.me/molotovah) · © molotovah, all rights reserved

</div>
