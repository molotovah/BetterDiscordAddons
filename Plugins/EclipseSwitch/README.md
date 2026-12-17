<div align="center">

# 🌗 EclipseSwitch — Discord day/night theme switch

**A BetterDiscord plugin that switches Discord between light and dark with one click, or automatically by schedule or by your OS setting.**

![Version](https://img.shields.io/badge/version-1.4.0-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js)

</div>

---

**EclipseSwitch** is the companion of the [Eclipse](../../Themes/Eclipse/README.md) OLED theme, and a free **BetterDiscord plugin** on its own.
A theme cannot hold a switch or read the clock, so this plugin does it: it changes Discord's own **Appearance** setting for you, which
makes any theme with a light and a dark variant follow along. Handy for an **automatic dark mode at night**, a **light theme during the day**,
or just a quick **manual theme toggle** without opening the settings.

## 🖼️ Screenshots

<div align="center">

![The title bar menu: one icon per mode, a tooltip explains each](screenshots/eclipseswitch-menu.png)

| Options | Eclipse look |
| :---: | :---: |
| ![EclipseSwitch options](screenshots/eclipseswitch-settings.png) | ![Accent, density and burn-in options](screenshots/eclipseswitch-look.png) |

</div>

## ✨ Features

- **One-click theme install** — a button in the plugin settings downloads the [Eclipse](../../Themes/Eclipse/README.md) theme from this repository straight into your BetterDiscord themes folder and enables it (and updates it later). Nothing is downloaded until you click.
- **Title bar button** — one click opens a compact menu with one icon per mode (**Schedule, Sun, Day, Night, System**); hover an icon to see what it does. The button shows the current mode and a **right-click** (or the options icon in the menu) opens the plugin options right there, without going through Settings → Plugins.
- **Sunrise / sunset mode** — day and night follow the real sun. Type a city name and pick it from the live suggestions (about 35 big cities answer instantly, any other city comes from the free open-meteo.com geocoder), with optional offsets. The times are computed on your PC; only the text you type in the city box is sent.
- **Keyboard shortcut** — `Ctrl+Alt+D` (changeable) toggles day/night while Discord is focused.
- **Smooth fade** — colours cross-fade when the theme changes instead of flashing.
- **Smart rules** — force night while you are in a voice channel, or while a game is running.
- **Update check** — tells you when a newer Eclipse theme is available and updates it in one click.
- **Eclipse look options** — accent colour presets or any custom colour, compact/normal/airy density, immersive mode (hide the server rail and/or member list) and OLED burn-in protection (slow pixel drift plus dimming after a few idle minutes) (on by default: it costs nothing and protects OLED panels; turn it off if you prefer).
- **Schedule mode** — pick when the day starts and when the night starts (a night running past midnight works).
- **System mode** — follows your operating system's light/dark setting, and reacts the moment it changes.
- **Fixed Day / Night** — for when you just want to force one.
- **Night theme choice** — Dark, Darker or **Midnight** (pure black, the one Eclipse is made for).
- **Respects your manual choice** — in Schedule mode it only acts when the time of day changes, so switching by hand in *Settings → Appearance* sticks until the next change.
- **English & French** — follows Discord's language or pick one manually.

## 🚀 Usage

1. Enable the plugin in **Settings → Plugins**.
2. Open the plugin settings (⚙) and press **Install** in the *Eclipse theme* card to get the OLED theme, then set the night theme to **Midnight**.
3. Click the sun/moon button in the title bar and pick a mode, or set the mode and the times in the settings.

## 🖥 OLED care

The burn-in guard follows the usual OLED advice for static interfaces, at almost no cost:

- **Pixel shift** — the side panels move by 0–2 px, one step every 4 minutes (a single style update, no running animation).
- **Idle dimming** — after a few minutes without input, the server list, channel list, member list and title bar fade to 35 %.
- **Near-zero overhead** — input listeners exist only while the guard is on and disarm themselves after each event (re-armed a second later), so mouse moves cost nothing in between. One 30-second timer does the rest, and it skips work while the window is hidden.
- **Combine it with Windows** — set a short *screen off* delay in Windows power settings, auto-hide the taskbar and keep the panel brightness reasonable. Those are OS-level and no plugin can replace them.

## ❓ FAQ

**It says it could not change the theme.** Discord changed an internal part the plugin relies on. Use *Settings → Appearance* in the meantime and open an issue.

**Does it work without Eclipse?** Yes, with any theme: it only changes Discord's light/dark setting. The theme download is optional.

**What does the Install button do exactly?** It fetches `Eclipse.theme.css` from this repository's `main` branch, checks that it really is the Eclipse theme, and saves it as `Eclipse.theme.css` in your themes folder. Besides the city search, that is the only network request the plugin makes, and only when you press the button.

**Does the shortcut work when Discord is in the background?** No. It is a window-level shortcut, not an OS-global one.

**Where does the button live?** In the title bar, left of the inbox icon. Turn it off in the settings if you prefer to use the schedule only. Other molotovah plugins, like VoiceRadar, put their buttons right next to it.

---

<div align="center">

[← Back to all addons](../../README.md) · [💖 Support](https://paypal.me/molotovah) · © molotovah, all rights reserved

</div>
