<div align="center">

# 🌑 Eclipse — OLED / AMOLED Discord theme

**True-black nights, warm glare-free days, automatic day/night switch. A free BetterDiscord theme for OLED and AMOLED screens.**

![Version](https://img.shields.io/badge/version-1.2.2-5865F2?style=flat-square)
![OLED](https://img.shields.io/badge/OLED-true%20black%20%23000-000000?style=flat-square)
![Scripts](https://img.shields.io/badge/scripts-none-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Themes/Eclipse/Eclipse.theme.css)

</div>

---

**Eclipse** is a **BetterDiscord theme** for **OLED and AMOLED screens**. At night Discord is real `#000000` black, so the pixels are off
(deeper contrast, lower power draw, less glare); by day it switches to a warm ivory instead of harsh blue-white.
It follows Discord's own **Dark / Light / Sync with computer** setting. Pure CSS: no script, no dependency.

## 🖼️ Screenshots

<div align="center">

![Eclipse at night: true black with floating rounded panels](screenshots/eclipse-night-chat.png)

| ☀️ Day | 🎨 Rose accent |
| :---: | :---: |
| ![Eclipse in day mode](screenshots/eclipse-day-chat.png) | ![Eclipse with the rose accent](screenshots/eclipse-night-rose.png) |

<sub>Names, avatars, servers and messages in these pictures are invented.</sub>

</div>

## ✨ What you get

| | 🌙 Night | ☀️ Day |
| --- | --- | --- |
| **Base** | `#000000`, OLED pixels are *off* | `#fbfaf6` warm ivory |
| **Cards & menus** | `#0a0a0d` with a hairline border | pure white, warm separators |
| **Text** | `#e9e9ee` (no halation) | `#1b1b22` |
| **Accent** | violet `#8b7bff` | deeper violet `#5846e8` |

- **Floating panels**: the server/channel list and the chat are rounded panels separated by a pure-black gutter.
- **One accent** drives buttons, switches, links, mentions, focus rings and the selected channel.
- **Pill details**: rounded channel rows, a floating user dock, date separators as pills, an accent glow on the message box.
- **Hairlines instead of shadows**, which are invisible on black, so menus and cards stay readable.

## 🔀 Day / night

A stylesheet cannot read the clock or show a switch, so the companion plugin [**EclipseSwitch**](../../Plugins/EclipseSwitch/README.md)
adds a title bar menu (Schedule, Sun, Day, Night, System) and can **install this theme for you**. It also provides the look options
(accent presets, density, immersive mode, burn-in guard).

Without the plugin, pick the mode in **Settings → Appearance → Theme**:

| Choice in Discord | You get |
| --- | --- |
| **Dark** (or Ash / Onyx) | 🌙 Night |
| **Light** | ☀️ Day |
| **Sync with computer** | 🔄 Automatic: follows your OS (use its scheduled dark mode for sunset to sunrise) |

## 🎨 Make it yours

Add any of these in **Settings → BetterDiscord → Custom CSS**:

```css
:root {
  --eclipse-night-accent: #ff4d8d; /* accent at night */
  --eclipse-day-accent:   #d6246e; /* accent by day */
  --eclipse-radius:       14px;    /* menus and message box corners */
  --eclipse-gap:          8px;     /* space between panels (0 = flat layout) */
  --eclipse-island-radius: 16px;   /* panel corners */
}
```

EclipseSwitch's *Eclipse look* options set attributes on `<html>`, which you can also set yourself:
`data-eclipse-burnin="on"`, `data-eclipse-density="compact"` or `"airy"`, `data-eclipse-hide="rail members"`.

## 📦 Install

**Easiest:** install [EclipseSwitch](../../Plugins/EclipseSwitch/README.md) and press **Install** in its settings. Or by hand:

1. Download [`Eclipse.theme.css`](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Themes/Eclipse/Eclipse.theme.css) (keep the file name) into your BetterDiscord `themes` folder.
2. Enable it in **Settings → Themes**.

## ❓ FAQ

**Does it work on AMOLED?** Yes, OLED and AMOLED panels both switch black pixels off.

**Does it work with Vencord?** It is plain CSS on Discord's own variables, so it may, but only BetterDiscord is tested.

**Some corners are not black.** Discord changes its markup regularly and a new element can slip through: [open an issue](../../../../issues) with a screenshot.

---

<div align="center">

[← Back to all addons](../../README.md) · 💖 Support: [Patreon](https://www.patreon.com/molotovah) · [PayPal](https://paypal.me/molotovah) · © molotovah, all rights reserved

</div>
