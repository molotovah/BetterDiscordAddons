# Where each click leads

A map of the whole window. Five tabs, never more than two levels deep, and every click either opens something in place or takes you to a Discord screen. Nothing is sent and no account action is taken for you.

```
Radar button (top bar) ......... opens the window on the last tab you used
|                                right-click: pause alerts for 1 hour, or resume
+- Pause alerts ................ 30 min, 1 h, 3 h or until 8:00; the same button resumes
|
+- Live
|   +- Radar avatar ........... opens the person's card
|   +- In voice now ........... Join / Join muted: jumps to the channel in Discord
|   +- Expected soon .......... message icon: opens the private conversation
|   +- Missed alerts .......... Join if they are still there; Mark as seen empties the list
|   +- Next 12 hours .......... an avatar opens the person's card
|
+- Following
|   +- Add box ................ adds a person or a voice channel, opens its row
|   +- Filters ................ All / Squads / People / Channels (and a search when the list is long)
|   +- New squad .............. creates a squad and opens its row
|   +- Import squad ........... opens a box: paste a share code, Import creates the squad
|   +- Row (click) ............ unfolds its settings in place; click again to fold
|   |   +- Message icon ....... opens the private conversation in Discord
|   |   +- See habits ......... (person) goes to Habits with that person opened
|   |   +- Switch (squads) .... turns the whole squad on or off
|   |   +- Copy share code .... (squad) puts its code in the clipboard
|   |   +- Alert chips ........ Connections / Disconnections for this row
|   |   +- Remove ............. removes a person or channel at once; a squad asks to confirm
|   +- Show all N ............. a group shows 6 cards; this opens the rest
|
+- Activity
|   +- Overview
|   |   +- Person (click) ..... facts that the ranking does not show
|   |   |   +- See habits ..... goes to Habits with that person opened
|   |   +- Reset .............. restarts the statistics
|   +- Trends ................. Weeks / Months switch, nothing else to click
|   +- Habits
|   |   +- Person (click) ..... weekday and hour map
|   |   +- Open in Following .. (followed person) goes to Following with the row opened
|   |   +- Remove (former) .... forgets a person you no longer follow
|   |   +- Reset habits ....... forgets what was learned
|   +- History
|       +- Join ............... on a join entry, same as the alert button
|       +- View summary ....... on a summary entry, opens the report
|       +- Clear history ...... empties the list
|
+- Settings ..................... five categories in a left rail: one page each
|
+- About
    +- Changelog ................ Older / Newer buttons, version picker
    +- Support .................. Patreon or PayPal
    +- Credits and license

Person card (any avatar, or right-click > See their card)
  Join, Join muted, Message .... same as everywhere
  Alert settings ............... goes to Following with the row opened
  Often with ................... opens that person's card

Alerts (toast / Windows notification)
  Join, Join muted ............. jumps to the channel
  Message ...................... opens the private conversation (alerts about one person only)
  View summary ................. opens Activity for the activity report

Discord right-click menus
  Member ....................... one VoiceRadar entry: follow, priority, new squad, open in VoiceRadar
  Voice channel ................ one VoiceRadar entry: follow, add everyone in it to a squad
```

## Rules the map follows

- **One place for each thing.** Live is for now and soon; Following is for who you follow; Activity is for what happened; Settings is for how alerts behave.
- **Open in place.** A click on a row unfolds it where it is; it never replaces the page.
- **Two-way links between tabs.** A person is reachable from Following, Overview and Habits: *See habits* leads to Habits, *Open in Following* leads back to the row. The summary notification leads to Activity. Every link lands on the item you came from, opened.
- **Checked by clicking.** Every button of every view was clicked in the real app: no error, no dead button, no tab left half-drawn.
- **Long lists stay short.** Groups show six cards, secondary lists are folded, and a search appears when there is enough to search.
