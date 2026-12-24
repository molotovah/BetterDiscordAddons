# Following people and channels

Everything you follow is in the list of the [Radar](live.md) page.

## Add something

Press **Follow someone**, `/` or `Ctrl+K`: one search for people and voice channels, followed or not. It accepts:

- a **name**: display name or username for people, channel name for voice channels;
- a **part of an ID**, or a **full ID** (enable Discord's developer mode to copy IDs).

![Search with a Follow button on what is not followed yet](../screenshots/voiceradar-add.png)

What you already follow comes first, the rest is under *Not followed yet*. **Follow** starts following at once and shows the panel; a click on the line, or **Enter**, shows the panel without following. The full ID of someone Discord has not met yet can be followed too.

## Search by name or ID everywhere

The same name-or-ID search is available in every place where you pick someone or somewhere:

| Where | What you can type |
| --- | --- |
| The search (`Ctrl+K` or `/`) | A person or a voice channel |
| A squad's *Add a member* box | A person |
| A channel's user filter | A person |
| A person's *Only in this voice channel* | A voice channel |

The history of the *Activity* page also has its own **Search by name or ID** box. It filters what is already there, and also matches the channel and server of an event.

## A person

Click a person's line. The first four switches are always visible, the others are under **More options**, with the number of options in use:

![A person's options](../screenshots/voiceradar-person.png)

- **Notify on join / Notify on leave**: which events alert you, across every voice channel. The bell on the line is the arrival alert.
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

- **Notify on joins / Notify on leaves**. The bell on the line is the arrival alert.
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
