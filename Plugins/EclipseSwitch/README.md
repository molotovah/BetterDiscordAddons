<div align="center">

# 🌗 EclipseSwitch — Discord day/night theme switch

**A BetterDiscord plugin that switches Discord between light and dark with one click, or automatically by schedule or by your OS setting.**

![Version](https://img.shields.io/badge/version-1.2.0-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js)

</div>

---

**EclipseSwitch** is the companion of the [Eclipse](../../Themes/Eclipse/README.md) OLED theme, and a free **BetterDiscord plugin** on its own.
A theme cannot hold a switch or read the clock, so this plugin does it: it changes Discord's own **Appearance** setting for you, which
makes any theme with a light and a dark variant follow along. Handy for an **automatic dark mode at night**, a **light theme during the day**,
or just a quick **manual theme toggle** without opening the settings.

## ✨ Features

- **One-click theme install** — a button in the plugin settings downloads the [Eclipse](../../Themes/Eclipse/README.md) theme from this repository straight into your BetterDiscord themes folder and enables it (and updates it later). Nothing is downloaded until you click.
- **Title bar button** — one click cycles **Schedule → Day → Night → System**; the icon shows the current mode and a **right-click** opens the plugin options right there, without going through Settings → Plugins.
- **Schedule mode** — pick when the day starts and when the night starts (a night running past midnight works).
- **System mode** — follows your operating system's light/dark setting, and reacts the moment it changes.
- **Fixed Day / Night** — for when you just want to force one.
- **Night theme choice** — Dark, Darker or **Midnight** (pure black, the one Eclipse is made for).
- **Respects your manual choice** — in Schedule mode it only acts when the time of day changes, so switching by hand in *Settings → Appearance* sticks until the next change.
- **English & French** — follows Discord's language or pick one manually.

## 🚀 Usage

1. Enable the plugin in **Settings → Plugins**.
2. Open the plugin settings (⚙) and press **Install** in the *Eclipse theme* card to get the OLED theme, then set the night theme to **Midnight**.
3. Click the sun/moon button in the title bar, or set the mode and the times in the settings.

## ❓ FAQ

**It says it could not change the theme.** Discord changed an internal part the plugin relies on. Use *Settings → Appearance* in the meantime and open an issue.

**Does it work without Eclipse?** Yes, with any theme: it only changes Discord's light/dark setting. The theme download is optional.

**What does the Install button do exactly?** It fetches `Eclipse.theme.css` from this repository's `main` branch, checks that it really is the Eclipse theme, and saves it as `Eclipse.theme.css` in your themes folder. That is the only network request the plugin makes, and only when you press the button.

**Where does the button live?** In the title bar, left of the inbox icon. Turn it off in the settings if you prefer to use the schedule only. Other molotovah plugins, like PresenceChecker, put their buttons right next to it.

---

<div align="center">

[← Back to all addons](../../README.md) · [💖 Support](https://paypal.me/molotovah) · © molotovah, all rights reserved

</div>
