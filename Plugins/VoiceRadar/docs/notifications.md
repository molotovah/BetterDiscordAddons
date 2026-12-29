# Notifications

## Two styles, or both

In *Settings → Notifications* choose **In Discord**, **Windows** or **Both**.

![Notification settings](../screenshots/voiceradar-settings.png)

- **In Discord** shows a toast in the corner of the app, with **Join** and **Join muted** buttons, an **eye** that [shows the channel](#is-it-worth-going) without joining it, and a **Message** icon when the alert is about one person (it opens the private conversation and sends nothing).
- **Windows** shows a native notification. Clicking it opens the channel **without** joining it (a web notification cannot carry buttons).

The toast never connects you by itself: you join only when you press the button.

![Toasts](../screenshots/voiceradar-toast.png)

Toasts sit in the corner you choose (*Toast position*), four at most. A thin bar shows the time left; it stops while you point at the toast or reach it with the keyboard.

## Is it worth going?

An alert says who is already in the channel, so you can decide without leaving what you are reading:

- **With Juno, Pixel and Rook**: the people you follow come first, bots are left out. Point at the line to read the full list.
- **Nobody else for now**: the person is on their own.
- **No longer there**: they left since the alert.

The line follows who comes and goes while the toast is on screen.

The **eye** shows the channel in Discord without joining it. The toast then stays, with no time limit, so that you can still press **Join**. It goes away when you join, when you close it, or when the channel empties.

## Join and Join muted

- **Join** connects you to the channel.
- **Join muted** connects you with your microphone already muted.

Leave alerts have no Join button, and neither do alerts about the channel you are already in.

## What a toast shows

Every toast has the same layout:

- the avatar of the person, a group of avatars for several people, or an icon for a notice;
- **what happened**, with a green dot for an arrival, a red one for a departure and the accent colour for a notice. A squad shows its name and how many members are there, a star marks a priority alert;
- **who**: point at the names to read the full list;
- **the game**, when the people who joined are playing;
- **where**: the channel, the server and, when the channel has a limit, how many places are taken. A game alert shows it, and **Join**, only when everyone in it is in the same voice channel;
- **who else is there**, except on a departure.

`Escape` closes the toast that has the keyboard focus.

## Join shortcut

A keyboard shortcut joins the latest alert from anywhere in Discord. The default is `Ctrl+Shift+J`. Change it in *Settings → Notifications → Join shortcut*, line *Keys*: click the box, then press the new keys. The shortcut only works for alerts of the last 30 minutes.

## Sounds

- **Play a sound**: master switch.
- **Sound source**: a Discord sound, or a **built-in beep** (use it if the Discord sound stays silent).
- **Join sound / Leave sound**: different sounds for connections and disconnections, each with a **Test** button.
- **Volume**: one slider for all alerts.

Any followed person, channel or squad can have its own sound in its row.

## Smart muting

- **Ignore my current voice channel** (*Settings → Quiet & focus*): no alert for the channel you are already in.
- **Ignore while on "Do Not Disturb"** (*Settings → Quiet & focus*): nothing pops up while your status is DND (except [priority people](quiet-and-focus.md#priority-people)).

Next: [Quiet hours, focus and anti-spam](quiet-and-focus.md).
