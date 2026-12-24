# Settings, backup and updates

Every setting is on one page, in blocks. When the window is wide enough they stand two by two: Notifications and Smart alerts, Sounds and Appearance, Quiet & focus and Data, Title bar and About. The title of a block stays in view while you scroll through it. To go straight to a setting, type its name in the search (`Ctrl+K`): the page opens on it and it lights up for a moment.

![The Settings page](../screenshots/voiceradar-settings.png)

Alerts have their own pages in this guide: [Notifications](notifications.md) and [Quiet hours, focus and anti-spam](quiet-and-focus.md).

## Appearance

![Sounds, Appearance, Quiet & focus and Data](../screenshots/voiceradar-settings-general.png)

- **Language**: follow Discord's language, or force English or French.
- **Accent colour**: follow your Discord theme, or pick one of six colours.
- **Density**: *Comfortable*, or *Compact* for more lines on screen.
- **Animations**: the radar sweep and the transitions.

## Title bar

- **Radar button**: the radar icon that opens the window (next to the other molotovah plugins' buttons). *Settings → Plugins* only offers buttons that open the same window.
  - **Preview on hover**: point at the icon to [see who is in voice and join them](live.md#preview), without opening the window.
  - **Live counter on the button**: how many people you follow are in voice.

## Erase data

In *Settings → Data*, one button each for the **statistics**, the learned **habits** and the **history**. **No longer followed**, shown when there is someone in it, forgets the habits of one person you stopped following, or of all of them. Each asks for a second click within 5 seconds, and what is erased cannot be recovered. The people, channels and squads you follow are kept, and so is the daily record behind the charts.

## Updates

<a id="updates"></a>

The published version number is read at startup and every 6 hours (switch it off in *Settings → About*). Only that number is read: the plugin file itself is downloaded **only when you click** *Update*. When a newer version exists:

- a **red dot** appears on the radar icon,
- the window shows an **Update to vX** button, and
- *Settings → About* has the same button.

One click installs the update.

## About: release notes, credits and license

The **About** block holds the updates, the [guided tour](getting-started.md#the-guided-tour), and three lines that open in the side panel:

![Release notes](../screenshots/voiceradar-about.png)

- **Release notes**: the new features of each version. The two arrows step through the versions, and the picker between them jumps to any version. Fixes and improvements are left out, and a version with no new feature is folded into the entry before it (for example *v0.25.0 to v0.28.0*), so no version number is missing. The notes **open by themselves after an update** so you see what changed.
- **Report a problem**: see below.
- **Credits and license**: who made it, and the license (GPL-3.0: free to use, modify and share under the same license).

VoiceRadar is free and made by one person. The **Support** button at the bottom of the navigation offers Patreon and PayPal, if you want to help.

## Report a problem

<a id="report"></a>

![Report a problem](../screenshots/voiceradar-report.png)

*Settings → About → Report a problem* (or type "report" in the search, `Ctrl+K`) prepares a GitHub issue for you:

1. Pick what it is about: alert, sound, display, Join or message button, statistics, or an idea.
2. Say what happened in a few words.
3. Press **Open the issue on GitHub**. Your browser opens with every field filled in. **Nothing is sent until you press *Create* there.** You need a free GitHub account, and issues are public.

The technical details depend on the kind of problem: versions, which parts of Discord the plugin found, the related settings, numbers (how many people or channels you follow), the last errors, and recent events such as *join skipped: cooldown*. They **never hold a name, an ID, a server, a message or a note**, and quoted text, links, file paths and long numbers are masked in error messages. *See exactly what is attached* shows the text before you send it, and a switch leaves it out.

What you type yourself is sent as you wrote it, so leave names out. The last 20 masked errors are kept on your PC so that a report can still mention them after a restart; recent events are kept in memory only.

## Backup and export

In *Settings → Data*:

- **Export (copy)** copies your followed channels, people and squads, with their options and your private notes, to the clipboard; **Import…** restores them, for example on another PC.
- **Spreadsheet**: **Statistics** and **History** copy the figures or the history as CSV, ready to paste into a spreadsheet.

## Privacy

- Habits, statistics and history are computed and stored locally in BetterDiscord's data for the plugin.
- The only network request is the optional update check (the version number), plus the file download when you press *Update*. A [problem report](#report) only opens a page in your browser: you send it yourself.

[← Back to the guide](README.md)
