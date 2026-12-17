<div align="center">

# 🌗 EclipseSwitch — Discord day/night theme switch

**A BetterDiscord plugin that switches Discord between light and dark with one click, or automatically by schedule or by your OS setting.**

![Version](https://img.shields.io/badge/version-1.0.2-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js)

</div>

---

**EclipseSwitch** is the companion of the [Eclipse](../../Themes/Eclipse/README.md) OLED theme, and a free **BetterDiscord plugin** on its own.
A theme cannot hold a switch or read the clock, so this plugin does it: it changes Discord's own **Appearance** setting for you, which
makes any theme with a light and a dark variant follow along. Handy for an **automatic dark mode at night**, a **light theme during the day**,
or just a quick **manual theme toggle** without opening the settings.

## ✨ Features

- **Title bar button** — one click cycles **Schedule → Day → Night → System**; the icon shows the current mode.
- **Schedule mode** — pick when the day starts and when the night starts (a night running past midnight works).
- **System mode** — follows your operating system's light/dark setting, and reacts the moment it changes.
- **Fixed Day / Night** — for when you just want to force one.
- **Night theme choice** — Dark, Darker or **Midnight** (pure black, the one Eclipse is made for).
- **Respects your manual choice** — in Schedule mode it only acts when the time of day changes, so switching by hand in *Settings → Appearance* sticks until the next change.
- **English & French** — follows Discord's language or pick one manually.

## 🚀 Usage

1. Enable the plugin in **Settings → Plugins**.
2. Click the sun/moon button in the title bar, or open the plugin settings (⚙) to set the mode and the times.
3. For the full OLED look, install the [Eclipse](../../Themes/Eclipse/README.md) theme and set the night theme to **Midnight**.

## ❓ FAQ

**It says it could not change the theme.** Discord changed an internal part the plugin relies on. Use *Settings → Appearance* in the meantime and open an issue.

**Does it work without Eclipse?** Yes, with any theme: it only changes Discord's light/dark setting.

**Where does the button live?** In the title bar, left of the inbox icon. Turn it off in the settings if you prefer to use the schedule only. Other molotovah plugins, like PresenceChecker, put their buttons right next to it.

---

<div align="center">

[← Back to all addons](../../README.md) · © molotovah, all rights reserved

</div>
