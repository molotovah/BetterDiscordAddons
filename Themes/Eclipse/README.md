<div align="center">

# 🌑 Eclipse — OLED / AMOLED Discord theme

**True-black nights, warm glare-free days, automatic day/night switch. A free BetterDiscord theme for OLED and AMOLED screens.**

![Version](https://img.shields.io/badge/version-1.2.2-5865F2?style=flat-square)
![OLED](https://img.shields.io/badge/OLED-true%20black%20%23000-000000?style=flat-square)
![Scripts](https://img.shields.io/badge/scripts-none-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Themes/Eclipse/Eclipse.theme.css)

</div>

---

**Eclipse** is a free **BetterDiscord theme** built for **OLED and AMOLED displays**. At night it paints Discord in real
`#000000` black so the pixels are switched off (deeper contrast, lower power draw, less glare); during the day it switches
to a warm ivory light mode instead of harsh blue-white. It works with Discord's own **Dark / Light / Sync with computer**
setting, and its companion plugin [**EclipseSwitch**](../../Plugins/EclipseSwitch/README.md) adds a one-click **day/night button** and an **automatic schedule**.

> Looking for a *true black Discord theme*, an *AMOLED Discord theme* or a *dark mode with automatic light/dark switching*? That is exactly what this is.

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
| **Base** | `#000000` — OLED pixels are actually *off* | `#fbfaf6` warm ivory instead of blue-white |
| **Cards & menus** | `#0a0a0d` with a hairline border | pure white, soft warm separators |
| **Text** | `#e9e9ee` (no halation from pure white) | `#1b1b22` |
| **Accent** | violet `#8b7bff` | deeper violet `#5846e8` |

- **Floating panels** — the server/channel list and the chat become rounded panels separated by a pure-black gutter (OLED pixels stay off between them). Set `--eclipse-gap: 0` for the classic flat layout.
- **One accent drives everything** — buttons, switches, checkboxes, mentions, links, focus rings, selected channels.
- **Pill details** — rounded channel rows with a tinted fill and accent bar on the selected one, a floating user dock, date separators as pills, softer message hover and a violet-tinted message box.
- **Hairlines replace shadows** (shadows are invisible on black), so menus and cards stay readable.
- **Message box** gets a soft outline and an accent glow while you type.
- **No scripts, no dependencies** — pure CSS on top of Discord's own variables.
- Optional **burn-in guard**: pixel shift of the static panels (0–2 px every 4 minutes), plus dimming after a few idle minutes. On by default for new EclipseSwitch installs (EclipseSwitch settings → Eclipse look).
- Optional **look options** (via EclipseSwitch): accent presets or a custom colour, compact/normal/airy density, and an immersive mode that hides the server rail and/or member list.

## 🔀 Day / night switch

Eclipse hooks into Discord's own theme setting. A theme has no way to show a switch or read the clock, so the switch itself comes from
the companion plugin, **[EclipseSwitch](../../Plugins/EclipseSwitch/README.md)**: a title bar button with a compact mode menu (Schedule, Sun, Day, Night, System) and an
automatic day/night schedule. Its settings even have an **Install** button that downloads Eclipse for you. Set its night theme to **Midnight** for pure black, and you are done.

Without the plugin you can still switch by hand in **Settings → Appearance → Theme**:

| Choice in Discord | What you get |
| --- | --- |
| **Dark** (or Ash / Onyx) | 🌙 Eclipse Night |
| **Light** | ☀️ Eclipse Day |
| **Sync with computer** | 🔄 **Automatic** — follows your OS. Use Windows/macOS/Linux scheduled dark mode for a sunset-to-sunrise switch |

> A stylesheet cannot read the clock by itself, which is why the schedule lives in the plugin (or in your operating system's scheduled dark mode).

## 🎛 Look options

These are toggled from the EclipseSwitch settings (*Eclipse look* card). They work by setting attributes on `<html>`, so you can also set them yourself with a snippet:
`data-eclipse-burnin="on"`, `data-eclipse-density="compact"` or `"airy"`, `data-eclipse-hide="rail members"`.

## 🎨 Make it yours

Open **Settings → BetterDiscord → Custom CSS** and add any of:

```css
:root {
  --eclipse-night-accent: #ff4d8d; /* accent used at night */
  --eclipse-day-accent:   #d6246e; /* accent used during the day */
  --eclipse-radius:       14px;    /* corner roundness of menus and the message box */
  --eclipse-gap:          8px;     /* space between the floating panels (0 = flat layout) */
  --eclipse-island-radius: 16px;   /* corner roundness of the floating panels */
}
```

## 📦 Install

**Easiest:** install the [EclipseSwitch](../../Plugins/EclipseSwitch/README.md) plugin and press **Install** in its settings. Or by hand:

1. Download [`Eclipse.theme.css`](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Themes/Eclipse/Eclipse.theme.css) (keep the file name).
2. Put it in your BetterDiscord `themes` folder (`%appdata%\BetterDiscord\themes` on Windows).
3. Enable it in **Settings → Themes**, then pick your theme in **Appearance**.

## ❓ FAQ

**Is this an AMOLED Discord theme?** Yes: OLED and AMOLED panels both turn black pixels off, which is what Eclipse uses for its night mode.

**Does it work with Vencord?** Eclipse is written for BetterDiscord; it is plain CSS built on Discord's own variables, so it may work elsewhere, but only BetterDiscord is tested.

**Some corners are not black.** Discord changes its markup regularly. Eclipse relies on Discord's colour variables, which survive most updates, but a freshly added element can slip through: [open an issue](../../../../issues) with a screenshot.

**Can I use another accent colour?** Yes, see *Make it yours* above — any CSS colour works.

---

<div align="center">

[← Back to all addons](../../README.md) · [💖 Support](https://paypal.me/molotovah) · © molotovah, all rights reserved

</div>
