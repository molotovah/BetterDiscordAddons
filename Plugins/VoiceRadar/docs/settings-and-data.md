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

## Erase data

At the bottom of *General*, one button each for the **statistics**, the learned **habits** and the **history**. **No longer followed**, shown when there is someone in it, forgets the habits of one person you stopped following, or of all of them. Each asks for a second click within 5 seconds, and what is erased cannot be recovered. The people, channels and squads you follow are kept, and so is the daily record behind the charts.

## Updates

<a id="updates"></a>

The published version number is read at startup and every 6 hours (switch it off in General). Only that number is read: the plugin file itself is downloaded **only when you click** *Update*. When a newer version exists:

- a **red dot** appears on the radar icon,
- the window shows an **Update to vX** button, and
- *General → Plugin update* has the same button.

One click installs the update.

## About: release notes, support and license

The **About** page has four views:

![Release notes](../screenshots/voiceradar-about.png)

- **Changelog**: the new features of each version. Two buttons that never move, **Older** and **Newer**, step through the versions, and the picker between them jumps to any version. Fixes and improvements are left out, and a version with no new feature is folded into the entry before it (for example *v0.25.0 to v0.28.0*), so no version number is missing. The notes **open by themselves after an update** so you see what changed.
- **Report a problem**: see below.
- **Support**: VoiceRadar is free and made by one person. Buttons for Patreon and PayPal, if you want to help. A **Support** button also stays at the bottom of the navigation, with a menu to choose Patreon or PayPal.
- **Credits and license**: who made it, and the license (GPL-3.0: free to use, modify and share under the same license).

## Report a problem

<a id="report"></a>

![Report a problem](../screenshots/voiceradar-report.png)

*About → Report a problem* (or type "report" in the search, `Ctrl+K`) prepares a GitHub issue for you:

1. Pick what it is about: alert, sound, display, Join or message button, statistics, or an idea.
2. Say what happened in a few words.
3. Press **Open the issue on GitHub**. Your browser opens with every field filled in. **Nothing is sent until you press *Create* there.** You need a free GitHub account, and issues are public.

The technical details depend on the kind of problem: versions, which parts of Discord the plugin found, the related settings, numbers (how many people or channels you follow), the last errors, and recent events such as *join skipped: cooldown*. They **never hold a name, an ID, a server, a message or a note**, and quoted text, links, file paths and long numbers are masked in error messages. *See exactly what is attached* shows the text before you send it, and a switch leaves it out.

What you type yourself is sent as you wrote it, so leave names out. The last 20 masked errors are kept on your PC so that a report can still mention them after a restart; recent events are kept in memory only.

## Backup and export

In *General → Backup*:

- **Export (copy)** copies your followed channels, people and squads, with their options and your private notes, to the clipboard; **Import…** restores them, for example on another PC.
- **Stats (CSV)** and **History (CSV)** copy the statistics or the history as CSV, ready to paste into a spreadsheet.

## Privacy

- Habits, statistics and history are computed and stored locally in BetterDiscord's data for the plugin.
- The only network request is the optional update check (the version number), plus the file download when you press *Update*. A [problem report](#report) only opens a page in your browser: you send it yourself.

[← Back to the guide](README.md)
