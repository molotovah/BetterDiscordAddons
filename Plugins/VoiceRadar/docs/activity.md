# Activity: statistics, trends, habits and history

The **Activity** part of the navigation has four pages: *Overview*, *Trends*, *Habits* and *History*. Everything is computed on your PC from the events your rules matched, and is stored locally.

A row with an arrow at its end opens what it is about: the [panel](live.md#the-side-panel) of a person, a channel or a squad, or a summary. That is its only click; messaging and every option are in the panel.

## Overview

![Statistics](../screenshots/voiceradar-activity.png)

- Four figures: **joins** (hover for the number of leaves), **time in voice**, **average session** and **people**.
- **Most active people** and **busiest channels**, ranked by *Joins* or by *Duration* (switch at the top right).
- The same switch has **With you**: how long each person spent in voice while you were in the same channel, and the channels where you meet. A channel adds up the time shared with each person.
- **Your voice time**: your own time in voice over the last 14 days, counted from version 0.34.0 on.
- **Records**: the longest session (from version 0.34.0 on), the busiest day and the longest run of days in a row still going.
- To start the counting again from today, use *Settings → General → Erase data*.

### Weekly rhythm

![Weekly rhythm](../screenshots/voiceradar-rhythm.png)

One chart answers "when does it happen": a weekday × hour map of every followed person (from the learned habits), joins per hour above it and per day on its right. The title names the busiest slot, the brightest bars mark the peak hour and day, today is in bold and the current hour is outlined. The legend at the bottom reads from *Less* to *More*.

## Trends

![Trends](../screenshots/voiceradar-trends.png)

A long-term record, kept for up to a year (one small entry per day, only on your PC). It starts when you update to 0.30.0, so give it a few days.

- Switch between **Days**, **Weeks** and **Months**. *Days* shows the last 14 days and compares the last 7 with the 7 before; a record younger than three weeks opens on it.
- *Weeks* and *Months* show the last twelve, and compare the current period with the **same stretch of the one before** (so a half-finished week is not unfairly compared with a full one).
- Three figures (joins, time in voice, people) carry a chip: green when it went up, red when it went down. Hover it to see what it is compared with.
- **Joins** or **Duration** applies to the chart and to the lists below it. A dashed line shows the average, and the period still running is hatched so a short bar does not read as a drop.
- **More active** and **Less active** list the people who changed the most.

## Habits

![Habits](../screenshots/voiceradar-habits.png)

VoiceRadar learns when your followed people and squad members usually join voice. It only learns while Discord is open, and nothing leaves your PC.

- Who is in voice now and who is expected soon is in the [Radar](live.md) page.
- **Best times to find people** lists up to three weekday and hour slots where several followed people are usually in voice together.
- Each person has a card: last seen ("Seen 3 h ago"), the next likely connection ("Likely: today around 21:00") and a one-line summary ("Usually 19-22h, mostly Fri, Sat"). Click it to open the [panel](live.md#the-side-panel) with the **weekday × hour heatmap**.
- The panel explains why a time is expected (*Fri 21:00: present 5 weeks out of 7*).
- **Later than usual** appears when someone is normally in voice around now and has not shown up yet, with the hour they were expected.
- **More active** or **Less active** compares the last 14 days with the 14 before (from the Trends record, so it needs a month of data).
- Cards are sorted: in voice first, then expected, then most recently seen.
- **Flag unusual times** (in *Settings → Smart alerts*) puts an *unusual* badge on a join that happens at a rare time.
- A person needs **5 observed joins** before the model gives a forecast; until then the person sits in the folded **Not enough data yet** list, with the last time they were seen.
- **Learn habits**, in *Settings → Smart alerts*, turns learning on or off. *Settings → General → Erase data* clears the model.

![People without enough data are folded](../screenshots/voiceradar-habits-few.png)
- **No longer followed**: people you stopped following keep their learned habits (they come back if you follow them again) but are left out of every chart and forecast. This folded list lets you forget one person or clear them all.

## History

![History](../screenshots/voiceradar-history.png)

The latest events that matched your rules, kept even when an alert was muted by quiet hours or focus mode.

- Events are grouped by day (*Today*, *Yesterday*, then the date) with a count per day, 20 at a time: *Show more* loads the next ones.
- Filter by **Joins**, **Leaves** or **Other** (summaries, absences), and search by person, channel, server or ID.
- Click a row to open the person, the squad or the summary. **Join** shows only while someone of the event is still in that channel, once per channel. Each leave shows the session length.
- To empty the list, use *Settings → General → Erase data*.

Next: [Settings, backup and updates](settings-and-data.md).
