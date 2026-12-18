<div align="center">

# 🌑 BetterDiscord Addons

**Free [BetterDiscord](https://betterdiscord.app) addons by molotovah: a true-black OLED theme with burn-in protection, a day/night switch and a voice channel notifier.**

[![License: All rights reserved](https://img.shields.io/badge/license-all%20rights%20reserved-5865F2?style=for-the-badge)](LICENSE)
[![BetterDiscord](https://img.shields.io/badge/BetterDiscord-addons-3E82E5?style=for-the-badge)](https://betterdiscord.app)
[![PayPal](https://img.shields.io/badge/Donate-PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/molotovah)
[![Patreon](https://img.shields.io/badge/Support-Patreon-FF424D?style=for-the-badge&logo=patreon&logoColor=white)](https://www.patreon.com/molotovah)

[Addons](#-addons) · [Install](#-install) · [Feedback & support](#-feedback--support)

<img src="Themes/Eclipse/screenshots/eclipse-night-chat.png" alt="Eclipse, the true-black OLED Discord theme" width="820">

</div>

---

## 🧩 Addons

<!-- ADDONS:START -->
| Name | Type | Description | Version | Download |
| --- | --- | --- | :---: | :---: |
| [**Eclipse**](Themes/Eclipse) | Theme | OLED / AMOLED true-black Discord theme with floating rounded panels, a warm light mode, automatic day/night switching and an OLED burn-in guard (with EclipseSwitch). Pick Dark or Light in Discord's Appearance settings for a manual switch, or "Sync with computer" for automatic. | `1.2.5` | [⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Themes/Eclipse/Eclipse.theme.css) |
| [**EclipseSwitch**](Plugins/EclipseSwitch) | Plugin | Day/night switch for Discord (button, schedule, sunrise/sunset, hotkey, smart rules) plus accent, density, immersive and burn-in options for the Eclipse theme. | `1.4.2` | [⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js) |
| [**VoiceRadar**](Plugins/VoiceRadar) | Plugin | Get notified when someone joins or leaves a followed voice channel (or when a followed person connects), even if you are not in it. | `0.20.1` | [⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/VoiceRadar/VoiceRadar.plugin.js) |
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
- The VoiceRadar screenshots are rendered by a workflow (`tools/screenshots`); see its header for how.
- Code comments are in English; user-facing text exists in English and French.

---

<div align="center">

© 2026 molotovah · [All rights reserved](LICENSE): personal use only, no copying or redistribution

</div>
