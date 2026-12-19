# Activity: statistics, trends, habits and history

The **Activity** tab has three views: *Overview*, *Habits* and *History*. Everything is computed on your PC from the events your rules matched, and is stored locally.

## Overview

![Statistics](../screenshots/voiceradar-activity.png)

- Totals: **joins**, **time in voice** and **people**, with the number of leaves and the average session.
- **Most active people** and **busiest channels**, ranked by *Joins* or by *Duration*.
- Click a person to see what the ranking does not show. Under *Most active people*: share of all joins, time in voice, average session, favourite channel (from the stored history) and last seen. Under *Time with you*: the share of their voice time and of your shared time, the average shared session and the channel where you meet most (these two are counted from version 0.25.0 on). *See habits* opens their card in the Habits view.
- **Time with you**: how long each person spent in voice while you were in the same channel.
- **Joins by hour** of the day (the peak hour is highlighted) and **by day of the week**.
- **Reset** starts the counting again from today.

![A person opened in each ranking](../screenshots/voiceradar-activity-person.png)

## Trends

![Trends](../screenshots/voiceradar-trends.png)

A long-term record, kept for up to a year (one small entry per day, only on your PC). It starts when you update to 0.30.0, so give it a few days.

- Switch between **Weeks** and **Months**: the last twelve of each, with joins as bars and the current period highlighted.
- Three figures compare the current period with the **same stretch of the one before** (so a half-finished week is not unfairly compared with a full one): joins, time in voice and people.
- **More active** and **Less active** list the people whose joins changed the most.

## Habits

![Habits](../screenshots/voiceradar-habits.png)

VoiceRadar learns when your followed people and squad members usually join voice. It only learns while Discord is open, and nothing leaves your PC.

- **Now and soon** shows who is in voice right now (where, and for how long), then who is expected in the next two hours.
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

The latest events that matched your rules, kept even when an alert was muted by quiet hours or focus mode. Each join has a **Join** button, each leave shows the session length. The search box filters by person, channel, server or ID.

Next: [Settings, backup and updates](settings-and-data.md).
