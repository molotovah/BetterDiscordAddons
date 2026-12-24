# Settings, what's new, backup and updates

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

- **Export (copy)** copies your followed channels, people and squads, with their options and your private notes, to the clipboard; **Import…** restores them, for example on another PC.
- **Spreadsheet**: **Statistics** and **History** copy the figures or the history as CSV, ready to paste into a spreadsheet.

## Privacy

- Habits, statistics and history are computed and stored locally in BetterDiscord's data for the plugin.
- The only network request reads the published plugin file on GitHub, to look for an update (optional) and to install it when you press *Update* or turned the automatic installation on. A [problem report](#report) only opens a page in your browser: you send it yourself.

[← Back to the guide](README.md)
