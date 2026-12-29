<div align="center">

# 🎧 FakeDeafen: look deafened on Discord, and still hear

**A BetterDiscord plugin that shows you as deafened in voice while you keep hearing and talking. A clean remake of a plugin that disappeared.**

![Version](https://img.shields.io/badge/version-1.0.0-5865F2?style=flat-square)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-23a55a?style=flat-square)

[⬇ Download](https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/FakeDeafen/FakeDeafen.plugin.js)

</div>

---

## How to use it

- Click the headphones with a question mark, before your microphone at the bottom left. Red means on.
- Or press `Ctrl+Alt+F` while Discord is the active window. You can change the shortcut in the plugin's settings.
- Turned on outside a call, it applies when you join one.
- It is always off when Discord starts.

**Look muted too** (on by default) also crosses out your microphone, as a real deafen does. Turn it off to cross out the headphones only.

## Good to know

- Your microphone stays as it was. If it is open, people hear you, and the green ring shows when you talk. Mute yourself for real to stay silent.
- Your own name in the channel looks deafened to you too. The red button tells you it is fake.
- If you turn the plugin on during a call, join the channel again if clips or recording permissions look wrong to the others: Discord sends them again at that moment.
- Changing what Discord sends is against its terms of service, like every client mod. Use it at your own risk.

## Is it safe?

Many copies of this plugin found online steal accounts, so do not take anyone's word for it, mine included. This one is a single short file you can read in a few minutes:

- no network request, no download, no library, no automatic update;
- no access to your token, your messages or your files; it saves only its two settings;
- no minified or encoded code. A [test](../../tools/tests/fakedeafen.test.mjs) refuses any of this on every change.

It changes one thing: the "muted" and "deafened" values Discord sends to its own server when your voice state changes. Download it from this repository only.

## Install

Put the file in the BetterDiscord plugins folder (*Settings → Plugins → Open Plugins Folder*), then enable it. To update, download it again and replace the file.

Bugs and ideas: [open an issue](https://github.com/molotovah/BetterDiscordAddons/issues).
