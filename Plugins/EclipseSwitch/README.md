<div align="center">

# 🌗 EclipseSwitch: OLED care and day/night switch for Discord

**A BetterDiscord plugin that looks after OLED screens (burn-in guard, black screen when you are away, warm and dim night) and switches Discord between day and night by itself.**

![Version](https://img.shields.io/badge/version-2.5.0-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js)

</div>

---

- 🛡️ **OLED care**: static areas drift and dim, the messages rest too when nobody is there, and the whole screen can go black when you leave. One level to pick: Off, Balanced or Maximum.
- 📊 **Proof, not promises**: statistics show how long Discord's fixed areas were at full light, dimmed or black, next to what they would have been without the plugin.
- ⚫ **See how black Discord is**: a dial estimates the share of pure black pixels in your window, on the page you are looking at.
- 🌙 **Night comfort**: text brightness, warm text and accent with less blue light, dimmed images, avatars and server icons.
- 🌅 **Dark mode on autopilot**: by schedule, by the real sunrise and sunset of your city, or by your OS.
- 🎨 **Server colour**: the accent takes the colour of the open server's icon, orange on one server, blue on the next.
- 🕑 **Always know what comes next**: *"Night · day at 07:00"*, or the rule holding the night (voice channel, game).
- ⚡ **One click**: mode menu in the title bar, a hotkey, and only the theme action that applies (Download and install or Enable).
- 🎁 **Updates from the options**: *What's new* says when a version of the plugin or of the theme is available, what it brings, and installs it. It can also do it by itself.

**EclipseSwitch** is the companion of the [Eclipse](../../Themes/Eclipse/README.md) OLED theme, and works on its own too.
It changes Discord's own **Appearance** setting for you, so any theme with a light and a dark variant follows along: automatic dark mode at night,
light theme by day, or a quick manual toggle.

## 🛡️ OLED burn-in guard

Static interface is what wears an OLED panel, and Discord keeps the same sidebars on screen for hours. Open the options (right-click the title bar button) on **OLED care**:

| Level | What it sets |
| --- | --- |
| **Off** | Nothing moves, nothing dims |
| **Balanced** (default) | Static areas drift, dim after 3 minutes without input or when you use another window, messages dim after 3 minutes without input, black screen after 10 minutes |
| **Maximum** | The same with dimming after 1 minute, black screen after 5 minutes, and dimmed images |

**Start** turns the screen black right away. Each option can also be set by hand, under **Adjust each protection** (a mix of your own shows no level selected):

- **Pixel drift:** everything that never moves (server list, channel list, member list, headers, title bar, message box, user panel) shifts by 0 to 2 px, one pixel every 4 minutes, so no edge stays on the same pixels. The window buttons stay in their corner.
- **Dimming:** without input, the static areas (lists, headers, title bar, message box) fade to 35 % and return as soon as you move. Also 10 seconds after you switch to another window, for Discord left open on a second screen. By day they are darkened instead of faded, so the light goes down there too.
- **Dim the messages too:** after the same delay without any input, the messages fade to 55 %. They stay as they are while you use another window, so you can read them on a second screen, and while a video or a stream plays.
- **Dim images and avatars** (*Maximum*): pictures in messages, avatars of the members, server icons and your own panel, at full brightness under the pointer.
- **Black screen:** after the delay you choose, Discord turns fully black, with only a dim clock that jumps to a new place every 30 seconds. Any key or mouse move wakes it, and that key is not typed in Discord. It waits while a stream or a video is playing. Start it yourself with `Ctrl+Alt+B` or from the title bar menu.
- **Almost no cost:** one 30-second timer does the work and the input listeners disarm themselves after each event.

Drift, dimming and night comfort use rules carried by the [Eclipse](../../Themes/Eclipse/README.md) theme, **2.1.0 or later** for all of them: the options say so when yours is older. The black screen and the dial work with any theme.

It lowers the risk, it does not remove it: also set a short *screen off* delay in your OS power settings. The dial is an estimate read from the page, not a measure of your panel.

**A first install starts with settings tuned for an OLED monitor**: Night mode in Midnight all the time, Balanced protection, softly warm text, accent from the server's icon. Change anything you like, or pick *Schedule* or *Sun* in *Day and night* to get a light theme by day. **An update never changes your options**; a level you picked can gain a new protection, a mix of your own never does. Values you edited at the top of `Eclipse.theme.css` are kept by every update.

## 📊 Statistics

Discord keeps the same icons, lists and buttons lit in the same place for hours, and your monitor cannot tell when you stop looking at it. The **Statistics** page shows what EclipseSwitch does about it:

- **With and without**: hours the fixed areas spent at full light, compared with Discord alone.
- **Last 14 days**: full light, dimmed and black screen time for each day.
- **Black screens, pixel shifts, time in the pure black theme** and days protected.

With an Eclipse theme older than 2.1.0, dimming by day is not counted, because it did not lower the light. Only time with Discord on screen is counted: a hidden window or a sleeping PC adds nothing. These are times, not a measure of wear on your panel. Everything is measured and kept on your PC (90 days in detail, then totals), and one button resets it.

## 🎁 What's new and updates

**What's new**, at the bottom of the options, starts with the state of the plugin and of the Eclipse theme:

- **A version is available**: the card says which one, what the plugin brings, and has one **Update** button per line. A dot on the title bar button, a line in its menu and *Update* in the navigation tell you too.
- **Up to date**: when the last check was, and **Check now**.

Below, every new feature by version, latest first: a click on a line opens the page it is about. A figure in the navigation counts what you have not read yet.

In **Settings → Updates**:

- **Look for updates** (on): at startup, then every 6 hours, the plugin reads the published files on GitHub. Switch it off and nothing is requested until you press *Check now*.
- **Install updates automatically** (off): new versions install by themselves, never while the options, the title bar menu or the black screen are open. Each version is tried once; if it fails, the *Update* button is still there.

Your options and statistics are kept, and an update never enables a theme you switched off.

## 🖼️ Screenshots

<div align="center">

![OLED care: the black dial, the protection level and its options](screenshots/eclipseswitch-oled.png)

![Statistics: light on the fixed areas with and without EclipseSwitch, day by day](screenshots/eclipseswitch-stats.png)

| Title bar menu | Day and night |
| :---: | :---: |
| ![Current state, five modes, black screen and options](screenshots/eclipseswitch-menu.png) | ![Mode, times and smart rules](screenshots/eclipseswitch-settings.png) |

| Look | Settings |
| :---: | :---: |
| ![Accent, density and panels](screenshots/eclipseswitch-look.png) | ![Language, button, shortcuts and updates](screenshots/eclipseswitch-general.png) |

![What's new: the state of the plugin and the theme, then the features by version](screenshots/eclipseswitch-news.png)

<sub>The figures in these pictures are invented.</sub>

</div>

## 📦 Install

1. Download [`EclipseSwitch.plugin.js`](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js) into your BetterDiscord plugins folder and enable it.
2. On a first install, a bar at the top of Discord offers the Eclipse theme: press **Download and install** and it is downloaded, installed and enabled. The same button stays in *OLED care*, *Day and night*, *Look* and *What's new* until the theme is there.
3. Click the sun/moon button in the title bar and pick a mode.

## ✨ Features

**Modes**

- **Schedule**: set when the day and the night start (a night running past midnight works).
- **Sun**: day and night follow the real sunrise and sunset of a city you pick, with optional offsets. About 35 big cities answer instantly; any other comes from the free open-meteo.com geocoder. Times are computed on your PC, and only the text typed in the city box is sent.
- **System**: follows your operating system's light/dark setting and reacts the moment it changes.
- **Day / Night**: force one. The night theme can be Dark, Darker or **Midnight**.

**Controls**

- **Title bar menu**: one click shows the current state, the five modes, *Black out now* and the options. A right-click on the button opens the options directly.
- **Shortcuts**: `Ctrl+Alt+D` toggles day/night and `Ctrl+Alt+B` starts the black screen while Discord is focused. Both are changed in *Settings*.
- **Smooth fade** between themes instead of a flash.
- **Your manual choice sticks**: in Schedule mode the plugin only acts when the time of day changes.
- **Always know what comes next**: the settings show the current state and the next switch (*Night · day at 07:00*), or the smart rule holding the night.
- **Smart rules**: force night while you are in a voice channel or while a game is running.

**Eclipse theme**

- **Install, update or enable** the theme from this repository in one click: only the action that applies is shown, right where it is needed. The theme is never installed without a click; its updates follow [your choice](#-whats-new-and-updates).
- **Server colour**: the accent takes the dominant colour of the open server's icon (orange on one server, blue on the next), cross-fading as you switch. Grey icons and private messages keep the default accent. Computed on your PC from the icon Discord already shows.
- **Look options**: accent presets or any custom colour, compact/normal/airy density, floating or edge to edge panels, immersive mode (hide the server rail and/or member list).
- **Night comfort** (*Day and night*): text Dim, Normal or Bright, warm text (soft or strong), which takes blue out of the accent too. Images and avatars dimmed until you point at them are with the protections of *OLED care*.
- **OLED burn-in guard**: drift, dimming and black screen. See [the section above](#%EF%B8%8F-oled-burn-in-guard).

English and French, following Discord's language or your choice.

## ❓ FAQ

**It says it could not change the theme.** Discord changed an internal part the plugin relies on. Use *Settings → Appearance* meanwhile and open an issue.

**Does it need Eclipse?** No. It works with any theme; the theme download is optional.

**What does Download and install do?** It fetches `Eclipse.theme.css` from this repository's `main` branch, checks it really is Eclipse, and saves it in your themes folder.

**What does the plugin request on the network?** The published files of the plugin and of the theme on GitHub, to look for an update (can be switched off) and to install it, and open-meteo.com when you type in the city search. Nothing about you is sent.

**The black screen does not start.** A delay of 0 means never, and it waits while a stream or a video is playing.

**Does the shortcut work when Discord is in the background?** No, it is a window-level shortcut.

**Where is the button?** In the title bar, left of the inbox icon, next to other molotovah plugins' buttons such as VoiceRadar's. Turn it off in *Settings* to use the schedule only; the options then open from BetterDiscord's *Plugins* page.

---

<div align="center">

[← Back to all addons](../../README.md) · 💖 Support: [Patreon](https://www.patreon.com/molotovah) · [PayPal](https://paypal.me/molotovah) · © molotovah, [GPL-3.0](../../LICENSE)

</div>
