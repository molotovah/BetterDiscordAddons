<div align="center">

# 🌗 EclipseSwitch: Discord day/night theme switch

**A BetterDiscord plugin that switches Discord between light and dark with one click, or automatically by schedule or by your OS setting, and protects OLED screens from burn-in.**

![Version](https://img.shields.io/badge/version-1.7.0-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js)

</div>

---

- 🌅 **Dark mode on autopilot**: by schedule, by the real sunrise and sunset of your city, or by your OS.
- 🎨 **Server colour (new)**: the accent takes the colour of the open server's icon, orange on one server, blue on the next.
- 🕑 **Always know what comes next**: *"Night · day at 07:00"*, or the rule holding the night (voice channel, game).
- 🛡️ **OLED burn-in guard**: the sidebars drift and dim, on by default.
- ⚡ **One click**: mode menu in the title bar, a hotkey, and only the theme action that applies (Install, Update or Enable).

**EclipseSwitch** is the companion of the [Eclipse](../../Themes/Eclipse/README.md) OLED theme, and works on its own too.
It changes Discord's own **Appearance** setting for you, so any theme with a light and a dark variant follows along: automatic dark mode at night,
light theme by day, or a quick manual toggle.

## 🛡️ OLED burn-in guard

**The feature OLED owners install this for.** Static interface burns into OLED panels, and Discord keeps the same sidebars on screen for hours. EclipseSwitch moves and dims them for you, **on by default**:

- **Pixel drift:** the server list, channel list and member list shift by 0 to 2 px every 4 minutes, so no edge stays on the same pixels. It is not noticeable.
- **Idle dimming:** after a few minutes without keyboard or mouse input (**5 by default**, set it in *Dim after*), the static chrome fades to 35 % and returns as soon as you move.
- **Almost no cost:** no animation runs. One 30-second timer does the work and the input listeners disarm themselves after each event.
- **One switch:** *Eclipse look → Interface → OLED burn-in guard* turns it on or off. It works with the [Eclipse](../../Themes/Eclipse/README.md) theme, which carries the drift and dimming rules.

It reduces the risk, it does not remove it: also set a short *screen off* delay in your OS power settings.

## 🖼️ Screenshots

<div align="center">

![The title bar menu: one icon per mode, a tooltip explains each](screenshots/eclipseswitch-menu.png)

| Day and night | General | Eclipse look |
| :---: | :---: | :---: |
| ![Mode, times and smart rules](screenshots/eclipseswitch-settings.png) | ![Language, button, shortcut and theme](screenshots/eclipseswitch-general.png) | ![Accent, density and burn-in options](screenshots/eclipseswitch-look.png) |

</div>

## 📦 Install

1. Download [`EclipseSwitch.plugin.js`](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js) into your BetterDiscord plugins folder and enable it.
2. Optional: open the plugin settings and press **Install** in *General → Eclipse theme*, then set the night theme to **Midnight** (pure black).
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
- **Always know what comes next**: the settings show the current state and the next switch (*Night · day at 07:00*), or the smart rule holding the night.
- **Smart rules**: force night while you are in a voice channel or while a game is running.

**Eclipse theme**

- **Install, update or enable** the theme from this repository in one click: the settings show only the action that applies, and the Eclipse look tab offers it right where it is needed. Nothing is downloaded until you click.
- **Server colour**: the accent takes the dominant colour of the open server's icon (orange on one server, blue on the next), cross-fading as you switch. Grey icons and private messages keep the default accent. Computed on your PC from the icon Discord already shows.
- **Look options**: accent presets or any custom colour, compact/normal/airy density, immersive mode (hide the server rail and/or member list).
- **OLED burn-in guard**: pixel drift and idle dimming, on by default. See [the section above](#%EF%B8%8F-oled-burn-in-guard).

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
