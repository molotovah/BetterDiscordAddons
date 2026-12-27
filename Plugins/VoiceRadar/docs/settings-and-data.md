# Settings, sync, what's new, backup and updates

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

## Sync between your PCs

<a id="sync"></a>

Discord on a desktop and a laptop? VoiceRadar keeps what you follow, your settings and your activity the same on both, through a folder that **OneDrive** copies. Nothing else to install, no account to create. Sync is off until you turn it on.

1. On the first PC, turn on *Settings → Data → **Sync between my PCs***. It uses the `VoiceRadar` folder of your OneDrive.
2. On the other PC, install VoiceRadar, sign in to the same OneDrive and turn on the same switch.
3. **Status** then says *Synced at 21:28 with LAPTOP*. The first time, leave OneDrive a minute or two to copy the files.

**Not using OneDrive?** Press *Choose…* and pick any folder that a service keeps the same on your PCs (Dropbox, Google Drive, Syncthing, a network drive). Pick the same one on each PC.

You choose what is shared, on each PC:

| Option | What it covers |
| --- | --- |
| **What I follow** | People, channels and squads with all their options, private notes, one-time alerts |
| **My settings** | Every setting, except the volume, a running pause and the update options, which stay on each PC |
| **My activity** | Statistics, daily record, habits and history |

**How it is put together**

- **When a PC joins**, the lists are added together. For settings, and for someone followed on both, the PC that turned sync on first wins.
- **After that**, the latest change wins, item by item: you can add a friend on one PC and change a sound on the other. Stop following someone, and they go from both.
- **Activity is never counted twice.** When both PCs are on, they see the same friend join: it counts as one. What only one PC saw is added on the other.
- What was recorded **before** sync cannot be compared event by event, so the larger figure of the two PCs is kept for each day and each person.
- **Erasing** statistics, habits or history applies to all your synced PCs.

Changes are written a few seconds after you make them, activity once a minute, and OneDrive takes a little time to copy. *Sync now* reads and writes at once. A PC that was off catches up when Discord starts.

**Good to know**

- Each PC writes only its own two files, so OneDrive never has two versions to choose from. Do not edit them.
- If the folder disappears, VoiceRadar goes on as usual and *Status* says so. Everything is also kept on each PC.
- To take a PC out, turn the switch off there. Its files stay in the folder; you can delete them once sync is off on that PC.
- Use the same version of VoiceRadar on your PCs. A file written by a later version with another format is left alone.

## Erase data

In *Settings → Data*, one button each for the **statistics**, the learned **habits** and the **history**. **No longer followed**, shown when there is someone in it, forgets the habits of one person you stopped following, or of all of them. Each asks for a second click within 5 seconds, and what is erased cannot be recovered. The people, channels and squads you follow are kept, and so is the daily record behind the charts. With [sync](#sync) on, erasing applies to all your PCs.

## Updates

<a id="updates"></a>

The published version and its list of new features are read at startup and every 6 hours (switch it off in *Settings → About*). When a newer version exists:

- a **red dot** appears on the radar icon, and *Update* beside **What's new** in the navigation,
- the other pages show an **Update to vX** button at the top, and
- the **What's new** page opens with a card: the version available, what it brings, and an **Update now** button. The same card checks again on demand and says when the last check was.

One click installs the update. Your settings and everything you follow are kept.

**Automatic installation** is off at first. Turn it on in *Settings → About → Install updates automatically*: a new version is then installed as soon as it is found and the VoiceRadar window is closed, and a short message tells you. If an installation fails, the card stays there and you can start it yourself.

## About: credits and license

The **About** block holds the updates, the [guided tour](getting-started.md#the-guided-tour), and two lines that open in the side panel:

- **Report a problem**: see below.
- **Credits and license**: who made it, and the license (GPL-3.0: free to use, modify and share under the same license).

VoiceRadar is free and made by one person. The **Support** button at the bottom of the navigation offers Patreon and PayPal, if you want to help.

## What's new

**What's new**, at the bottom of the navigation, lists every new feature, latest version first.

![What's new: the update card, the features by version and their contents](../screenshots/voiceradar-news.png)

- **Contents**, in the right column: click a version to go to it; the list follows while you scroll. With the keyboard, use the up and down arrows.
- **Topics** at the top (Radar, Alerts, Activity, Squads, Window) and the **search** narrow the list; the figures count what is left.
- Click a line with an arrow to open the page it talks about.
- After an update, a figure in the navigation counts what you have not read yet, and those versions are marked *New*. The page also opens by itself once, except after an automatic installation.

Fixes and improvements are left out. A version with no new feature is folded into the entry before it (*v0.25.0 to v0.28.0*), so no number is missing. In a narrow window the contents are hidden and the search is above the topics.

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

- **Export (copy)** copies your followed channels, people and squads, with their options and your private notes, to the clipboard; **Import…** restores them. To keep several PCs alike all the time, use [sync](#sync) instead.
- **Spreadsheet**: **Statistics** and **History** copy the figures or the history as CSV, ready to paste into a spreadsheet.

## Privacy

- Habits, statistics and history are computed and stored locally in BetterDiscord's data for the plugin.
- With [sync](#sync) on (it is off at first), a copy goes in the folder shown in *Settings → Data*, and OneDrive or the service you use sends it to your own account. The files are not encrypted by VoiceRadar: they hold the IDs and names of the people and channels you follow, your notes, your history and the name of each PC. Choose a folder that you share with nobody.
- The only network request reads the published plugin file on GitHub, to look for an update (optional) and to install it when you press *Update* or turned the automatic installation on. A [problem report](#report) only opens a page in your browser: you send it yourself.

[← Back to the guide](README.md)
