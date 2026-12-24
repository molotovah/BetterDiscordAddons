# Activity: figures, chart, ranking and history

The **Activity** page answers "what happened": figures on the left, the latest events on the right. Everything is computed on your PC from the events your rules matched, and is stored locally.

![Activity](../screenshots/voiceradar-activity.png)

A row with an arrow at its end opens what it is about: the [panel](live.md#the-side-panel) of a person, a channel or a squad, or a summary. The panel takes the place of the history; close it, or click the same row again, to get the history back.

## Period and metric

Two switches at the top apply to the figures, the chart and the ranking:

- **7 days**, **30 days** or **All**.
- **Joins**, **Duration** or **With you**: how long each person spent in voice while you were in the same channel, and the channels where you meet.

![The last 30 days by duration](../screenshots/voiceradar-trends.png)

- **Figures**: joins, time in voice and people. With 7 or 30 days, a chip compares them with the 7 or 30 days before: green when it went up, red when it went down. It shows only when the whole period before is on record, otherwise everyone would look more active. *All* adds the average session.
- **Chart**: the last 14 days for *7 days* (the period in full colour, the one before dimmed), the last 30 days, or the whole record by week, then by month once it is longer than 26 weeks. The dashed line is the average, given in the title. The bar still running is hatched, so a short bar does not read as a drop.
- **Most active people**: the first five, then *Show all*. The chip next to a figure is the change since the period before. In a narrow window the two rankings stand one under the other.
- **Busiest channels**: the same ranking for the voice channels. With **With you**, the two lists are the time spent with each person and the channels where you meet.

The daily record starts with version 0.30.0 and is kept for up to a year. Channels and time with you joined it in version 0.43.0: until they cover the period, the line under the switches gives the day they start from, and their changes show once the period before is covered too. *All* counts from the day the statistics started; to start again from today, use *Settings → Data*.

## The whole record

Below the ranking, whatever the period:

![When they come, best times, your time and records](../screenshots/voiceradar-rhythm.png)

- **When they come**: a table of the week, one line per day and one column per 3 hours. The figure in a box is how many times the people you follow came into voice then; the stronger the colour, the busier. *Total* adds up the line, today is in bold and the dashed box is now.
  - Click a **box**, a **day** or a **time** to see who came, how often and around what hour. The busiest box is open at first.
  - Click a person to open their panel. With the keyboard, move with the arrows and press `Enter`.
  - It counts what the plugin has learned about habits. With learning off and nothing learned, it uses the joins of the history.
- **Best times to find people**: up to three weekday and hour slots where several followed people are usually in voice together.
- **Your voice time**: your own time in voice over the last 14 days, counted from version 0.34.0 on.
- **Records**: the longest session (from version 0.34.0 on), the busiest day and the longest run of days in a row still going.

## History

The latest events that matched your rules, kept even when an alert was muted by quiet hours or focus mode. In a window too narrow for the right column, the history is at the end of the page.

![History filtered by "raid"](../screenshots/voiceradar-history.png)

- Events are grouped by day (*Today*, *Yesterday*, then the date) with a count per day, 20 at a time: *Show N more* loads the next ones.
- Filter by **Joins**, **Leaves** or **Other** (summaries, absences), and search by person, channel, server or ID.
- **Join** shows only while someone of the event is still in that channel, once per channel. Each leave shows the session length.
- To empty the list, use *Settings → Data*.

## Habits

VoiceRadar learns when your followed people and squad members usually join voice. It only learns while Discord is open, and nothing leaves your PC. What it learned about a person is in their panel:

![Habits in the panel of a person](../screenshots/voiceradar-habits.png)

- **When they connect**: a one-line summary ("Usually 19-22h, mostly Fri, Sat"), the next likely connection and the **weekday × hour map**.
- Why a time is expected (*Fri 21:00: present 5 weeks out of 7*).
- **More active** or **Less active** compares the last 14 days with the 14 before, so it needs a month of data.
- A person needs **5 observed joins** before the model gives a forecast; until then the panel says how many were seen.

Elsewhere:

- Who is expected soon is on the [Radar](live.md) page. **Later than usual** appears there on the line of someone who is normally in voice around now and has not shown up yet.
- **Flag unusual times** (in *Settings → Smart alerts*) puts an *unusual* badge on a join that happens at a rare time. **Learn habits**, at the same place, turns learning on or off.
- People you stopped following keep their habits, in case you follow them again, but are left out of every chart and forecast. *Settings → Data → No longer followed* forgets one person or all of them. The *Erase habits* line above it clears the whole model.

Next: [Settings, what's new, backup and updates](settings-and-data.md).
