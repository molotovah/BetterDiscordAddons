# Live: the radar and the side panel

The first page answers two questions: who is in voice now, and who is about to be.

![Live](../screenshots/voiceradar-live.png)

## The radar

You are in the centre. The distance from you is time:

- **First ring**, green outline: followed people and squad members in voice right now.
- **Second ring**: people who usually arrive within 2 hours.
- **Outer ring**, dimmed: people who usually arrive within 12 hours.

When a ring is full, a **+N** disc stands for the others: point at it to read their names.

Point at an avatar to read where the person is, or at what time they are expected and how likely it is. Click it to open their panel. Forecasts come from [Habits](activity.md#habits) and need 5 observed joins per person.

## In voice now

One card per active channel: the server, how many people are inside, since when, the people you follow and how many others are there. **Join** and **Join muted** connect you; if you are already there, the card says so. Followed channels show up even when nobody you follow is inside.

Click **+3 others** to see who they are. The list opens inside the card, followed people first, then everyone else in alphabetical order. It scrolls in place, and channels with more than 12 people get a search by name. Click a person to open their panel, where you can follow them.

![Everyone in a crowded channel](../screenshots/voiceradar-live-people.png)

When a channel has a user limit and is **full**, *Tell me when there is room* sends one alert as soon as a place opens, within the next two hours.

## Missed alerts

Whatever was held back by a pause, quiet hours, focus mode or Do Not Disturb is listed here with the reason, and a **Join** button while the person is still in that channel. **Mark as seen** empties the list; the events stay in the history. See [Pause and recap](quiet-and-focus.md#pause-and-recap).

## Next 12 hours

A timeline with one column per hour. Each person stands once, at the hour they usually arrive.

## The side panel

![A person's panel](../screenshots/voiceradar-card.png)

Click an avatar anywhere, or right-click a person in Discord and choose **VoiceRadar** → **See their card**. Channels and squads have the same panel. It has two tabs.

**Profile** gathers what the plugin knows about a person:

- where they are now, or when they were last seen, with Join, Join muted and Message;
- joins, time in voice, average session and time with you;
- a **private note**, kept on your PC and never sent;
- when they usually connect, with the weekday and hour map, and their last 14 days;
- good to know: favourite channel, days in a row, why a time is expected, more or less active, where you usually meet;
- who they are **often with**: followed people already in the channel when they join, or the other way round (counted from version 0.33.0 on);
- their latest events.

**Alerts** holds every option, see [Following](following.md#a-person).

`Escape` closes the panel, then the window.

Next: [Following people and channels](following.md).
