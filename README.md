<div align="center">

# 🔔 BetterDiscord Addons

**Free [BetterDiscord](https://betterdiscord.app) themes and plugins — an OLED / AMOLED Discord theme and a voice channel notifier.**

[![License: All rights reserved](https://img.shields.io/badge/license-all%20rights%20reserved-5865F2?style=for-the-badge)](LICENSE)
[![BetterDiscord](https://img.shields.io/badge/BetterDiscord-addons-3E82E5?style=for-the-badge)](https://betterdiscord.app)
[![PayPal](https://img.shields.io/badge/Donate-PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/molotovah)

[Plugins](#-plugins) · [Themes](#-themes) · [Installation](#-installation) · [Support](#-support-the-project) · [🇫🇷 Français](#-en-bref-français)

</div>

---

Looking for an **OLED / AMOLED Discord theme** or a **BetterDiscord plugin for voice channel join notifications**? This repository hosts
free, actively maintained **BetterDiscord addons** by molotovah:

- 🌑 **[Eclipse](Themes/Eclipse)** — true-black OLED/AMOLED Discord theme with a warm light mode and automatic day/night switching.
- 🔔 **[PresenceChecker](Plugins/PresenceChecker)** — get notified when someone joins or leaves a Discord voice channel, even when you are not in it.

## 🧩 Plugins

<!-- PLUGINS:START -->
| Name | Description | Version | Download |
| --- | --- | :---: | :---: |
| [**PresenceChecker**](Plugins/PresenceChecker) | Get notified when someone joins or leaves a followed voice channel (or when a followed person connects), even if you are not in it. | `0.5.0` | [⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/PresenceChecker/PresenceChecker.plugin.js) |
<!-- PLUGINS:END -->

## 🎨 Themes

<!-- THEMES:START -->
| Name | Description | Version | Download |
| --- | --- | :---: | :---: |
| [**Eclipse**](Themes/Eclipse) | OLED | `1.0.1` | [⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Themes/Eclipse/Eclipse.theme.css) |
<!-- THEMES:END -->

## 📦 Installation

1. Install [BetterDiscord](https://betterdiscord.app/download) if you have not already.
2. Download the `.plugin.js` (or `.theme.css`) file of the addon you want using the **⬇ Download** links above
   (right click → *Save link as…*, **keep the file name unchanged**).
3. Drop it in your BetterDiscord folder:

   | System | Plugins folder |
   | --- | --- |
   | Windows | `%appdata%\BetterDiscord\plugins` |
   | macOS | `~/Library/Application Support/BetterDiscord/plugins` |
   | Linux | `~/.config/BetterDiscord/plugins` |

   Themes go in the sibling `themes` folder.
4. In Discord, open **Settings → Plugins** (or **Themes**) and enable the addon.

> 💡 Plugins are also reachable from BetterDiscord's *Open Plugins Folder* button in **Settings → Plugins**.

## 🔄 Updates

Each addon carries an `@updateUrl` pointing to this repository, and the tables above are regenerated automatically
whenever an addon changes, so the versions listed here are always the latest ones. To update, simply download the
file again and replace the old one.

## 💖 Support the project

Everything here is free and made on my spare time. If an addon makes your life easier, you can help keep it alive:

[![PayPal](https://img.shields.io/badge/Donate-PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/molotovah)

Bug reports and ideas are just as welcome — open an [issue](../../issues).

## 🇫🇷 En bref (français)

Dépôt de **plugins et thèmes BetterDiscord** gratuits : un **thème Discord OLED / AMOLED noir pur** avec bascule automatique jour/nuit (*Eclipse*)
et un **plugin de notification de connexion en salon vocal** (*PresenceChecker*). Chaque addon est disponible en **français et en anglais**.
Télécharge le fichier voulu dans les tableaux ci-dessus, place-le dans le dossier `BetterDiscord/plugins`
(ou `themes`) puis active-le dans **Paramètres → Plugins**. Les tableaux se mettent à jour automatiquement.

## 🛠️ For contributors

- Plugins live in `Plugins/<Name>/<Name>.plugin.js`, themes in `Themes/<Name>/<Name>.theme.css`.
- Every addon starts with a meta header (`@name`, `@author`, `@version`, `@description`, `@source`, `@updateUrl`,
  `@donate`). Bump `@version` on every release.
- The addon tables of this README are generated: run `node scripts/update-readme.js` (or let the GitHub Action do it).
  `node scripts/update-readme.js --check` validates the headers and fails while a `CHANGE_ME` placeholder remains.
- Code comments are written in English; user-facing text must exist in English and French.

---

<div align="center">

© 2026 molotovah · [All rights reserved](LICENSE) — personal use only, no copying or redistribution

</div>
