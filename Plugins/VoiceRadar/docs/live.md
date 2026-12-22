# Live: the radar and a person's card

The first tab answers two questions: who is in voice now, and who is about to be.

![Live](../screenshots/voiceradar-live.png)

## The radar

You are in the centre. The distance from you is time:

- **First ring**, green outline: followed people and squad members in voice right now.
- **Second ring**: people who usually arrive within 2 hours.
- **Outer ring**, dimmed: people who usually arrive within 12 hours.

Point at an avatar to read where the person is, or at what time they are expected and how likely it is. Click it to open their card. Forecasts come from [Habits](activity.md#habits) and need 5 observed joins per person.

## In voice now

One card per active channel: the server, how many people are inside, since when, the people you follow and how many others are there. **Join** and **Join muted** connect you; if you are already there, the card says so. Followed channels show up even when nobody you follow is inside.

## Missed alerts

Whatever was held back by a pause, quiet hours, focus mode or Do Not Disturb is listed here with the reason, and a **Join** button while the person is still in that channel. **Mark as seen** empties the list; the events stay in the history. See [Pause and recap](quiet-and-focus.md#pause-and-recap).

## Next 12 hours

A timeline with one column per hour. Each person stands once, at the hour they usually arrive.

## A person's card

![A person's card](../screenshots/voiceradar-card.png)

Click an avatar in Live, Following, Habits or History, or right-click a person you follow in Discord and choose **See their card**. It gathers what the plugin knows about them:

- where they are now, or when they were last seen;
- Join, Join muted, Message, the alert switches and a shortcut to their alert settings;
- joins, time in voice, average session and time with you;
- when they usually connect, with the weekday and hour map;
- their last 14 days, day by day;
- who they are **often with**: followed people already in the channel when they join, or the other way round (counted from version 0.33.0 on);
- their latest events.

`Escape` closes the card, then the window.

Next: [Following people and channels](following.md).
