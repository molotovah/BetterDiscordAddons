# Settings, backup and updates

## Appearance

![Appearance settings](../screenshots/voiceradar-settings-look.png)

- **Accent colour**: follow your Discord theme, or pick one of six colours.
- **Density**: *Comfortable*, or *Compact* for more lines on screen.
- **Animations**: the radar sweep and the transitions.

## General

![General settings](../screenshots/voiceradar-settings-general.png)

- **Language**: follow Discord's language, or force English or French.
- **Title bar button**: the radar icon that opens the window (next to the other molotovah plugins' buttons). *Settings → Plugins* only offers buttons that open the same window.
- **Check for updates automatically**: see below.

## Updates

<a id="updates"></a>

The published version number is read at startup and every 6 hours (switch it off in General). Only that number is read: the plugin file itself is downloaded **only when you click** *Update*. When a newer version exists:

- a **red dot** appears on the radar icon,
- the window shows an **Update to vX** button, and
- *General → Plugin update* has the same button.

One click installs the update.

## About: release notes, support and license

The **About** page has three views:

![Release notes](../screenshots/voiceradar-about.png)

- **Changelog**: the new features of each version. Two buttons that never move, **Older** and **Newer**, step through the versions, and the picker between them jumps to any version. Fixes and improvements are left out, and a version with no new feature is folded into the entry before it (for example *v0.25.0 to v0.28.0*), so no version number is missing. The notes **open by themselves after an update** so you see what changed.
- **Support**: VoiceRadar is free and made by one person. Buttons for Patreon and PayPal, if you want to help. A **Support** button also stays at the bottom of the navigation, with a menu to choose Patreon or PayPal.
- **Credits and license**: who made it, and the terms of use (personal, non-commercial use; reuse of the code needs written permission).

## Backup and export

In *General → Backup*:

- **Export (copy)** copies your followed channels, people and squads, with their options and your private notes, to the clipboard; **Import…** restores them, for example on another PC.
- **Stats (CSV)** and **History (CSV)** copy the statistics or the history as CSV, ready to paste into a spreadsheet.

## Privacy

- Habits, statistics and history are computed and stored locally in BetterDiscord's data for the plugin.
- The only network request is the optional update check (the version number), plus the file download when you press *Update*.

[← Back to the guide](README.md)
