# Quiet hours, focus and anti-spam

## Pause and recap

**Pause alerts**, at the top of the window, holds alerts back for 30 minutes, 1 hour, 3 hours or until 8:00. The same button resumes them. A right-click on the radar icon pauses for an hour, or resumes.

While alerts are held back (pause, quiet hours, focus or Do Not Disturb), the line under the window title says why. What you miss is kept in *Radar → Missed alerts*, and one **recap** notification sums it up when alerts come back. Turn the recap off in *Settings → Quiet & focus*. [Priority people](#priority-people) always get through.

## Anti-spam

In *Settings → Notifications*:

| Setting | Default | What it does |
| --- | --- | --- |
| **Repeat delay** | 30 s | The same person, channel and event does not alert again within this delay |
| **Grouping** | 2 s | Events that arrive close together become one alert: "A, B and 2 others joined …" |

**Discord toast duration** is just above, next to the toast position: how long a toast stays (8 s by default, 0 keeps it until you close it).

## Quiet hours and focus mode

![Quiet hours and focus mode, at the bottom left](../screenshots/voiceradar-settings-general.png)

**Quiet hours**: between the two times (a night running past midnight works), events are still **recorded** in the history, but nothing pops up. Turn on *Different hours on weekends* for separate Saturday and Sunday hours. *Action* chooses between **No notification** and a **Silent toast** (shown without sound).

**Focus mode** stops alerts while you are:

- playing a game (*Focus while I am playing*: Discord shows a game activity), and/or
- in a voice channel (*Focus while I am in a voice channel*).

*Action*, under the focus switches, works like the quiet hours action: no notification, or a silent toast.

**Ignore while on "Do Not Disturb"** holds alerts back while your Discord status is DND.

## Priority people

Mark a followed person as **Priority** (in their panel). Their alerts get through quiet hours, focus mode and Do Not Disturb. You can give them a colour that shows on their toasts.

A [squad](squads.md) can be **Priority** too (in its options): its alerts get through in the same way.

## Smart alerts

![Smart alerts, at the top right](../screenshots/voiceradar-settings.png)

- **Absence alert**: a warning when someone you follow regularly has not been in voice for a number of days (once per absence).
- **Activity summary**: an optional daily or weekly report. A short notification arrives with a *View summary* button (clicking the Windows notification opens it too), and the report shows the connections and time in voice compared with the previous period, the three most active people, the busiest channels and a chart of the peak hours (and days, for the weekly one). Past summaries stay in the history. *Preview* in the settings opens the report for the period so far.

![Weekly activity summary](../screenshots/voiceradar-summary.png)

Per channel you can also require a minimum number of people (*Min. people*), and per person restrict alerts to one channel (*Only in this voice channel*), and give a person, a channel or a squad its own hours (*Only at certain hours*); see [Following](following.md).

Next: [Activity](activity.md).
