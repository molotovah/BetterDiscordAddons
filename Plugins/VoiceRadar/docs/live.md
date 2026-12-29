# Radar: the list, the radar and the side panel

The first page answers two questions: who is in voice now, and who is about to be. It also holds everyone and everything you follow.

![The Radar page](../screenshots/voiceradar-live.png)

## The list

From top to bottom: who is **in voice now**, your **missed alerts**, who is **expected within 12 hours** with the usual hour and how likely it is, your **squads**, the people who are **not in voice**, and the **channels** you follow. The chips above it (*All, Squads, People, Channels*) filter it, with a count on each. With *All*, a long block shows its first 8 lines, then *Show all*.

- **Click a line** to show its panel on the right. Click another line to switch, click the same one again to go back to the radar.
- The **bell** turns the arrival alert on or off without opening anything.
- **Join** and **Message** are on the line when they make sense.

## The radar

It stands on the right while nobody is selected. You are in the centre. The distance from you is time:

- **First ring**, green outline: followed people and squad members in voice right now.
- **Second ring**: people who usually arrive within 2 hours.
- **Outer ring**, dimmed: people who usually arrive within 12 hours.

When a ring is full, a **+N** disc stands for the others: point at it to read their names.

Point at an avatar to read where the person is, or at what time they are expected and how likely it is. Click it to open their panel. Forecasts come from [Habits](activity.md#habits) and need 5 observed joins per person.

## In voice now

One card per active channel: the server, how many people are inside, since when, then one line for each person you follow. **Join** and **Join muted** connect you; if you are already there, the card says so. The **eye** (*View*) closes the window and shows the channel in Discord **without joining it**: you see who is there, and a call you are in goes on. Followed channels show up even when nobody you follow is inside.

The line of a person also says whether they are really available:

- **Live**, in red: they share their screen. See [Live alerts](following.md#live-alerts) to be told when it starts.
- **muted** or **deafened**: they may not hear or answer you.
- **in the AFK channel**: the one the server sets aside for people who are away.
- **nobody else for 25 min**: they have been on their own for 10 minutes or more. The time is left out when it started before Discord was opened.

This is what Discord shows right now; none of it is recorded.

Click **+3 others** to see who they are. The list opens inside the card, followed people first, then everyone else in alphabetical order. It scrolls in place, and channels with more than 12 people get a search by name. Click a person to open their panel, where you can follow them.

![Everyone in a crowded channel](../screenshots/voiceradar-live-people.png)

When a channel has a user limit and is **full**, *Tell me when there is room* sends one alert as soon as a place opens, within the next two hours.

## In a game

Followed people and squad members who play without being in voice, those on the same game together, with the game and since when. For someone in voice, the game is written on their line. It comes from what Discord shows on their profile: nothing appears for someone invisible or who hides their activity. Music, streams and custom statuses are left out, and games are not recorded.

To be told when someone starts to play, see [Game alerts](following.md#game-alerts).

## Missed alerts

Whatever was held back by a pause, quiet hours, focus mode or Do Not Disturb is listed here with the reason, and a **Join** button while the person is still in that channel. **Mark as seen** empties the list; the events stay in the history. See [Pause and recap](quiet-and-focus.md#pause-and-recap).

## Next 12 hours

Under the radar, a timeline with one column per hour. Each person stands once, at the hour they usually arrive.

## The side panel

![A person's panel](../screenshots/voiceradar-card.png)

Click a line of the list, an avatar anywhere, or right-click a person in Discord and choose **VoiceRadar** → **See their card**. Channels and squads have the same panel. On Radar and [Activity](activity.md) it stays in the right column; on the other pages, and in a narrow window, it slides over the page.

Everything is on one page, from the most to the least used:

- where they are now, or when they were last seen, with Join, Join muted, View and Message;
- the game they play, if any;
- the **alerts**, with the less common choices under *More options*, see [Following](following.md#a-person);
- joins, time in voice, average session and time with you;
- a **private note**, kept on your PC and never sent;
- when they usually connect, with the weekday and hour map, and their last 14 days;
- good to know: favourite channel, days in a row, why a time is expected, more or less active, where you usually meet;
- who they are **often with**: followed people already in the channel when they join, or the other way round (counted from version 0.33.0 on);
- their latest events.

`Escape` closes the panel, then the window.

## Preview

<a id="preview"></a>

![Preview under the radar icon](../screenshots/voiceradar-peek.png)

Point at the **radar icon** in the title bar: a small preview opens, without the window.

- The channels where people you follow are, the fullest first, with **Join**. *Full* replaces the button when there is no place left, and *You are here* marks your own channel. Up to four channels, then **Show all**.
- The game, under the channel, and the people **in a game** without being in voice (the most played game).
- **Next**: the person expected first, from their habits.
- **Pause for 1 h**, or **Resume alerts** while they are paused, and **Missed alerts** when there are some.

With the keyboard, focus the icon and press the `Down` arrow; `Escape` closes the preview. Turn it off in *Settings → Title bar → Preview on hover*.

Next: [Following people and channels](following.md).
