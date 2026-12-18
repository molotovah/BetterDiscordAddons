# Activity: statistics, habits and history

The **Activity** tab has three views: *Overview*, *Habits* and *History*. Everything is computed on your PC from the events your rules matched, and is stored locally.

## Overview

![Statistics](../screenshots/voiceradar-activity.png)

- Totals: **joins**, **time in voice** and **people**, with the number of leaves and the average session.
- **Most active people** and **busiest channels**, ranked by *Joins* or by *Duration*.
- **Time with you**: how long each person spent in voice while you were in the same channel.
- Hover a person in these rankings to see when they are usually connected, click to open their weekday and hour map.
- **Joins by hour** of the day (the peak hour is highlighted) and **by day of the week**.
- **Reset** starts the counting again from today.

## Habits

![Habits](../screenshots/voiceradar-habits.png)

VoiceRadar learns when your followed people and squad members usually join voice. It only learns while Discord is open, and nothing leaves your PC.

- Each person gets a **weekday × hour heatmap** and a one-line summary ("Usually 19–22h, mostly Fri, Sat").
- **Likely soon** lists who is expected in the next two hours.
- **Flag unusual times** puts an *unusual* badge on a join that happens at a rare time.
- A person needs **5 observed joins** before the model gives a forecast; until then the row shows "Still learning".
- **Learn habits** and **Reset habits** control or clear the model.
- **No longer followed**: people you stopped following keep their learned habits (they come back if you follow them again) but are left out of every chart and forecast. This folded list lets you forget one person or clear them all.

## History

![History](../screenshots/voiceradar-history.png)

The latest events that matched your rules, kept even when an alert was muted by quiet hours or focus mode. Each join has a **Join** button, each leave shows the session length. The search box filters by person, channel, server or ID.

Next: [Settings, backup and updates](settings-and-data.md).
