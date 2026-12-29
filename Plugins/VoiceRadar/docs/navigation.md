# Where each click leads

A map of the whole window. Every page is in the navigation on the left, and everything about a person, a channel or a squad is in one side panel. Nothing is sent and no account action is taken for you.

```
Radar button (top bar) ......... opens the window on the last page you used
|                                pointing at it: who is in voice, Join, pause, missed alerts
|                                right-click: pause alerts for 1 hour, or resume
|                                red dot: an update is available
+- Search (Ctrl+K) ............. people, channels, squads, pages, settings, actions
+- Pause alerts ................ 30 min, 1 h, 3 h or until 8:00; the same button resumes
+- Update to vX ................ only when there is one: opens What's new
|
+- Radar
|   +- Follow someone ......... opens the search, with a Follow button on each result
|   +- Filters ................ All / Squads / People / Channels
|   +- Line ................... shows the panel beside the list; the same line again closes it
|   |   +- Bell ............... arrival alert on or off without opening anything
|   |   +- Join or message .... the one action that makes sense now
|   +- In voice now ........... Join / Join muted; the eye shows the channel without joining; its name shows its panel
|   |   +- Tell me when there is room ... on a full channel, one alert when a place opens
|   +- In a game .............. who plays without being in voice; a click shows their panel
|   +- Missed alerts .......... Join if they are still there; Mark as seen empties the list
|   +- New squad, Import ...... creates a squad and shows its panel
|   +- Radar, next 12 hours ... an avatar shows the person's panel
|
+- Activity
|   +- 7 days / 30 days / All .. applies to the figures, the chart and the ranking
|   +- Joins / Duration / With you .. same
|   +- Ranking, records ........ a row shows the panel in the right column
|   +- When they come .......... a box, a day or a time shows who comes; a person shows their panel
|   +- History ................. right column: search, filters, Join while they are there
|
+- Settings ................... one page: Notifications, Smart alerts, Sounds, Appearance, Quiet & focus, Data, Title bar, About
|   +- About .................. look for updates, install them automatically; Guided tour; Report a problem and Credits open in the side panel
+- Guided tour ................ the essentials in one minute, on the real screens
+- What's new ................. update available and its button; every new feature by version; contents, topics and search; a line opens the page it is about
+- Support .................... Patreon or PayPal

Side panel (right column of Radar and Activity, over the page elsewhere)
  Join, Join muted, View ....... View shows the channel in Discord without joining it
  Alerts ....................... the everyday switches, game and live alerts included, then More options
  Figures and habits ........... private note, habits, last 14 days, company, latest events
  Stop following ............... at the bottom, asks for a second click

Alerts (toast / Windows notification)
  Join, Join muted ............. jumps to the channel
  Eye .......................... shows the channel without joining it; the toast stays
  Message ...................... opens the private conversation (alerts about one person only)
  View ......................... shows the channel without joining it (live alerts only)
  View summary ................. opens the activity report

Discord right-click menus
  Member ....................... Join, Join muted, View | alerts | squads | See their card
  Voice channel ................ Join muted, or tell me when there is room; View | alerts | squads | See its card
```

## Right-click menus

Right-click a person or a voice channel in Discord: everything is under one **VoiceRadar** line. The small text on that line already says where the person is (or how many people are in the channel) and whether you follow them.

The entries always come in the same order: **join**, **alerts**, **squads**, then the **card** with every other option. What does not apply is left out: no Join for someone who is not in voice, for example. **View** shows the voice channel in Discord without joining it, which a click on the channel cannot do. *Priority* is in the panel.

Unticking both alerts stops following. If you had set a sound, a colour, hours or priority, these are kept and the line says *Alerts off*; use **Stop following** in the panel to remove them.

## Search

![Search](../screenshots/voiceradar-palette.png)

Press `Ctrl+K` in the window, or click **Search**. It is the only search box you need: people and channels you do not follow yet have a **Follow** button. Type a part of a name, an ID, a setting or an action (*Join*, *View*, *Pause alerts*, *New squad*), move with the arrows and press `Enter`. A setting opens the Settings page at the right place and lights up for a moment.

## Keyboard

| Key | What it does |
| --- | --- |
| `Ctrl+K` | Search |
| `/` | Search, same as `Ctrl+K` |
| `1` to `3` | Open a page, in the order of the navigation |
| `Down` | On the radar icon: open the preview |
| `Enter` | Open the focused row |
| `Left`, `Right` | In the guided tour: previous or next step |
| `Up`, `Down` | In the contents of What's new: previous or next version |
| `Escape` | Close the top layer: guided tour, menu, search, panel, then the window |
