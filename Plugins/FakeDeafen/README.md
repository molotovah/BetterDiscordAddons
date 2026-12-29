<div align="center">

# 🎧 FakeDeafen: look deafened on Discord, and still hear

**A BetterDiscord plugin that shows you as deafened in voice while you keep hearing everyone. A clean remake of a plugin that disappeared.**

![Version](https://img.shields.io/badge/version-1.2.0-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/FakeDeafen/FakeDeafen.plugin.js)

</div>

---

<div align="center">

| Off | On |
| :---: | :---: |
| <img src="screenshots/fakedeafen-off.png" width="360" alt="The FakeDeafen button in Discord's user panel, off: grey headphones with a question mark"> | <img src="screenshots/fakedeafen-on.png" width="360" alt="The FakeDeafen button on: red headphones, microphone muted"> |

**Right-click the button: every option in one place**

<img src="screenshots/fakedeafen-options.png" width="376" alt="FakeDeafen options above the user panel: fake deafen, mute my microphone, shortcut">

<sub>Pictures drawn with an invented account.</sub>

</div>

## How to use it

- Click the headphones with a question mark, before your microphone at the bottom left. Red means on.
- **Right-click it for the options**: on or off, microphone, shortcut. The same ones are in *Settings → Plugins*.
- Or press `Ctrl+Alt+F` while Discord is the active window. To change it, click the shortcut in the options and press the new keys; Backspace clears it.
- Turned on outside a call, it applies when you join one.
- It is always off when Discord starts.

**Mute my microphone** (on by default) really mutes you, so nobody hears you, and gives your microphone back when you turn the plugin off. If you were already muted, you stay muted. Turn the option off to keep talking: only the headphones look crossed out.

## Good to know

- You can unmute yourself with Discord's own button at any time: people then hear you, and still see you deafened.
- Your own name in the channel looks deafened to you too. The red button tells you it is fake.
- If you turn the plugin on during a call, join the channel again if clips or recording permissions look wrong to the others: Discord sends them again at that moment.
- **Discord can tell.** Its app looks for BetterDiscord and reports that the client is modified, whatever the plugins. A fake deafen could also be worked out, because Discord's own deafen button was not used. Client mods are against its terms of service: use this at your own risk.

## 🔍 Why you can check that it is not malware

Many copies of this plugin found online steal accounts. Do not take anyone's word for it, mine included: everything below can be checked in [the file itself](FakeDeafen.plugin.js), about 300 lines with comments.

| What an account stealer needs | In FakeDeafen |
| --- | --- |
| Send your data somewhere | No network request of its own. The only message it sends is Discord's normal voice state, through Discord's own connection |
| Read your token or password | Never read |
| Read your files, or start a program | No access to files or programs. BetterDiscord saves its two settings: microphone and shortcut |
| Hide what it does | No minified, encoded or downloaded code, and no library |
| Change after you trusted it | **No automatic update** |

**No automatic update is a choice.** An updater can replace a clean file with another one without you seeing it. Here, the file you read is the file that runs, until you replace it yourself. Anyone can audit it once, then compare the next version line by line in the [history](https://github.com/molotovah/BetterDiscordAddons/commits/main/Plugins/FakeDeafen/FakeDeafen.plugin.js).

**What it really does**, and nothing more:

1. It sets "deafened" to true in the voice state Discord sends to its server (`disguise`).
2. It presses Discord's own mute, and gives your microphone back after (`microphone`).
3. It draws the button and its options, and listens for your shortcut without recording what you type.

**Check it yourself.** In PowerShell, from the folder of the file, this looks for the usual tools of a stealer. No result means none was found:

```powershell
Select-String -Path FakeDeafen.plugin.js -Pattern 'fetch','XMLHttpRequest','WebSocket','sendBeacon','require\(','eval','Function\(','getToken','localStorage','atob','fromCharCode','BdApi\.Net'
```

A search like this is a first look, not a proof: reading the code is. A [test](../../tools/tests/fakedeafen.test.mjs) runs a similar search on every change. Download the plugin from this repository only: a copy found elsewhere may have been changed.

## Install

Put the file in the BetterDiscord plugins folder (*Settings → Plugins → Open Plugins Folder*), then enable it. To update, download it again and replace the file.

Bugs and ideas: [open an issue](https://github.com/molotovah/BetterDiscordAddons/issues).
