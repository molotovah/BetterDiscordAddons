<div align="center">

# 🌗 EclipseSwitch — Discord day/night theme switch

**A BetterDiscord plugin that switches Discord between light and dark with one click, or automatically by schedule or by your OS setting.**

![Version](https://img.shields.io/badge/version-1.4.1-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js)

</div>

---

**EclipseSwitch** is the companion of the [Eclipse](../../Themes/Eclipse/README.md) OLED theme, and works on its own too.
It changes Discord's own **Appearance** setting for you, so any theme with a light and a dark variant follows along: automatic dark mode at night,
light theme by day, or a quick manual toggle.

## 🖼️ Screenshots

<div align="center">

![The title bar menu: one icon per mode, a tooltip explains each](screenshots/eclipseswitch-menu.png)

| Options | Eclipse look |
| :---: | :---: |
| ![EclipseSwitch options](screenshots/eclipseswitch-settings.png) | ![Accent, density and burn-in options](screenshots/eclipseswitch-look.png) |

</div>

## 📦 Install

1. Download [`EclipseSwitch.plugin.js`](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js) into your BetterDiscord plugins folder and enable it.
2. Optional: open the plugin settings and press **Install** in the *Eclipse theme* card, then set the night theme to **Midnight** (pure black).
3. Click the sun/moon button in the title bar and pick a mode.

## ✨ Features

**Modes**

- **Schedule**: set when the day and the night start (a night running past midnight works).
- **Sun**: day and night follow the real sunrise and sunset of a city you pick, with optional offsets. About 35 big cities answer instantly; any other comes from the free open-meteo.com geocoder. Times are computed on your PC, and only the text typed in the city box is sent.
- **System**: follows your operating system's light/dark setting and reacts the moment it changes.
- **Day / Night**: force one. The night theme can be Dark, Darker or **Midnight**.

**Controls**

- **Title bar menu**: one click opens a compact menu with an icon per mode and a tooltip for each. A right-click on the button opens the plugin options.
- **Shortcut**: `Ctrl+Alt+D` (changeable) toggles day/night while Discord is focused.
- **Smooth fade** between themes instead of a flash.
- **Your manual choice sticks**: in Schedule mode the plugin only acts when the time of day changes.
- **Smart rules**: force night while you are in a voice channel or while a game is running.

**Eclipse theme**

- **Install and update** the theme from this repository in one click. Nothing is downloaded until you click.
- **Look options**: accent presets or any custom colour, compact/normal/airy density, immersive mode (hide the server rail and/or member list).
- **OLED burn-in guard** (on by default, can be turned off): the side panels drift by 0–2 px every 4 minutes and dim after a few idle minutes. Input listeners disarm themselves after each event and one 30-second timer does the rest, so the cost is near zero. Pair it with a short *screen off* delay in your OS power settings.

English and French, following Discord's language or your choice.

## ❓ FAQ

**It says it could not change the theme.** Discord changed an internal part the plugin relies on. Use *Settings → Appearance* meanwhile and open an issue.

**Does it need Eclipse?** No. It works with any theme; the theme download is optional.

**What does Install do?** It fetches `Eclipse.theme.css` from this repository's `main` branch, checks it really is Eclipse, and saves it in your themes folder. Besides the city search, it is the only network request the plugin makes, and only when you press the button.

**Does the shortcut work when Discord is in the background?** No, it is a window-level shortcut.

**Where is the button?** In the title bar, left of the inbox icon, next to other molotovah plugins' buttons such as VoiceRadar's. Turn it off in the settings to use the schedule only.

---

<div align="center">

[← Back to all addons](../../README.md) · 💖 Support: [Patreon](https://www.patreon.com/molotovah) · [PayPal](https://paypal.me/molotovah) · © molotovah, all rights reserved

</div>
