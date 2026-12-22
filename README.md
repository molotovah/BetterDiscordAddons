<div align="center">

# 🌑 BetterDiscord Addons

**Free [BetterDiscord](https://betterdiscord.app) addons that make Discord yours: never miss a voice call again, a true-black OLED theme that takes the colour of each server, and dark mode that follows the sun.**

[![License: All rights reserved](https://img.shields.io/badge/license-all%20rights%20reserved-5865F2?style=for-the-badge)](LICENSE)
[![BetterDiscord](https://img.shields.io/badge/BetterDiscord-addons-3E82E5?style=for-the-badge)](https://betterdiscord.app)
[![PayPal](https://img.shields.io/badge/Donate-PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/molotovah)
[![Patreon](https://img.shields.io/badge/Support-Patreon-FF424D?style=for-the-badge&logo=patreon&logoColor=white)](https://www.patreon.com/molotovah)

[Addons](#-addons) · [Install](#-install) · [Feedback & support](#-feedback--support)

<img src="Themes/Eclipse/screenshots/eclipse-night-chat.png" alt="Eclipse, the true-black OLED Discord theme" width="820">

</div>

---

## 🔥 Why you will want them

<table>
<tr>
<td width="33%" valign="top">

### 🔔 VoiceRadar
**Never miss the evening call.** A toast the second your friends join voice, with **Join** in one click, even when you are elsewhere on Discord.
- Squads: one alert when enough friends are together
- Learns habits: *"Dheos is usually here around 21:00"*
- Weekly rhythm map, trends, history by day
- Quiet hours, focus mode, priority people

[See VoiceRadar →](Plugins/VoiceRadar)
</td>
<td width="33%" valign="top">

### 🌑 Eclipse
**True black, floating panels.** An OLED theme that looks expensive and saves your screen.
- Pure black Midnight, softer Darker and Dark
- Warm light mode for the day
- Rounded floating panels, aligned to the pixel
- Burn-in guard with EclipseSwitch

[See Eclipse →](Themes/Eclipse)
</td>
<td width="33%" valign="top">

### 🌗 EclipseSwitch
**Dark mode on autopilot.** Day and night follow your schedule, the real sunset of your city or your OS.
- **New:** the accent takes the colour of the open server's icon
- *"Night · day at 07:00"*: always know what comes next
- Night while in voice or in game
- One-click theme install and update

[See EclipseSwitch →](Plugins/EclipseSwitch)
</td>
</tr>
</table>

<div align="center">

| VoiceRadar: weekly rhythm | VoiceRadar: who is in voice, who is expected |
| :---: | :---: |
| <img src="Plugins/VoiceRadar/screenshots/voiceradar-rhythm.png" width="400" alt="Weekly rhythm map"> | <img src="Plugins/VoiceRadar/screenshots/voiceradar-habits.png" width="400" alt="Habits and forecasts"> |

</div>

## 🧩 Addons

<!-- ADDONS:START -->
| Name | Type | Description | Version | Download |
| --- | --- | --- | :---: | :---: |
| [**Eclipse**](Themes/Eclipse) | Theme | OLED / AMOLED true-black Discord theme with floating rounded panels, a warm light mode, automatic day/night switching and an OLED burn-in guard (with EclipseSwitch). Pick Dark or Light in Discord's Appearance settings for a manual switch, or "Sync with computer" for automatic. | `1.3.2` | [⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Themes/Eclipse/Eclipse.theme.css) |
| [**EclipseSwitch**](Plugins/EclipseSwitch) | Plugin | Day/night switch for Discord (schedule, real sunrise and sunset, hotkey, smart rules) plus a server-colour accent, density, immersive mode and an OLED burn-in guard for the Eclipse theme. | `1.7.1` | [⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js) |
| [**VoiceRadar**](Plugins/VoiceRadar) | Plugin | Know the moment friends join voice, even when you are not in it: alerts with one-click Join, squads, learned habits and forecasts, statistics and trends. | `0.33.0` | [⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/VoiceRadar/VoiceRadar.plugin.js) |
<!-- ADDONS:END -->

Each addon page has screenshots and details. **VoiceRadar** also has a [step-by-step guide](Plugins/VoiceRadar/docs/README.md).
Eclipse and EclipseSwitch work together: the plugin adds the day/night button and can install the theme for you.

> **🛡️ OLED burn-in guard.** On an OLED or AMOLED screen, Discord's fixed sidebars are what burns in. EclipseSwitch drifts them by 0 to 2 px every 4 minutes and dims them after a few idle minutes, on by default. [Details](Plugins/EclipseSwitch/README.md#%EF%B8%8F-oled-burn-in-guard)

## 📦 Install

1. Install [BetterDiscord](https://betterdiscord.app).
2. Download the addon file with its **⬇ Download** link (right-click → *Save link as…*, keep the file name).
3. Put it in the BetterDiscord folder (*Settings → Plugins → Open Plugins Folder* opens it):

   | System | Plugins | Themes |
   | --- | --- | --- |
   | Windows | `%appdata%\BetterDiscord\plugins` | `%appdata%\BetterDiscord\themes` |
   | macOS | `~/Library/Application Support/BetterDiscord/plugins` | `~/Library/Application Support/BetterDiscord/themes` |
   | Linux | `~/.config/BetterDiscord/plugins` | `~/.config/BetterDiscord/themes` |

4. Enable it in Discord: *Settings → Plugins* or *Themes*.

**Updating:** the table above always lists the latest versions. Download the file again and replace the old one; VoiceRadar can also update itself in one click.

## 💬 Feedback & support

Bug reports and ideas: open an [issue](https://github.com/molotovah/BetterDiscordAddons/issues). Everything here is free; if an addon saves you time you can support me on [Patreon](https://www.patreon.com/molotovah) or [PayPal](https://paypal.me/molotovah).

## 🛠️ For contributors

- Plugins live in `Plugins/<Name>/<Name>.plugin.js`, themes in `Themes/<Name>/<Name>.theme.css`.
- Every addon starts with a meta header (`@name`, `@author`, `@version`, `@description`, `@source`). Bump `@version` on every release.
- The addon table above is generated: run `node scripts/update-readme.js`, or let the GitHub Action do it. `--check` validates the headers.
- The screenshots of VoiceRadar and EclipseSwitch are rendered by a workflow (`tools/screenshots`) with invented data; see its header for how.
- Code comments are in English; user-facing text exists in English and French.

---

<div align="center">

© 2026 molotovah · [All rights reserved](LICENSE): personal use only, no copying or redistribution

</div>
