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
- Changing what Discord sends is against its terms of service, like every client mod. Use it at your own risk.

## Is it safe?

Many copies of this plugin found online steal accounts, so do not take anyone's word for it, mine included. This one is a single short file you can read in a few minutes:

- no network request, no download, no library, no automatic update;
- no access to your token, your messages or your files; it saves only its two settings;
- no minified or encoded code. A [test](../../tools/tests/fakedeafen.test.mjs) refuses any of this on every change.

It does two things: it changes the "deafened" value Discord sends to its own server, and it presses Discord's own mute for you. Download it from this repository only.

## Install

Put the file in the BetterDiscord plugins folder (*Settings → Plugins → Open Plugins Folder*), then enable it. To update, download it again and replace the file.

Bugs and ideas: [open an issue](https://github.com/molotovah/BetterDiscordAddons/issues).
