# Following people and channels

The **Following** page lists everything you follow, one line each: where the person is or when they were last seen, the alert chips, and *Join* or a message icon. The chips above it (*All, Squads, People, Channels*) filter it, with a count on each.

## Add something

The big box at the top adds a person or a voice channel. It accepts:

- a **name**: display name or username for people, channel name for voice channels;
- a **part of an ID**, or a **full ID** (enable Discord's developer mode to copy IDs).

![Suggestions while typing "mi"](../screenshots/voiceradar-add.png)

Suggestions appear as you type, friends first, with an icon telling people and channels apart. Pick one with the mouse, or press **Enter** to take the first suggestion. A full ID is added directly.

## Search by name or ID everywhere

The same name-or-ID search is available in every place where you pick someone or somewhere:

| Where | What you can type |
| --- | --- |
| The top add box | A person or a voice channel |
| A squad's *Add a member* box | A person |
| A channel's user filter | A person |
| A person's *Only in this voice channel* | A voice channel |

The lists also have their own **Search by name or ID** box: *Following*, *Habits* and *History*. They filter what is already there. The Following list matches names, usernames, server names and IDs; History also matches the channel and server of an event.

![The Following list filtered by "raid"](../screenshots/voiceradar-search.png)

## Who is in voice

People in voice right now, with their Join buttons, are on the [Live](live.md) page. Click an avatar in Following to open that person's profile.

## A person

Click a person's row to open the **Alerts** tab of their panel:

![A person's options](../screenshots/voiceradar-person.png)

- **Connections / Disconnections**, also as chips on the row: which events alert you, across every voice channel.
- **Sound**: a custom sound for this person (with a Test button).
- **Only at certain hours**: alerts pop up between the two times only (a range running past midnight works). The history still records everything.
- **Only in this voice channel**: alert only when this person is in one chosen voice channel. Search it by name or ID; remove it with the cross.
- **Priority**: this person's alerts get through [quiet hours, focus mode and Do Not Disturb](quiet-and-focus.md#priority-people). 
- **Colour**: shown on their row and their toasts.
- **Notify once**: one alert on their next connection within 12 hours, whatever your other rules. Also in the user context menu.
- **Message**: opens your private conversation with this person. Nothing is sent: you write the message yourself.
- **Stop following**: asks for a second click.

## A voice channel

![A channel's options](../screenshots/voiceradar-channel.png)

- **Joins / Leaves**, also as chips on the row.
- **Min. people**: only alert when at least N people are connected.
- **Only at certain hours**: same as for a person.
- **Sound**: a custom sound for this channel.
- **Filter**: see below.

### Only some people in a channel

The **Filter** menu has three choices:

| Choice | Meaning |
| --- | --- |
| All users | Alert for everyone (default) |
| Only some users | Alert only for the people in the list |
| Everyone except some users | Alert for everyone but the people in the list |

Add people to the list with the name-or-ID box below the menu.

Next: [Squads](squads.md).
