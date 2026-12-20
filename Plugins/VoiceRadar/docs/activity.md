# Activity: statistics, trends, habits and history

The **Activity** tab has four views: *Overview*, *Trends*, *Habits* and *History*. Everything is computed on your PC from the events your rules matched, and is stored locally.

## Overview

![Statistics](../screenshots/voiceradar-activity.png)

- Four figures: **joins** (hover for the number of leaves), **time in voice**, **average session** and **people**.
- **Most active people** and **busiest channels**, ranked by *Joins* or by *Duration* (switch at the top right).
- Click a person to see what the ranking does not show. Under *Most active people*: share of all joins, time in voice, average session, favourite channel (from the stored history) and last seen. Under *Time with you*: the share of their voice time and of your shared time, the average shared session and the channel where you meet most (these two are counted from version 0.25.0 on). *See habits* opens their card in the Habits view and *Message* opens your conversation with them.
- **Time with you**: how long each person spent in voice while you were in the same channel, in two columns read top to bottom.
- **Reset** starts the counting again from today.

![A person opened in each ranking](../screenshots/voiceradar-activity-person.png)

### Weekly rhythm

![Weekly rhythm](../screenshots/voiceradar-rhythm.png)

One chart answers "when does it happen": a weekday × hour map of every followed person (from the learned habits), joins per hour above it and per day on its right. The title names the busiest slot, the brightest bars mark the peak hour and day, today is in bold and the current hour is outlined. The legend at the bottom reads from *Less* to *More*.

## Trends

![Trends](../screenshots/voiceradar-trends.png)

A long-term record, kept for up to a year (one small entry per day, only on your PC). It starts when you update to 0.30.0, so give it a few days.

- Switch between **Days**, **Weeks** and **Months**. *Days* shows the last 14 days and compares the last 7 with the 7 before; a record younger than three weeks opens on it.
- *Weeks* and *Months* show the last twelve, and compare the current period with the **same stretch of the one before** (so a half-finished week is not unfairly compared with a full one).
- Three figures (joins, time in voice, people) carry a chip: green when it went up, red when it went down. Hover it to see what it is compared with.
- The chart switches between **Joins** and **Duration**. A dashed line shows the average, and the period still running is hatched so a short bar does not read as a drop.
- **More active** and **Less active** list the people whose joins changed the most. Click a person to open their habits.

## Habits

![Habits](../screenshots/voiceradar-habits.png)

VoiceRadar learns when your followed people and squad members usually join voice. It only learns while Discord is open, and nothing leaves your PC.

- **Now and soon** shows who is in voice right now (where, and for how long) with a **Join** button, then who is expected in the next two hours with a message icon.
- **Best times to find people** lists up to three weekday and hour slots where several followed people are usually in voice together.
- Each person has a card: last seen ("Seen 3 h ago"), the next likely connection ("Likely: today around 21:00") and, on click, a one-line summary ("Usually 19-22h, mostly Fri, Sat") with the **weekday × hour heatmap**.
- Each card explains itself: open it to see why a time is expected (*Fri 21:00: present 5 weeks out of 7*).
- **Later than usual** appears when someone is normally in voice around now and has not shown up yet, with the hour they were expected.
- **More active** or **Less active** compares the last 14 days with the 14 before (from the Trends record, so it needs a month of data).
- Cards are sorted: in voice first, then expected, then most recently seen.
- **Flag unusual times** puts an *unusual* badge on a join that happens at a rare time.
- A person needs **5 observed joins** before the model gives a forecast; until then the person sits in the folded **Not enough data yet** list, with the last time they were seen.
- **Learn habits** and **Reset habits** control or clear the model.

![People without enough data are folded](../screenshots/voiceradar-habits-few.png)
- **No longer followed**: people you stopped following keep their learned habits (they come back if you follow them again) but are left out of every chart and forecast. This folded list lets you forget one person or clear them all.

## History

![History](../screenshots/voiceradar-history.png)

The latest events that matched your rules, kept even when an alert was muted by quiet hours or focus mode.

- Events are grouped by day (*Today*, *Yesterday*, then the date) with a count per day, 20 at a time: *Show more* loads the next ones.
- Filter by **Joins**, **Leaves** or **Other** (summaries, absences), and search by person, channel, server or ID.
- Each row has only the actions that make sense for it: **Join** on a join, **See summary** on a summary, and a message icon that opens the conversation with the person. Each leave shows the session length.
- **Clear** asks for a second click within 5 seconds.

Next: [Settings, backup and updates](settings-and-data.md).
