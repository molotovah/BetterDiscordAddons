# Getting started

## Install

1. Install [BetterDiscord](https://betterdiscord.app).
2. [Download `VoiceRadar.plugin.js`](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/VoiceRadar/VoiceRadar.plugin.js) and put it in your BetterDiscord plugins folder (*Settings → Plugins → Open Plugins Folder*).
3. Enable **VoiceRadar** in *Settings → Plugins*.

## The guided tour

Click the **radar icon** in Discord's title bar. The first time, while you follow nobody, a guided tour opens by itself and shows the essentials in about one minute.

![The guided tour, on the step about the side panel](../screenshots/voiceradar-tour.png)

Each step lights up the real control it talks about, with a short explanation and a tip:

| Step | What you learn |
| --- | --- |
| Welcome | What VoiceRadar does |
| Choose who to follow | Where to add a person or a voice channel |
| See who is in voice | How the Radar page is ordered (in voice, in a game, expected), *Join*, the eye that shows a channel without joining it, and the bell |
| Read the radar | What the distance from the centre means |
| Click a line for its options | The side panel, shown once you follow someone, and its [game](following.md#game-alerts) and [live](following.md#live-alerts) alerts |
| Find anything | The search and its shortcut |
| Look back | The Activity page, and the map that shows when they come |
| Choose how you are told | Alerts in Discord or Windows, the *Test* button, and where to [sync several PCs](settings-and-data.md#sync) |
| Take a break | The pause button, quiet hours and focus |
| You are ready | How to come back, where to find this tour and what's new, and the preview on the radar icon |

Move with **Next** and **Back** or the arrow keys, leave with **Skip** or `Escape`. The tour changes no setting and follows nobody for you. In a narrow window the radar is not shown, so its step is left out.

To see it again: **Guided tour** at the bottom of the navigation, with *What's new* and *Support*. It is also in *Settings → About*, or type "tour" in the search (`Ctrl+K`).

## Follow your first channel

Right-click a voice or stage channel, open **VoiceRadar** and tick **Notify on joins** (and **leaves** if you want). That is all: the next time someone joins that channel, an alert pops up.

You can also follow a person: right-click a user and choose **VoiceRadar**. You then hear about every voice channel they enter or leave.

## The window

Click the **radar icon** in the title bar (next to the EclipseSwitch button, if you use it). Every page is in the navigation on the left. The line under the page title says who is around, or why alerts are held back.

![The Radar page](../screenshots/voiceradar-live.png)

| Page | What it is for |
| --- | --- |
| **Radar** | Who is in voice, who is expected, missed alerts and everything you follow, see [Radar](live.md) |
| **Activity** | Figures, chart and ranking by period, when they come and the history, see [Activity](activity.md) |
| **Settings** | Every setting on one page, sync between PCs, backup, updates and problem reports, see [Settings](settings-and-data.md) |
| **What's new** | The update when there is one, and every new feature by version, see [What's new](settings-and-data.md#whats-new) |

Tips:

- Press `/` or `Ctrl+K` to [search everything](navigation.md#search) or follow someone new, `1` to `3` to change page.
- Click any avatar to open that person's panel.
- Point at the radar icon to see who is in voice and [join them](live.md#preview) without opening the window.
- The green number on the radar icon is how many people you follow are in voice. Right-click the icon to pause alerts for an hour.
- Click a line to see its options beside the list.
- Discord on several PCs? [Sync](settings-and-data.md#sync) keeps them alike through OneDrive.
- A **red dot on the radar icon** means a newer version of the plugin is published, see [updates](settings-and-data.md#updates).

## What an alert looks like

![Alerts: a person joining, a squad, a leave](../screenshots/voiceradar-toast.png)

Every join alert says who is already there and has a **Join** button, a **Join muted** button and an eye to look at the channel first. See [Notifications](notifications.md).

Next: [Radar](live.md), then [Following people and channels](following.md).
