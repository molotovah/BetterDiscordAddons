# Squads

A squad groups friends. Instead of one alert per person, you get **one alert when enough of them are together**, for example *"Raid crew: Okami, Pixel, Rook in Raid Room (3/4)"*.

## Create a squad

- Click **New squad** on the Radar page, or
- right-click a user → **VoiceRadar** → **New squad with this person**. Once you have squads, the **Squads** submenu lists them as tick boxes, to add or remove that person in one click.
- right-click a voice channel → **VoiceRadar** → **Add the N here to a squad** → pick a squad (or **New squad with these people**) to add everyone currently in that channel, except you and bots. Each squad shows how many people would be added.

## A squad row

![A squad's options](../screenshots/voiceradar-squad.png)

On the row you see the live state ("3/4 in Raid Room"), the **Join** button and a bell that turns its alerts on or off. When members are spread over several channels the row says so ("2 in Lounge · 1 in Chill").

When nobody is in voice but members play together, it says so too ("2/4 on Star Harbor").

Click the row to open its panel. The alerts come first, then the members, the name and the colour; a new squad asks for its members first:

| Option | What it does |
| --- | --- |
| **Name** | The squad's name, used in alerts |
| **Colour** | Colours the squad's toast and its row |
| **Alert from** | The number of members that must be together before you are alerted |
| **Notify when one is missing** | One alert when a single person is missing, see [One missing](#one-missing); off by default |
| **Notify when they play together** | One alert when that many members are on the same game, even outside voice; off by default, see [Game alerts](following.md#game-alerts) |
| **Count members** | *In the same channel* (default), or *on the same server*: the alert then names every channel and **Join** goes to the fullest one |
| **Priority** | Gets through a pause, quiet hours, focus mode and Do Not Disturb |
| **Only at certain hours** | Alerts between the two times only |
| **Sound** | A custom sound for this squad |
| **Members** | The people in the squad. Add by name or ID, or from your followed list; remove with the cross |

## Share a squad

Open a squad and press **Copy share code**. Send the code (a line starting with `VR1:`) to a friend in any chat. They press **Import**, next to *New squad* on the Radar page, paste it and press **Import**: they get the same members, name, colour and rules. The code holds no account information, only user IDs, and the importer checks everything it contains.

## How the count works

With *in the same channel*, three of your four squad members in the same voice channel triggers the alert (if *Alert from* is 3). With *on the same server*, members in different channels of one server count together.

You are not alerted again while the squad stays gathered; the alert comes back after the group has dropped below the threshold and reached it again.

## One missing

Turn on **Notify when one is missing** in the panel of a squad. When *Alert from* is 3 and two members are together, one alert says who is there and which other members are online. **Message** opens your private conversation with one of them: nothing is sent, you write the message yourself.

- The alert waits 20 seconds, in case the last person is already on their way.
- It comes once per gathering, and at most once every 30 minutes. It says nothing when a complete squad loses someone.
- Members on *Do Not Disturb*, invisible or offline are not suggested. Up to two people have a button: online first, then idle, then those in another voice channel.
- A pause, quiet hours, focus mode, *Only at certain hours* and *Priority* work as for the other alerts.

## Best times

The panel shows up to three moments of the week, one per day, when enough members (*Alert from*) are usually in voice around the same time, with how likely that is. It comes from the [habits](activity.md) already learned for each member, on your PC only, and does not know which channel they were in. Nothing shows until enough members have been seen at least 5 times.

Next: [Notifications](notifications.md).
