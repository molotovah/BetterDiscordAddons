# Where each click leads

A map of the whole window. Every page is in the navigation on the left, and everything about a person, a channel or a squad is in one side panel. Nothing is sent and no account action is taken for you.

```
Radar button (top bar) ......... opens the window on the last page you used
|                                right-click: pause alerts for 1 hour, or resume
+- Search (Ctrl+K) ............. people, channels, squads, pages, settings, actions
+- Pause alerts ................ 30 min, 1 h, 3 h or until 8:00; the same button resumes
|
+- Live
|   +- Radar avatar ........... opens the person's panel
|   +- In voice now ........... Join / Join muted; the channel name opens its panel
|   |   +- Tell me when there is room ... on a full channel, one alert when a place opens
|   +- Missed alerts .......... Join if they are still there; Mark as seen empties the list
|   +- Next 12 hours .......... an avatar opens the person's panel
|
+- Following
|   +- Add box ................ adds a person or a voice channel, opens its panel
|   +- Filters ................ All / Squads / People / Channels
|   +- New squad, Import ...... creates a squad and opens its panel
|   +- Row .................... Alerts tab of the panel; the avatar opens the Profile tab
|       +- Chips, switch ...... turn alerts on or off without opening anything
|       +- Join or message .... the one action that makes sense now
|
+- Overview ................... rankings and records open the panel
+- Trends ..................... Days / Weeks / Months, people open the panel
+- Habits ..................... a card opens the panel
+- History .................... a row opens the person, squad or summary; Join while they are there
|
+- Settings ................... Notifications, Sounds, Quiet & focus, Smart alerts, Appearance, General
+- About ...................... Changelog, Support, Credits and license

Side panel
  Profile ...................... figures, private note, habits, last 14 days, company, latest events
  Alerts ....................... every option of this person, channel or squad, and Stop following

Alerts (toast / Windows notification)
  Join, Join muted ............. jumps to the channel
  Message ...................... opens the private conversation (alerts about one person only)
  View summary ................. opens the activity report

Discord right-click menus
  Member ....................... Join, Join muted | alerts, priority | squads | See their card
  Voice channel ................ Join muted, or tell me when there is room | alerts | squads | See its card
```

## Right-click menus

Right-click a person or a voice channel in Discord: everything is under one **VoiceRadar** line. The small text on that line already says where the person is (or how many people are in the channel) and whether you follow them.

The entries always come in the same order: **join**, **alerts**, **squads**, then the **card** with every other option. What does not apply is left out: no Join for someone who is not in voice, for example. *Priority* is greyed out until you follow the person.

Unticking both alerts stops following. If you had set a sound, a colour, hours or priority, these are kept and the line says *Alerts off*; use **Stop following** in the panel to remove them.

## Search

![Search](../screenshots/voiceradar-palette.png)

Press `Ctrl+K` in the window, or click **Search**. Type a part of a name, an ID, a setting or an action (*Join*, *Pause alerts*, *New squad*), move with the arrows and press `Enter`. A setting opens on its page and lights up for a moment.

## Keyboard

| Key | What it does |
| --- | --- |
| `Ctrl+K` | Search |
| `/` | Jump to the add box |
| `1` to `8` | Open a page, in the order of the navigation |
| `Enter` | Open the focused row |
| `Escape` | Close the top layer: menu, search, panel, then the window |
