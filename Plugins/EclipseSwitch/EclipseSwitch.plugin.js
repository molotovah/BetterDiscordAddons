/**
 * @name EclipseSwitch
 * @author molotovah
 * @authorLink https://github.com/molotovah
 * @version 2.5.0
 * @license GPL-3.0-only
 * @description OLED care and day/night switch for Discord: burn-in guard, black screen when you are away, warm night, text brightness, image dimming and a live measure of how much of Discord is pure black. Switches by schedule, real sunrise and sunset, system or hotkey. Made for the Eclipse theme. / Soin OLED et bascule jour/nuit pour Discord : anti-burn-in, écran noir en ton absence, nuit chaude, luminosité du texte, atténuation des images et mesure de la part de noir pur. Bascule par horaire, vrai lever et coucher du soleil, système ou raccourci. Conçu pour le thème Eclipse.
 * @donate https://paypal.me/molotovah
 * @patreon https://www.patreon.com/molotovah
 * @website https://github.com/molotovah/BetterDiscordAddons/tree/main/Plugins/EclipseSwitch
 * @source https://github.com/molotovah/BetterDiscordAddons/tree/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js
 */

// ───────────────────────── translations ─────────────────────────

const I18N = {
  en: {
    "lang.label": "Language",
    "lang.auto": "Auto (Discord)",
    "mode.auto": "Schedule",
    "mode.system": "System",
    "mode.day": "Day",
    "mode.night": "Night",
    "tip": "EclipseSwitch: {mode} (right-click for options)",
    "pop.auto": "Schedule: day from {day}, night from {night}",
    "pop.sun": "Sun: day and night follow the real sunrise and sunset",
    "pop.day": "Day: always the light theme",
    "pop.night": "Night: always the dark theme",
    "pop.system": "System: follows your operating system",
    "pop.options": "Options",
    "tab.daynight": "Day and night",
    "tab.look": "Look",
    "rules.title": "Smart rules",
    "look.style": "Style",
    "look.interface": "Interface",
    "look.oldTheme": "Your Eclipse theme ({version}) is too old for some options: {min} or later is needed.",
    "look.seeUpdate": "See the update",
    "look.needTheme": "These options need the Eclipse theme.",
    "modal.title": "EclipseSwitch",
    "modal.close": "Close",
    "toast.day": "Day theme enabled",
    "toast.night": "Night theme enabled",
    "toast.fail": "EclipseSwitch could not change Discord's theme (Discord was updated?). Use Settings → Appearance.",
    "mode.title": "Mode",
    "button.title": "Title bar button",
    "button.desc": "Right-click the button for these options.",
    "night.title": "Night theme",
    "night.desc": "Midnight switches the pixels off. Darker and Dark suit LCD screens.",
    "night.dark": "Dark",
    "night.darker": "Darker",
    "night.midnight": "Midnight",
    "now.day": "Day",
    "now.night": "Night",
    "schedule.day": "Day starts at",
    "schedule.night": "Night starts at",
    "sun.riseOff": "Day starts after sunrise",
    "sun.setOff": "Night starts after sunset",
    "sun.offDesc": "Negative to switch earlier.",
    "now.nextDay": "day at {at}",
    "now.nextNight": "night at {at}",
    "now.voice": "voice channel",
    "now.game": "game running",
    "theme.enable": "Enable",
    "theme.title": "Eclipse theme",
    "theme.desc": "Free, from the official repository.",
    "theme.missing": "Not installed",
    "theme.install": "Download and install",
    "theme.offer": "Burn-in drift, dimming and night comfort need the Eclipse theme, made for OLED screens. Free, from the official repository.",
    "theme.later": "Not now",
    "theme.update": "Update",
    "theme.busy": "Downloading…",
    "toast.themeOk": "Eclipse theme installed and enabled",
    "toast.themeFail": "Could not download the Eclipse theme: {error}",
    "mode.sun": "Sun",
    "sun.city": "City",
    "sun.cityDesc": "Only the text you type is sent to open-meteo.com, to find the city.",
    "sun.search": "Search a city…",
    "sun.searching": "Searching…",
    "sun.noResult": "No city found",
    "sun.offline": "Search unavailable, showing built-in cities only",
    "sun.polarDay": "Sun never sets today",
    "sun.polarNight": "Sun never rises today",
    "sun.range": "Sunrise {rise} · sunset {set}",
    "hotkey.title": "Switch day and night",
    "hotkey.placeholder": "Press a shortcut…",
    "hotkey.none": "None",
    "fade.title": "Smooth transition",
    "fade.desc": "Fades the colours instead of flashing when the theme changes.",
    "rules.voice": "Night while in a voice channel",
    "rules.game": "Night while a game is running",
    "accent.title": "Accent colour",
    "accent.default": "Default",
    "accent.custom": "Custom",
    "accent.server": "Server colour",
    "accent.serverOn": "Follows the icon of {name}.",
    "accent.serverDesc": "Takes the colour of the open server's icon. Messages and grey icons keep the default accent.",
    "density.title": "Message density",
    "density.compact": "Compact",
    "density.normal": "Normal",
    "density.airy": "Airy",
    "hide.rail": "Hide the server list",
    "hide.members": "Hide the member list",
    "burnin.title": "Move and dim static areas",
    "burnin.desc": "Lists, headers and bars drift by up to 2 px, then dim when you are inactive.",
    "burnin.idle": "Dim after",
    "toast.checkFail": "Could not check for updates: {error}",
    "tab.oled": "OLED care",
    "tab.settings": "Settings",
    "tab.news": "What's new",
    "care.now.off": "Nothing moves, nothing dims.",
    "care.now.balanced": "Dims after 3 min, black screen after 10 min.",
    "care.now.max": "Dims after 1 min, black screen after 5 min, images too.",
    "care.now.custom": "Your own mix of the options below.",
    "care.more": "Adjust each protection",
    "blackout.nowTitle": "Black screen",
    "blackout.go": "Start",
    "keys.title": "Shortcuts",
    "keys.desc": "Click a field and press the keys; Backspace clears it.",
    "upd.title": "Updates",
    "upd.auto": "Look for updates",
    "upd.autoDesc": "At startup, then every 6 hours, from the official repository.",
    "upd.now": "Install updates automatically",
    "upd.nowDesc": "Plugin and theme, once this window is closed.",
    "upd.plugin": "EclipseSwitch {remote} is available",
    "upd.pluginDesc": "You have v{local}. Your options are kept.",
    "upd.theme": "Eclipse theme {remote} is available",
    "upd.themeDesc": "You have v{local}. The values you edited in it are kept.",
    "upd.ok": "Up to date (v{version})",
    "upd.version": "Version {version}",
    "upd.themeOff": "Version {version}, disabled",
    "upd.more": "and {n} more",
    "upd.checked": "Checked at {time}.",
    "upd.never": "Not checked yet.",
    "upd.check": "Check now",
    "upd.busy": "Please wait…",
    "upd.autoOn": "Automatic installation: on.",
    "upd.autoOff": "Automatic installation: off.",
    "upd.change": "Change",
    "upd.fail": "It did not work: {error}. Try again.",
    "upd.badge": "Update",
    "upd.menu": "Update available",
    "upd.done": "EclipseSwitch was updated to v{version}. See What's new in its options.",
    "upd.themeDone": "Eclipse theme updated",
    "news.new": "New",
    "news.open": "Open the page",
    "black.title": "{pct}% of Discord is pure black",
    "black.desc": "Estimate for what is behind this window. A pure black pixel is switched off.",
    "black.day": "The day theme is on: no pixel is switched off.",
    "black.low": "The Midnight night theme switches off most of the screen.",
    "black.use": "Use pure black",
    "care.title": "Protection",
    "care.preset": "Level",
    "care.off": "Off",
    "care.balanced": "Balanced",
    "care.max": "Maximum",
    "chat.title": "Dim the messages too",
    "chat.desc": "Only when nobody touches the PC, never during a video.",
    "blur.title": "Dim when you use another window",
    "blur.desc": "For Discord left open on a second screen.",
    "blackout.title": "Black screen after",
    "blackout.desc": "0 = never. Waits while a stream or a video is playing.",
    "blackout.now": "Black out now",
    "blackout.key": "Start the black screen",
    "blackout.keyDesc": "Any key or mouse move wakes Discord up.",
    "comfort.title": "Night comfort",
    "text.title": "Text brightness",
    "text.bright": "Bright",
    "text.normal": "Normal",
    "text.dim": "Dim",
    "warm.title": "Warm text",
    "warm.desc": "Less blue light at night, in the accent too.",
    "warm.off": "Off",
    "warm.soft": "Soft",
    "warm.strong": "Strong",
    "media.title": "Dim images and avatars",
    "media.desc": "Messages, members, servers and your panel. Full brightness under the pointer, HDR held back.",
    "layout.title": "Panels",
    "layout.islands": "Floating",
    "layout.flat": "Edge to edge",
    "tab.stats": "Statistics",
    "tab.support": "Support",
    "tab.about": "About",
    "stats.title": "Your fixed areas rested {pct}% of the time",
    "stats.desc": "That is {rest} dimmed or black, out of {total} of Discord on screen since {date}.",
    "stats.empty": "Your statistics start now",
    "stats.emptyDesc": "Keep Discord open: the first figures appear here after a few minutes.",
    "stats.off": "Protection is off",
    "stats.offDesc": "Icons, lists and title bar stay at full light all the time.",
    "stats.on": "Turn protection on",
    "stats.compare": "Light on the fixed areas",
    "stats.without": "Without EclipseSwitch",
    "stats.with": "With EclipseSwitch",
    "stats.full": "Full light",
    "stats.dim": "Dimmed",
    "stats.black": "Black screen",
    "stats.days": "Last 14 days",
    "stats.day": "{date}: {full} at full light, {dim} dimmed, {black} black",
    "stats.hint": "Point at a day for its details.",
    "stats.blackouts": "Black screens",
    "stats.shifts": "Pixel shifts",
    "stats.night": "In pure black theme",
    "stats.protected": "Days protected",
    "stats.why": "Why an OLED screen needs this",
    "why.1": "Discord never moves",
    "why.1d": "The same icons, lists and buttons stay lit in the same place for hours. On OLED each pixel wears with the light it gives, so these areas can leave a mark.",
    "why.2": "Your monitor cannot tell when you look away",
    "why.2d": "EclipseSwitch knows: it dims Discord when you use another window, and turns it black when you leave.",
    "why.3": "It lowers the risk, it does not remove it",
    "why.3d": "Keep your monitor's own protections on as well.",
    "stats.local": "Measured and kept on this PC only.",
    "stats.reset": "Reset",
    "stats.sure": "Click again to confirm",
    "stats.today": "Today, fixed areas rested {rest} out of {total}.",
    "sup.title": "EclipseSwitch is free, made by one person",
    "sup.impact": "Your screen's fixed areas have already rested {rest} thanks to it.",
    "sup.desc": "Discord changes often and each change can break the protection. A donation pays for the time spent keeping it working and adding features. Every bit helps and is never expected.",
    "sup.patreon": "Support on Patreon",
    "sup.paypal": "Donate with PayPal",
    "sup.free": "No feature is locked behind a donation.",
    "about.version": "Version {version} by molotovah",
    "cred.bd": "Built for BetterDiscord, thanks to its developers and community. City search by open-meteo.com.",
    "cred.source": "Source code and guide",
    "cred.bug": "Report a problem",
    "lic.title": "GPL-3.0 license",
    "lic.desc": "Free software under the GNU GPL v3. You may use, modify and share it; a version you share must stay under the same license, with its source code.",
    "lic.full": "Read the license",
  },
  fr: {
    "lang.label": "Langue",
    "lang.auto": "Auto (Discord)",
    "mode.auto": "Horaire",
    "mode.system": "Système",
    "mode.day": "Jour",
    "mode.night": "Nuit",
    "tip": "EclipseSwitch : {mode} (clic droit pour les options)",
    "pop.auto": "Horaire : jour dès {day}, nuit dès {night}",
    "pop.sun": "Soleil : le jour et la nuit suivent le vrai lever et coucher du soleil",
    "pop.day": "Jour : toujours le thème clair",
    "pop.night": "Nuit : toujours le thème sombre",
    "pop.system": "Système : suit le réglage de ton système",
    "pop.options": "Options",
    "tab.daynight": "Jour et nuit",
    "tab.look": "Apparence",
    "rules.title": "Règles intelligentes",
    "look.style": "Style",
    "look.interface": "Interface",
    "look.oldTheme": "Ton thème Eclipse ({version}) est trop ancien pour certaines options : il faut la {min} ou plus.",
    "look.seeUpdate": "Voir la mise à jour",
    "look.needTheme": "Ces options demandent le thème Eclipse.",
    "modal.title": "EclipseSwitch",
    "modal.close": "Fermer",
    "toast.day": "Thème jour activé",
    "toast.night": "Thème nuit activé",
    "toast.fail": "EclipseSwitch n'a pas pu changer le thème de Discord (mise à jour de Discord ?). Utilise Paramètres → Apparence.",
    "mode.title": "Mode",
    "button.title": "Bouton de la barre de titre",
    "button.desc": "Clic droit sur le bouton pour ces options.",
    "night.title": "Thème de nuit",
    "night.desc": "Minuit éteint les pixels. Plus sombre et Sombre conviennent aux écrans LCD.",
    "night.dark": "Sombre",
    "night.darker": "Plus sombre",
    "night.midnight": "Minuit",
    "now.day": "Jour",
    "now.night": "Nuit",
    "schedule.day": "Le jour commence à",
    "schedule.night": "La nuit commence à",
    "sun.riseOff": "Le jour commence après le lever",
    "sun.setOff": "La nuit commence après le coucher",
    "sun.offDesc": "Négatif pour changer plus tôt.",
    "now.nextDay": "jour à {at}",
    "now.nextNight": "nuit à {at}",
    "now.voice": "salon vocal",
    "now.game": "jeu en cours",
    "theme.enable": "Activer",
    "theme.title": "Thème Eclipse",
    "theme.desc": "Gratuit, depuis le dépôt officiel.",
    "theme.missing": "Non installé",
    "theme.install": "Télécharger et installer",
    "theme.offer": "Le décalage anti-burn-in, l'atténuation et le confort de nuit demandent le thème Eclipse, conçu pour écrans OLED. Gratuit, depuis le dépôt officiel.",
    "theme.later": "Plus tard",
    "theme.update": "Mettre à jour",
    "theme.busy": "Téléchargement…",
    "toast.themeOk": "Thème Eclipse installé et activé",
    "toast.themeFail": "Impossible de télécharger le thème Eclipse : {error}",
    "mode.sun": "Soleil",
    "sun.city": "Ville",
    "sun.cityDesc": "Seul le texte tapé est envoyé à open-meteo.com, pour trouver la ville.",
    "sun.search": "Rechercher une ville…",
    "sun.searching": "Recherche…",
    "sun.noResult": "Aucune ville trouvée",
    "sun.offline": "Recherche indisponible, villes intégrées seulement",
    "sun.polarDay": "Le soleil ne se couche pas aujourd'hui",
    "sun.polarNight": "Le soleil ne se lève pas aujourd'hui",
    "sun.range": "Lever {rise} · coucher {set}",
    "hotkey.title": "Basculer jour et nuit",
    "hotkey.placeholder": "Appuie sur un raccourci…",
    "hotkey.none": "Aucun",
    "fade.title": "Transition douce",
    "fade.desc": "Fond enchaîné des couleurs au lieu d'un flash lors du changement de thème.",
    "rules.voice": "Nuit dans un salon vocal",
    "rules.game": "Nuit pendant un jeu",
    "accent.title": "Couleur d'accent",
    "accent.default": "Par défaut",
    "accent.custom": "Perso",
    "accent.server": "Couleur du serveur",
    "accent.serverOn": "Suit l'icône de {name}.",
    "accent.serverDesc": "Prend la couleur de l'icône du serveur ouvert. Les messages privés et les icônes grises gardent l'accent par défaut.",
    "density.title": "Densité des messages",
    "density.compact": "Compact",
    "density.normal": "Normal",
    "density.airy": "Aéré",
    "hide.rail": "Masquer la liste des serveurs",
    "hide.members": "Masquer la liste des membres",
    "burnin.title": "Déplacer et atténuer les zones fixes",
    "burnin.desc": "Listes, en-têtes et barres glissent de 2 px au plus, puis s'atténuent sans activité.",
    "burnin.idle": "Atténuer après",
    "toast.checkFail": "Impossible de vérifier les mises à jour : {error}",
    "tab.oled": "Soin OLED",
    "tab.settings": "Réglages",
    "tab.news": "Nouveautés",
    "care.now.off": "Rien ne bouge, rien ne s'atténue.",
    "care.now.balanced": "Atténue après 3 min, écran noir après 10 min.",
    "care.now.max": "Atténue après 1 min, écran noir après 5 min, images aussi.",
    "care.now.custom": "Ton propre mélange des options ci-dessous.",
    "care.more": "Régler chaque protection",
    "blackout.nowTitle": "Écran noir",
    "blackout.go": "Lancer",
    "keys.title": "Raccourcis",
    "keys.desc": "Clique un champ et appuie sur les touches ; Retour arrière l'efface.",
    "upd.title": "Mises à jour",
    "upd.auto": "Chercher les mises à jour",
    "upd.autoDesc": "Au démarrage, puis toutes les 6 h, sur le dépôt officiel.",
    "upd.now": "Installer les mises à jour automatiquement",
    "upd.nowDesc": "Plugin et thème, une fois cette fenêtre fermée.",
    "upd.plugin": "EclipseSwitch {remote} est disponible",
    "upd.pluginDesc": "Tu as la v{local}. Tes options sont gardées.",
    "upd.theme": "Le thème Eclipse {remote} est disponible",
    "upd.themeDesc": "Tu as la v{local}. Les valeurs que tu y as modifiées sont gardées.",
    "upd.ok": "À jour (v{version})",
    "upd.version": "Version {version}",
    "upd.themeOff": "Version {version}, désactivé",
    "upd.more": "et {n} de plus",
    "upd.checked": "Vérifié à {time}.",
    "upd.never": "Pas encore vérifié.",
    "upd.check": "Vérifier",
    "upd.busy": "Patiente…",
    "upd.autoOn": "Installation automatique : oui.",
    "upd.autoOff": "Installation automatique : non.",
    "upd.change": "Modifier",
    "upd.fail": "Ça n'a pas marché : {error}. Réessaie.",
    "upd.badge": "MAJ",
    "upd.menu": "Mise à jour disponible",
    "upd.done": "EclipseSwitch est passé en v{version}. Vois les Nouveautés dans ses options.",
    "upd.themeDone": "Thème Eclipse mis à jour",
    "news.new": "Nouveau",
    "news.open": "Ouvrir la page",
    "black.title": "{pct} % de Discord est en noir pur",
    "black.desc": "Estimation de ce qui est derrière cette fenêtre. Un pixel noir pur est éteint.",
    "black.day": "Le thème jour est actif : aucun pixel n'est éteint.",
    "black.low": "Le thème de nuit Minuit éteint presque tout l'écran.",
    "black.use": "Passer au noir pur",
    "care.title": "Protection",
    "care.preset": "Niveau",
    "care.off": "Aucune",
    "care.balanced": "Équilibrée",
    "care.max": "Maximale",
    "chat.title": "Atténuer aussi les messages",
    "chat.desc": "Seulement si personne ne touche au PC, jamais pendant une vidéo.",
    "blur.title": "Atténuer quand tu utilises une autre fenêtre",
    "blur.desc": "Pour Discord laissé ouvert sur un second écran.",
    "blackout.title": "Écran noir après",
    "blackout.desc": "0 = jamais. Attend la fin d'un stream ou d'une vidéo.",
    "blackout.now": "Écran noir maintenant",
    "blackout.key": "Lancer l'écran noir",
    "blackout.keyDesc": "Une touche ou un mouvement de souris réveille Discord.",
    "comfort.title": "Confort de nuit",
    "text.title": "Luminosité du texte",
    "text.bright": "Vive",
    "text.normal": "Normale",
    "text.dim": "Douce",
    "warm.title": "Texte chaud",
    "warm.desc": "Moins de lumière bleue la nuit, dans l'accent aussi.",
    "warm.off": "Non",
    "warm.soft": "Léger",
    "warm.strong": "Fort",
    "media.title": "Atténuer les images et avatars",
    "media.desc": "Messages, membres, serveurs et ton panneau. Pleine luminosité sous le pointeur, HDR retenu.",
    "layout.title": "Panneaux",
    "layout.islands": "Flottants",
    "layout.flat": "Bord à bord",
    "tab.stats": "Statistiques",
    "tab.support": "Soutenir",
    "tab.about": "À propos",
    "stats.title": "Tes zones fixes se sont reposées {pct} % du temps",
    "stats.desc": "Soit {rest} atténuées ou en noir, sur {total} de Discord à l'écran depuis le {date}.",
    "stats.empty": "Tes statistiques commencent maintenant",
    "stats.emptyDesc": "Garde Discord ouvert : les premiers chiffres apparaissent ici après quelques minutes.",
    "stats.off": "La protection est désactivée",
    "stats.offDesc": "Icônes, listes et barre de titre restent en pleine lumière en permanence.",
    "stats.on": "Activer la protection",
    "stats.compare": "Lumière sur les zones fixes",
    "stats.without": "Sans EclipseSwitch",
    "stats.with": "Avec EclipseSwitch",
    "stats.full": "Pleine lumière",
    "stats.dim": "Atténué",
    "stats.black": "Écran noir",
    "stats.days": "14 derniers jours",
    "stats.day": "{date} : {full} en pleine lumière, {dim} atténué, {black} en noir",
    "stats.hint": "Pointe un jour pour voir son détail.",
    "stats.blackouts": "Écrans noirs",
    "stats.shifts": "Décalages de pixels",
    "stats.night": "En thème noir pur",
    "stats.protected": "Jours protégés",
    "stats.why": "Pourquoi un écran OLED en a besoin",
    "why.1": "Discord ne bouge jamais",
    "why.1d": "Les mêmes icônes, listes et boutons restent allumés au même endroit pendant des heures. Sur OLED, chaque pixel s'use avec la lumière qu'il produit : ces zones peuvent laisser une marque.",
    "why.2": "Ton moniteur ne sait pas quand tu ne regardes plus Discord",
    "why.2d": "EclipseSwitch le sait : il atténue Discord quand tu utilises une autre fenêtre, et l'éteint quand tu t'absentes.",
    "why.3": "Il réduit le risque, il ne le supprime pas",
    "why.3d": "Garde aussi les protections de ton moniteur activées.",
    "stats.local": "Mesuré et gardé sur ce PC uniquement.",
    "stats.reset": "Réinitialiser",
    "stats.sure": "Clique encore pour confirmer",
    "stats.today": "Aujourd'hui, zones fixes au repos {rest} sur {total}.",
    "sup.title": "EclipseSwitch est gratuit, fait par une seule personne",
    "sup.impact": "Grâce à lui, les zones fixes de ton écran se sont déjà reposées {rest}.",
    "sup.desc": "Discord change souvent et chaque changement peut casser la protection. Un don finance le temps passé à la maintenir et à l'améliorer. Chaque geste aide et n'est jamais attendu.",
    "sup.patreon": "Soutenir sur Patreon",
    "sup.paypal": "Donner avec PayPal",
    "sup.free": "Aucune fonction n'est réservée aux donateurs.",
    "about.version": "Version {version} par molotovah",
    "cred.bd": "Conçu pour BetterDiscord, merci à ses développeurs et à sa communauté. Recherche de villes par open-meteo.com.",
    "cred.source": "Code source et guide",
    "cred.bug": "Signaler un problème",
    "lic.title": "Licence GPL-3.0",
    "lic.desc": "Logiciel libre sous licence GNU GPL v3. Tu peux l'utiliser, le modifier et le partager ; une version que tu partages doit rester sous la même licence, avec son code source.",
    "lic.full": "Lire la licence",
  },
};

const SHIFT_MS = 4 * 60 * 1000;
const SHIFT_STEPS = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1]];
const BLUR_DELAY = 10000; // another window has the focus: wait this long before dimming
const ACTIVITY_EVENTS = ["mousemove", "mousedown", "keydown", "wheel"];
const REPO_URL = "https://github.com/molotovah/BetterDiscordAddons";
const PATREON_URL = "https://www.patreon.com/molotovah";
const PAYPAL_URL = "https://paypal.me/molotovah";

const PLUGIN_URL = "https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Plugins/EclipseSwitch/EclipseSwitch.plugin.js";
const CHECK_EVERY = 6 * 36e5;

// Release notes: newest first, one entry per version, [type, en, fr] with type n (new), i (improved) or f (fixed).
// What's new shows the n lines, written "Title: details" and ending with the page they lead to.
const CHANGELOG = [
  { v: "2.5.0", d: "2026-12-24", c: [
    ["n", "Messages rest too: they dim with the rest when nobody touches the PC, and stay readable while you use another window", "Les messages se reposent aussi : ils s'atténuent avec le reste quand personne ne touche au PC, et restent lisibles quand tu utilises une autre fenêtre", "oled"],
    ["n", "Dimmed icons and avatars: the image option also covers the server list, the members and your panel", "Icônes et avatars atténués : l'option des images couvre aussi la liste des serveurs, les membres et ton panneau", "oled"],
    ["i", "With the Eclipse theme 2.1.0: every fixed area drifts, warm text also warms the accent, quiet texts and pale accents stay readable, and names keep their colour", "Avec le thème Eclipse 2.1.0 : toutes les zones fixes bougent, le texte chaud réchauffe aussi l'accent, les textes discrets et les accents pâles restent lisibles, et les pseudos gardent leur couleur"],
    ["i", "Says when the installed Eclipse theme is too old for some options", "Dit quand le thème Eclipse installé est trop ancien pour certaines options"],
    ["f", "In the day theme, dimming did not lower the light, yet the statistics counted it", "En thème jour, l'atténuation ne baissait pas la lumière, mais les statistiques la comptaient"]] },
  { v: "2.4.0", d: "2026-12-24", c: [
    ["n", "Updates in one click: What's new says when a version of the plugin or of the theme is available and installs it", "Mises à jour en un clic : Nouveautés dit quand une version du plugin ou du thème est disponible, et l'installe", "news"],
    ["n", "Automatic updates: once turned on, new versions install by themselves while the window is closed", "Mises à jour automatiques : une fois activées, les nouvelles versions s'installent toutes seules, fenêtre fermée", "settings"],
    ["n", "Simpler options: one level for the protection with the details folded, both shortcuts together, and one Settings page", "Options simplifiées : un niveau pour la protection avec les détails repliés, les deux raccourcis ensemble, et une seule page Réglages", "oled"]] },
  { v: "2.3.2", d: "2026-12-22", c: [
    ["i", "EclipseSwitch is now free software under the GPL-3.0 license: you may modify and share it", "EclipseSwitch est maintenant un logiciel libre sous licence GPL-3.0 : tu peux le modifier et le partager"]] },
  { v: "2.3.1", d: "2026-12-22", c: [
    ["f", "After a restart, Discord could stay in Dark instead of the chosen night theme (Midnight or Darker)", "Après un redémarrage, Discord pouvait rester en Sombre au lieu du thème de nuit choisi (Minuit ou Plus sombre)"]] },
  { v: "2.3.0", d: "2026-12-22", c: [
    ["n", "Statistics: how long the fixed areas of Discord rested, day by day, compared with Discord alone", "Statistiques : combien de temps les zones fixes de Discord se sont reposées, jour par jour, comparé à Discord seul", "stats"],
    ["n", "Support and About pages, with these release notes", "Pages Soutenir et À propos, avec ces notes de version", "news"]] },
  { v: "2.2.0", d: "2026-12-22", c: [
    ["n", "On a first install, offers to download and install the Eclipse theme", "À la première installation, propose de télécharger et d'installer le thème Eclipse", "look"],
    ["f", "The install banner was cut off", "Le bandeau d'installation était coupé"]] },
  { v: "2.1.0", d: "2026-12-22", c: [
    ["n", "A first install starts with settings made for an OLED monitor", "Une première installation démarre avec des réglages pensés pour un moniteur OLED", "oled"],
    ["i", "Updates always keep your options and the values you edited in the theme", "Les mises à jour gardent toujours tes options et les valeurs modifiées dans le thème"]] },
  { v: "2.0.1", d: "2026-12-22", c: [
    ["f", "The accent colour and the pixel drift no longer disappear when Discord changes theme", "La couleur d'accent et le décalage des pixels ne disparaissent plus quand Discord change de thème"]] },
  { v: "2.0.0", d: "2026-12-22", c: [
    ["n", "OLED care page: protection levels and an estimate of the pure black share", "Page Soin OLED : niveaux de protection et estimation de la part de noir pur", "oled"],
    ["n", "Black screen when you are away, or with Ctrl+Alt+B", "Écran noir en ton absence, ou avec Ctrl+Alt+B", "oled"],
    ["n", "Night comfort: text brightness, warm text, dimmed images", "Confort de nuit : luminosité du texte, texte chaud, images atténuées", "daynight"],
    ["i", "Redesigned menu and options window", "Menu et fenêtre d'options repensés"]] },
  { v: "1.7.0", d: "2026-12-20", c: [
    ["n", "The accent can follow the colour of the open server's icon", "L'accent peut suivre la couleur de l'icône du serveur ouvert", "look"]] },
  { v: "1.6.0", d: "2026-12-20", c: [
    ["n", "The status shows when the next switch happens", "L'état indique quand aura lieu la prochaine bascule", "daynight"]] },
  { v: "1.4.0", d: "2026-12-17", c: [
    ["n", "Mode menu on the title bar button", "Menu des modes sur le bouton de la barre de titre", "daynight"]] },
  { v: "1.3.0", d: "2026-12-17", c: [
    ["n", "Burn-in protection, look options, city search", "Protection anti-burn-in, options d'apparence, recherche de ville", "oled"]] },
];
const STATS_DAYS = 90; // days kept one by one; older ones only stay in the totals
const NO_TIME = { full: 0, dim: 0, black: 0, night: 0, shifts: 0, blackouts: 0 };
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/** Seconds as "45 min", "3 h 05" or "120 h". */
const span = (sec) => {
  const m = Math.round(sec / 60);
  return m < 60 ? `${m} min` : m < 6000 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}` : `${Math.round(m / 60)} h`;
};

// one-click protection levels: each one is only a set of the options below it
const PRESETS = {
  off: { burnin: false, restBlur: false, restChat: false, blackout: 0, mediaDim: false },
  balanced: { burnin: true, idleMinutes: 3, restBlur: true, restChat: true, blackout: 10, mediaDim: false },
  max: { burnin: true, idleMinutes: 1, restBlur: true, restChat: true, blackout: 5, mediaDim: true },
};
const MODES = ["auto", "sun", "day", "night", "system"];

// The companion theme, installed from the official repository only when the user asks for it
const THEME_ID = "Eclipse";
const THEME_MIN = "2.1.0"; // the theme that carries every rule the options rely on: raise it with each new attribute or value
const THEME_URL = "https://raw.githubusercontent.com/molotovah/BetterDiscordAddons/main/Themes/Eclipse/Eclipse.theme.css";

// name, latitude, longitude (computed locally by the Sun mode, no network involved)
const CITIES = {
  paris: ["Paris", 48.85, 2.35], lyon: ["Lyon", 45.76, 4.84], marseille: ["Marseille", 43.3, 5.37], toulouse: ["Toulouse", 43.6, 1.44],
  lille: ["Lille", 50.63, 3.06], bordeaux: ["Bordeaux", 44.84, -0.58], nantes: ["Nantes", 47.22, -1.55], strasbourg: ["Strasbourg", 48.57, 7.75],
  brussels: ["Brussels", 50.85, 4.35], geneva: ["Geneva", 46.2, 6.14], montreal: ["Montréal", 45.5, -73.57], quebec: ["Québec", 46.81, -71.21],
  london: ["London", 51.51, -0.13], berlin: ["Berlin", 52.52, 13.4], madrid: ["Madrid", 40.42, -3.7], rome: ["Rome", 41.9, 12.5],
  amsterdam: ["Amsterdam", 52.37, 4.9], lisbon: ["Lisbon", 38.72, -9.14], newyork: ["New York", 40.71, -74.01], losangeles: ["Los Angeles", 34.05, -118.24],
  chicago: ["Chicago", 41.88, -87.63], mexico: ["Mexico City", 19.43, -99.13], saopaulo: ["São Paulo", -23.55, -46.63], moscow: ["Moscow", 55.76, 37.62],
  istanbul: ["Istanbul", 41.01, 28.98], dubai: ["Dubai", 25.2, 55.27], mumbai: ["Mumbai", 19.08, 72.88], singapore: ["Singapore", 1.35, 103.82],
  tokyo: ["Tokyo", 35.68, 139.69], seoul: ["Seoul", 37.57, 126.98], sydney: ["Sydney", -33.87, 151.21], casablanca: ["Casablanca", 33.57, -7.59],
  algiers: ["Algiers", 36.75, 3.06], tunis: ["Tunis", 36.81, 10.18], dakar: ["Dakar", 14.72, -17.47], abidjan: ["Abidjan", 5.36, -4.01],
};

const ACCENTS = { violet: "#8b7bff", rose: "#ff5c8a", amber: "#ffb340", green: "#3ddc97", blue: "#4aa3ff", red: "#ff5a52" };

// First install: tuned for an OLED monitor (QD-OLED, matte). Fixed bright elements are what marks the panel, so: black all day,
// quick dimming, black screen when away. Changing a value here never touches people who already use the plugin (see LEGACY).
const DEFAULTS = {
  language: "auto", // "auto" | "en" | "fr"
  mode: "night", // "auto" | "sun" | "day" | "night" | "system"
  dayStart: "07:00",
  nightStart: "19:00",
  city: "paris", // key of CITIES or "custom"
  cityName: "", // display name of a searched city (when city is "custom")
  lat: 48.85,
  lon: 2.35,
  riseOffset: 0, // minutes added to sunrise
  setOffset: 0, // minutes added to sunset
  nightTheme: "midnight", // "dark" | "darker" | "midnight"
  showButton: true,
  hotkey: "Ctrl+Alt+D", // "" = none
  fade: true,
  ruleVoice: false, // force night while in a voice channel
  ruleGame: false, // force night while a game is running
  accent: "server", // "default" | "server" | key of ACCENTS | "#rrggbb"
  density: "normal", // "compact" | "normal" | "airy"
  hideRail: false,
  hideMembers: false,
  burnin: true,
  idleMinutes: 3,
  restBlur: true, // dim while another window has the focus
  restChat: true, // dim the messages too, only without any input
  blackout: 10, // minutes without input before the black screen, 0 = never
  blackoutKey: "Ctrl+Alt+B", // "" = none
  textLight: "normal", // "bright" | "normal" | "dim"
  warm: "soft", // "off" | "soft" | "strong"
  mediaDim: false,
  layout: "islands", // "islands" | "flat"
  updateCheck: true, // look for a newer plugin or theme at startup and every 6 hours
  autoUpdate: false, // install it too, while the window is closed
  newsSeen: "", // last version whose new features were read
  lastVersion: "", // version that ran last time, to tell an update from a restart
  openNews: "", // version installed with a click: What's new opens on it after the reload
};

// What these options were before 2.1. Frozen: an update must look the same to someone who never touched an option.
const LEGACY = { mode: "auto", accent: "default", idleMinutes: 5, restBlur: false, blackout: 0, warm: "off", newsSeen: "2.3.2", lastVersion: "2.3.2" };

/** New theme file, with the values changed by hand in the old one's settings block (each line states its own default). */
const keepTweaks = (oldCss, newCss) => {
  const line = /^(\s*)(--eclipse-[\w-]+):\s*([^;]+);(\s*\/\*.*\| DEFAULT: (.+?) \*\/)/gm;
  const mine = new Map([...oldCss.matchAll(line)].filter((m) => m[3].trim() !== m[5].trim()).map((m) => [m[2], m[3].trim()]));
  return newCss.replace(line, (all, pad, name, value, note) => (mine.has(name) ? `${pad}${name}: ${mine.get(name)};${note}` : all));
};

/** Sunrise and sunset in minutes since local midnight (NOAA approximation), or { polar } near the poles. */
const sunTimes = (date, lat, lon) => {
  const rad = Math.PI / 180;
  const doy = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 864e5);
  const g = ((2 * Math.PI) / 365) * (doy - 1);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const c = Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl)) - Math.tan(lat * rad) * Math.tan(decl);
  if (c > 1) return { polar: "night" };
  if (c < -1) return { polar: "day" };
  const ha = Math.acos(c) / rad;
  const tz = -date.getTimezoneOffset();
  const norm = (m) => ((Math.round(m + tz) % 1440) + 1440) % 1440;
  return { rise: norm(720 - 4 * (lon + ha) - eq), set: norm(720 - 4 * (lon - ha) - eq) };
};

/** RGB (0-255) to HSL (hue in degrees, saturation and lightness 0-1). */
const rgbToHsl = (r, g, b) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const hue = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(hue * 60 + 360) % 360, s, l];
};
const hslToHex = (hue, s, l) => {
  const k = (n) => (n + hue / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => Math.round((l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))) * 255).toString(16).padStart(2, "0");
  return `#${f(0)}${f(8)}${f(4)}`;
};
/**
 * The dominant colour of a server icon, made readable as an accent (medium light, saturated), or null when the icon
 * is grey, black or white. Pixels are grouped by hue in 12 buckets of 30 degrees, each weighted by how colourful it is.
 */
const iconAccent = (img) => {
  const n = 32, c = document.createElement("canvas");
  c.width = c.height = n;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, n, n);
  const d = ctx.getImageData(0, 0, n, n).data, bins = new Map();
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 128) continue;
    const [hue, s, l] = rgbToHsl(d[i], d[i + 1], d[i + 2]);
    if (s < 0.25 || l < 0.12 || l > 0.92) continue;
    const w = s * (1 - Math.abs(l - 0.5)), b = bins.get(Math.floor(hue / 30)) ?? { w: 0, r: 0, g: 0, b: 0 };
    b.w += w; b.r += d[i] * w; b.g += d[i + 1] * w; b.b += d[i + 2] * w;
    bins.set(Math.floor(hue / 30), b);
  }
  const best = [...bins.values()].sort((a, b) => b.w - a.w)[0];
  if (!best || best.w < n * n * 0.03) return null; // a few coloured pixels on a grey logo are not a colour
  const [hue, s] = rgbToHsl(best.r / best.w, best.g / best.w, best.b / best.w);
  return hslToHex(hue, Math.max(0.55, Math.min(0.9, s)), 0.64);
};
const fmtMin = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const toMinutes = (hhmm) => {
  const [hh, mm] = String(hhmm).split(":").map(Number);
  return (hh || 0) * 60 + (mm || 0);
};
const newer = (a, b) => { // is version a newer than b?
  const pa = String(a).split(".").map(Number), pb = String(b).split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0);
  return false;
};

/** "Ctrl+Alt+D" built from a keydown event, or "" while only modifiers are held. */
const comboOf = (e) => {
  if (["Control", "Alt", "Shift", "Meta"].includes(e.key)) return "";
  const parts = [];
  if (e.ctrlKey) parts.push("Ctrl");
  if (e.altKey) parts.push("Alt");
  if (e.shiftKey) parts.push("Shift");
  if (e.metaKey) parts.push("Meta");
  parts.push(e.key.length === 1 ? e.key.toUpperCase() : e.key);
  return parts.join("+");
};

const CSS = `
:root{
--es-accent:var(--brand-500,#5865f2);
--es-ink:var(--eclipse-ink,#fff);
--es-text:var(--text-default,var(--text-normal,#dbdee1));
--es-strong:var(--text-strong,var(--header-primary,#fff));
--es-sub:var(--text-subtle,var(--header-secondary,#b5bac1));
--es-muted:var(--text-muted,#949ba4);
--es-bg:var(--background-base-low,var(--background-primary,#313338));
--es-card:var(--background-base-lowest,var(--background-tertiary,#1e1f22));
--es-card2:var(--background-base-lower,var(--background-secondary,#2b2d31));
--es-float:var(--background-surface-higher,var(--background-floating,#111214));
--es-line:var(--border-normal,var(--background-modifier-accent,#4e5058));
--es-edge:var(--border-strong,var(--border-normal,rgba(127,127,127,.35)));
--es-border:var(--border-subtle,rgba(127,127,127,.2));
--es-hover:var(--background-mod-subtle,var(--background-modifier-hover,rgba(255,255,255,.08)));
--es-icon:var(--interactive-icon-default,var(--interactive-normal,#b5bac1));
--es-icon-hover:var(--interactive-icon-hover,var(--interactive-hover,#fff));
}
#molotovah-toolbar{position:fixed;top:4px;right:219px;height:32px;z-index:9999;display:flex;-webkit-app-region:no-drag}
.es-btn{height:32px;width:36px;display:flex;align-items:center;justify-content:center;
  border:0;background:transparent;color:var(--es-icon);cursor:pointer;border-radius:6px}
.es-btn:hover{color:var(--es-icon-hover);background:var(--es-hover)}
.es-btn svg{width:20px;height:20px}
.es-modes{position:fixed;z-index:10000;width:316px;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;padding:10px;background:var(--es-float);border:1px solid var(--es-edge);border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.4);animation:es-in .14s ease}
.es-modes-now{display:block;padding:2px 4px;font-size:12px;color:var(--es-muted)}
.es-modes-now b{color:var(--es-strong);font-size:13px}
.es-modes-row{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
.es-modes button{border:0;border-radius:9px;background:transparent;color:var(--es-icon);cursor:pointer}
.es-modes-row button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:9px 0 7px;font-size:11px;font-weight:500}
.es-modes button:hover{background:var(--es-hover);color:var(--es-icon-hover)}
.es-modes-row button.on{color:var(--es-strong);background:color-mix(in srgb,var(--es-accent) 10%,transparent);box-shadow:inset 0 0 0 1.5px var(--es-accent)}
.es-modes-row button.on svg{color:var(--es-accent)}
.es-modes svg{width:18px;height:18px;flex:none}
.es-modes-foot{display:flex;gap:4px;padding-top:8px;border-top:1px solid var(--es-border)}
.es-modes-foot button{display:flex;align-items:center;gap:8px;height:32px;padding:0 10px;font-size:13px;font-weight:500;white-space:nowrap}
.es-modes-foot button:first-child{flex:1}
@keyframes es-in{from{opacity:0;transform:translateY(-4px)}}
.es-modal-back{position:fixed;inset:0;z-index:1001;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center}
.es-modal{width:min(820px,94vw);height:min(620px,88vh);display:flex;flex-direction:column;background:var(--es-bg);border:1px solid var(--es-edge);border-radius:16px;overflow:hidden}
.es-modal-head{flex:none;display:flex;align-items:center;gap:12px;padding:12px 14px 12px 20px;font-weight:700;font-size:16px;color:var(--es-strong);border-bottom:1px solid var(--es-border)}
.es-modal-x{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;border:0;background:transparent;color:var(--es-muted);font-size:16px;cursor:pointer}
.es-modal-x:hover{color:var(--es-text);background:var(--es-hover)}
.es-modal-body{flex:1;min-height:0}
.es-modal-body .es-wrap{height:100%}
.es-modal-head .es-chip{margin-left:auto}
.es-wrap{display:grid;grid-template-columns:208px minmax(0,1fr);min-height:0}
.es-nav{display:flex;flex-direction:column;gap:2px;padding:12px 10px;border-right:1px solid var(--es-border)}
.es-nav button{white-space:nowrap;display:flex;align-items:center;gap:10px;min-height:36px;padding:0 10px;border:0;border-radius:9px;background:transparent;color:var(--es-muted);font-size:14px;font-weight:500;text-align:left;cursor:pointer}
.es-nav button:hover{background:var(--es-hover);color:var(--es-text)}
.es-nav button.on{color:var(--es-strong);background:color-mix(in srgb,var(--es-accent) 8%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--es-accent) 55%,transparent)}
.es-nav svg{width:18px;height:18px;flex:none}
.es-nav button.on svg{color:var(--es-accent)}
.es-page{min-width:0;display:flex;flex-direction:column;gap:16px;padding:16px 10px 20px 20px;overflow-y:auto;scrollbar-gutter:stable;scrollbar-width:thin;scrollbar-color:var(--es-line) transparent}
.es-hero{display:flex;align-items:center;gap:18px;padding:2px 2px 0}
.es-dial{position:relative;flex:none;width:84px;height:84px}
.es-dial svg{width:100%;height:100%;transform:rotate(-90deg)}
.es-dial b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:var(--es-strong)}
.es-hero-t{font-size:18px;font-weight:700;line-height:1.3;color:var(--es-strong)}
.es-hero .es-act{margin-top:8px}
.es-black{position:fixed;inset:0;z-index:2147483000;background:#000;cursor:none;animation:es-black .5s ease}
.es-black div{position:absolute;display:flex;flex-direction:column;align-items:center;gap:14px;color:#6a6a6a;font-size:30px;font-weight:300;letter-spacing:.06em;font-variant-numeric:tabular-nums;transition:opacity .6s ease}
.es-black svg{width:44px;height:44px;color:color-mix(in srgb,var(--es-accent) 60%,#000)}
@keyframes es-black{from{opacity:0}}
.es-btn:focus-visible,.es-modes button:focus-visible,.es-nav button:focus-visible,.es-item:focus-visible,.es-more summary:focus-visible,.es-seg button:focus-visible,.es-act:focus-visible,.es-dot:focus-visible,.es-modal-x:focus-visible{outline:2px solid var(--es-accent);outline-offset:1px}
.es-item:focus-visible,.es-more summary:focus-visible{outline-offset:-3px;border-radius:10px}
.es-switch input:focus-visible + span{outline:2px solid var(--es-accent);outline-offset:2px}
@media (prefers-reduced-motion:reduce){.es-modes,.es-black{animation:none}.es-more .es-go{transition:none}}
@media (max-width:720px){.es-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.es-wrap{grid-template-columns:52px minmax(0,1fr)}.es-nav button{position:relative;padding:0;justify-content:center}.es-nav span{display:none}.es-n{position:absolute;top:4px;right:3px;min-width:8px;width:8px;height:8px;padding:0;font-size:0;background:var(--es-accent)}.es-rel{grid-template-columns:minmax(0,1fr);gap:6px}.es-rel-v{position:static}.es-upfoot{flex-wrap:wrap}.es-row{flex-wrap:wrap}}
.es-chip{font-size:12px;font-weight:600;color:var(--es-sub);border:1px solid var(--es-edge);border-radius:999px;padding:3px 10px;white-space:nowrap}
.es-sect{display:flex;flex-direction:column;gap:10px}
.es-card-title{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--es-muted)}
.es-card{background:var(--es-card2);border:1px solid var(--es-edge);border-radius:12px;overflow:hidden}
.es-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:11px 16px;border-top:1px solid var(--es-border)}
.es-row:first-child{border-top:0}
.es-row.sub{padding-left:32px;background:color-mix(in srgb,var(--es-text) 4%,transparent)}
.es-lab{flex:1;min-width:0}
.es-row-title{color:var(--es-strong);font-size:14px;font-weight:500}
.es-desc{color:var(--es-muted);font-size:12px;margin-top:2px;line-height:1.35;overflow-wrap:anywhere}
.es-note{padding:10px 16px;font-size:12px;color:var(--es-muted)}
.es-num{display:flex;align-items:center;gap:8px;flex:none}
.es-num .es-in.es-in{width:70px;box-sizing:border-box}
.es-num .es-desc{margin:0}
.es-chip b{color:var(--es-strong)}
.es-need{border-top:1px solid var(--es-edge)}
.es-need .es-row-title{font-weight:400;color:var(--es-text)}
.es-srv{display:inline-flex;align-items:center;justify-content:center;background:var(--es-muted)}
.es-dot.es-pick{position:relative;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;border:1.5px dashed var(--es-muted);color:var(--es-muted);font-size:15px;font-weight:600;line-height:1}
.es-dot.es-pick.on{border:2px solid var(--es-text)}
.es-dot.es-pick:hover{color:var(--es-text);border-color:var(--es-text)}
.es-pick input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;padding:0;border:0}
.es-seg{display:flex;background:var(--es-card);box-shadow:inset 0 0 0 1px var(--es-border);border-radius:8px;padding:3px;gap:2px;flex:none}
.es-seg button{border:0;background:transparent;color:var(--es-muted);padding:6px 12px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:500;white-space:nowrap}
.es-seg button.on{color:var(--es-strong);background:color-mix(in srgb,var(--es-accent) 12%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--es-accent) 60%,transparent)}
.es-time{background:var(--es-card);color:var(--es-text);border:1px solid var(--es-border);border-radius:8px;padding:6px 10px;font-size:14px}
:root{--es-lit:#c98500;--es-dim:#7a6bf0}
.theme-light{--es-lit:#b87500;--es-dim:#5846e8}
.es-nav .es-nav-end{margin-top:auto}
.es-nav-sup svg{color:#e0567f}
.es-pad{padding:14px 16px;display:flex;flex-direction:column;gap:12px}
.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px;color:var(--es-muted)}
.es-cmp{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px 12px;align-items:center;font-size:13px;color:var(--es-text)}
.es-cmp b{font-variant-numeric:tabular-nums;color:var(--es-strong);text-align:right}
.es-bar{display:flex;gap:2px;height:14px}
.es-bar i,.es-day i{display:block;border-radius:3px;min-width:2px;min-height:2px;box-sizing:border-box}
.es-i-full{background:var(--es-lit)}
.es-i-dim{background:var(--es-dim)}
.es-i-black{background:#000;border:1px solid var(--es-muted)}
.es-legend{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:12px;color:var(--es-muted)}
.es-legend span{display:flex;align-items:center;gap:6px}
.es-legend i{width:10px;height:10px;border-radius:3px;box-sizing:border-box}
.es-legend b{color:var(--es-text)}
.es-days{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:6px}
.es-day{display:flex;flex-direction:column;align-items:center;gap:5px;padding:4px 0;border:0;border-radius:6px;background:transparent;color:var(--es-muted);font-size:11px;font-variant-numeric:tabular-nums;cursor:default}
.es-day:hover,.es-day:focus-visible{background:var(--es-hover);color:var(--es-strong);outline:none}
.es-day span{display:flex;flex-direction:column;justify-content:flex-end;gap:2px;width:16px;height:84px}
.es-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.es-tile{padding:12px 14px;background:var(--es-card2);border:1px solid var(--es-edge);border-radius:12px;font-size:12px;color:var(--es-muted)}
.es-tile b{display:block;font-size:18px;color:var(--es-strong);white-space:nowrap}
.es-support{display:flex;flex-direction:column;align-items:center;gap:12px;padding:44px 32px;text-align:center}
.es-support > svg,.es-support > span svg{width:40px;height:40px;color:#e0567f}
.es-support .es-desc{font-size:13px;max-width:440px;line-height:1.5}
.es-support .es-sw{margin-top:6px;flex-wrap:wrap;justify-content:center}
.es-impact{font-size:14px;font-weight:500;color:var(--es-strong)}
a.es-act{display:inline-block;text-decoration:none}
.es-act.big{padding:10px 18px;font-size:14px;border-radius:9px}
.es-act.danger{background:#d83c3e;color:#fff}
.es-n{flex:none;margin-left:auto;min-width:18px;box-sizing:border-box;padding:1px 6px;border-radius:9px;font-size:11px;font-style:normal;font-weight:700;line-height:16px;text-align:center;color:var(--es-strong);background:color-mix(in srgb,var(--es-accent) 24%,transparent)}
.es-n.upd{color:var(--es-ink);background:var(--es-accent)}
.es-btn{position:relative}
.es-btn.upd::after{content:"";position:absolute;top:5px;right:6px;width:7px;height:7px;border-radius:50%;background:var(--status-danger,#f23f43)}
.es-modes-upd button{color:var(--es-strong)}
.es-modes-upd svg{color:var(--es-accent)}
.es-ic{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:8px;color:var(--es-accent);background:color-mix(in srgb,var(--es-accent) 14%,transparent)}
.es-ic svg{width:16px;height:16px}
.es-go{display:flex;flex:none;color:var(--es-muted)}
.es-go svg{width:16px;height:16px}
.es-up{display:flex;align-items:center;gap:12px;padding:12px 16px;border-top:1px solid var(--es-border)}
.es-up:first-child{border-top:0}
.es-up.has{background:color-mix(in srgb,var(--es-accent) 8%,transparent)}
.es-up.has .es-row-title{font-weight:700}
.es-up ul{margin:6px 0 0;padding-left:18px;list-style:disc;font-size:13px;line-height:1.5;color:var(--es-text)}
.es-err{padding:10px 16px;border-top:1px solid var(--es-border);font-size:13px;color:var(--status-danger,#f23f43);overflow-wrap:anywhere}
.es-upfoot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px;border-top:1px solid var(--es-border);font-size:12px;color:var(--es-muted)}
.es-rel{display:grid;grid-template-columns:92px minmax(0,1fr);gap:14px;align-items:start}
.es-rel-v{position:sticky;top:0;display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding-top:12px;font-size:12px;color:var(--es-muted)}
.es-rel-v b{font-size:16px;font-variant-numeric:tabular-nums;color:var(--es-strong)}
.es-tag{margin-top:3px;padding:1px 7px;border-radius:9px;font-size:11px;font-weight:700;color:var(--es-strong);background:color-mix(in srgb,var(--es-accent) 24%,transparent)}
.es-item{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:12px 16px;border:0;border-top:1px solid var(--es-border);background:transparent;font-family:inherit;text-align:left}
.es-item:first-child{border-top:0}
.es-item .es-row-title,.es-item .es-desc{display:block;overflow-wrap:anywhere}
button.es-item{cursor:pointer}
button.es-item:hover,.es-more summary:hover{background:var(--es-hover)}
.es-more summary{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 16px;font-size:14px;font-weight:500;color:var(--es-strong);cursor:pointer;list-style:none}
.es-more summary::-webkit-details-marker{display:none}
.es-row + .es-more summary{border-top:1px solid var(--es-border)}
.es-more .es-go{transition:transform .15s}
.es-more[open] .es-go{transform:rotate(90deg)}
.es-page > *{flex:none}
.es-act{white-space:nowrap;border:0;border-radius:6px;padding:7px 14px;font-size:13px;font-weight:500;cursor:pointer;background:var(--es-accent);color:var(--es-ink)}
.es-act.ghost{background:var(--es-hover);color:var(--es-text)}
.es-act:hover{filter:brightness(1.1)}
.es-act:disabled{opacity:.6;cursor:default}
.es-in{background:var(--es-card);color:var(--es-text);border:1px solid var(--es-border);border-radius:8px;padding:6px 10px;font-size:14px;width:110px}
.es-key{width:170px;text-align:center;cursor:pointer}
.es-sw{display:flex;gap:6px;align-items:center;flex-wrap:nowrap;justify-content:flex-end;flex:none}
.es-dot{width:24px;height:24px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0}
.es-dot.on{border-color:var(--es-text);box-shadow:0 0 0 2px var(--es-card2) inset}
.es-city{position:relative;width:240px;flex:none}
.es-city .es-in{width:100%;box-sizing:border-box}
.es-pop{position:absolute;right:0;top:100%;margin-top:4px;width:100%;max-height:220px;overflow:auto;z-index:5;background:var(--es-float);border:1px solid var(--es-border);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.4)}
.es-opt{padding:7px 10px;cursor:pointer;font-size:14px;color:var(--es-text)}
.es-opt:hover,.es-opt.on{background:var(--es-hover)}
.es-opt small{display:block;color:var(--es-muted);font-size:12px}
.es-pop .es-note{padding:7px 10px;font-size:13px}
.es-switch{position:relative;width:40px;height:24px;flex:none}
.es-switch input{opacity:0;position:absolute;inset:0;margin:0;cursor:pointer;z-index:1}
.es-switch span{position:absolute;inset:0;border-radius:12px;background:var(--es-line);transition:background .15s}
.es-switch span::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .15s}
.es-switch input:checked + span{background:var(--status-positive,#23a55a)}
.es-switch input:checked + span::after{transform:translateX(16px)}
`;

const ICONS = {
  stats: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 20v-6M12 20V5M19 20v-9"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.800A4.5 4.5 0 0 1 20 9c0 6.1-8 11-8 11z"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16v9H4zM3 7.500h18V11H3zM12 7.500V20M12 7.500C9 7.500 7.500 6.500 7.500 5S9.500 3 12 7.500C14.500 3 16.500 3.500 16.500 5S15 7.500 12 7.500z"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.500 10.500 12 15l4.500-4.500M5 19.500h14"/></svg>',
  go: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  oled: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5.5c0 4.3 2.9 7.6 7 9.5 4.1-1.9 7-5.2 7-9.500V6z"/><path d="M14.5 14.300a4 4 0 0 1-4.9-5.2 4 4 0 1 0 4.9 5.200z" fill="currentColor" stroke="none"/></svg>',
  look: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/></svg>',
  blackout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2" fill="currentColor"/><path d="M8 20h8M12 16v4"/></svg>',
  ring: '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor"><circle cx="22" cy="22" r="17" stroke-width="1.5" opacity=".45"/><path d="M39 22a17 17 0 0 0-17-17" stroke-width="3" stroke-linecap="round"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  auto: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20V2z"/><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 4v4M4.5 10.5l2 2M19.5 10.5l-2 2M2 14h2M20 14h2"/></svg>',
  day: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  options: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
  night: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 14.5A8.5 8.5 0 0 1 9.5 3.6a8.5 8.5 0 1 0 10.9 10.9z"/></svg>',
};

// tiny DOM builder
const h = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "style") e.style.cssText = v;
    else e[k] = v;
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
};

// Shared title bar toolbar: every molotovah plugin adds its button here, so the buttons sit side by side
const getToolbar = () => {
  let bar = document.getElementById("molotovah-toolbar");
  if (!bar) { bar = h("div", { id: "molotovah-toolbar" }); document.body.append(bar); }
  return bar;
};
const releaseToolbar = () => {
  const bar = document.getElementById("molotovah-toolbar");
  if (bar && !bar.children.length) bar.remove();
};



module.exports = class EclipseSwitch {
  constructor() {
    const saved = BdApi.Data.load("EclipseSwitch", "cfg");
    // no saved options but already enabled: an update for someone who never changed anything, not a first install
    const known = saved || BdApi.Plugins.isEnabled("EclipseSwitch");
    this.cfg = { ...DEFAULTS, ...(known ? LEGACY : {}), ...saved };
    // an option added to the levels: someone who picked a level gets it, someone with a mix of their own does not
    if (known && !("restChat" in (saved ?? {}))) this.cfg.restChat = [PRESETS.balanced, PRESETS.max].some((p) => Object.entries(p).every(([k, v]) => k === "restChat" || this.cfg[k] === v));
    this.fresh = !known;
    this.unsaved = Object.keys(this.cfg).some((k) => !(k in (saved ?? {})));
    this.lastTarget = null; // last "day"/"night" we applied: we only act when it changes
    this.lastActivity = Date.now();
    this.stats = { since: Date.now(), total: {}, days: {}, ...BdApi.Data.load("EclipseSwitch", "stats") };
    this.remoteVersion = null; // filled by "Check for updates"
  }

  // ── helpers ──

  save() { BdApi.Data.save("EclipseSwitch", "cfg", this.cfg); }

  lang() {
    if (this.cfg.language !== "auto") return this.cfg.language;
    const loc = document.documentElement.lang || navigator.language || "en";
    return String(loc).toLowerCase().startsWith("fr") ? "fr" : "en";
  }

  t(key, vars = {}) {
    let s = I18N[this.lang()]?.[key] ?? I18N.en[key] ?? key;
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
    return s;
  }

  coords() {
    const c = this.cfg.city === "custom" ? null : CITIES[this.cfg.city];
    return c ? { lat: c[1], lon: c[2] } : { lat: Number(this.cfg.lat) || 0, lon: Number(this.cfg.lon) || 0 };
  }

  /** What the mode alone says the theme should be right now. */
  baseTarget() {
    const { mode, dayStart, nightStart } = this.cfg;
    if (mode === "day" || mode === "night") return mode;
    if (mode === "system") return window.matchMedia("(prefers-color-scheme: light)").matches ? "day" : "night";
    const now = new Date();
    const m = now.getHours() * 60 + now.getMinutes();
    if (mode === "sun") {
      const { lat, lon } = this.coords();
      const sun = sunTimes(now, lat, lon);
      if (sun.polar) return sun.polar;
      const rise = (sun.rise + Number(this.cfg.riseOffset || 0) + 1440) % 1440;
      const set = (sun.set + Number(this.cfg.setOffset || 0) + 1440) % 1440;
      return (rise <= set ? m >= rise && m < set : m >= rise || m < set) ? "day" : "night";
    }
    const d = toMinutes(dayStart), n = toMinutes(nightStart);
    return (d <= n ? m >= d && m < n : m >= d || m < n) ? "day" : "night"; // also handles a night running past midnight
  }

  /** A Discord store, looked up once (not on every tick). */
  store(name) {
    this.stores ??= {};
    return (this.stores[name] ??= BdApi.Webpack.getStore(name));
  }

  /** The smart rules can only push towards night, and never override a manual Day/Night. */
  forcedNight() {
    if (!["auto", "sun", "system"].includes(this.cfg.mode)) return false;
    try {
      const store = (n) => this.store(n);
      if (this.cfg.ruleVoice && store("SelectedChannelStore")?.getVoiceChannelId?.()) return true;
      if (this.cfg.ruleGame) {
        const games = store("RunningGameStore")?.getRunningGames?.();
        if (games?.length) return true;
      }
    } catch (err) {
      console.warn("[EclipseSwitch] rule check failed", err);
    }
    return false;
  }

  /** When the schedule flips next ("HH:MM"), for the status chip; null when nothing is planned (manual, system, polar day or night). */
  nextSwitch() {
    const { mode } = this.cfg;
    if (mode === "auto") return this.baseTarget() === "day" ? this.cfg.nightStart : this.cfg.dayStart;
    if (mode !== "sun") return null;
    const { lat, lon } = this.coords();
    const sun = sunTimes(new Date(), lat, lon);
    if (sun.polar) return null;
    const rise = (sun.rise + Number(this.cfg.riseOffset || 0) + 1440) % 1440, set = (sun.set + Number(this.cfg.setOffset || 0) + 1440) % 1440;
    return fmtMin(this.baseTarget() === "day" ? set : rise);
  }

  /** Why a smart rule holds the night right now ("voice" or "game"), or null. */
  nightReason() {
    if (this.baseTarget() !== "day" || !this.forcedNight()) return null;
    return this.cfg.ruleVoice && this.stores?.SelectedChannelStore?.getVoiceChannelId?.() ? "voice" : "game";
  }

  target() {
    const base = this.baseTarget();
    return base === "day" && this.forcedNight() ? "night" : base;
  }

  isLightNow() {
    return document.documentElement.classList.contains("theme-light");
  }

  /** The exact theme on screen. Midnight and Darker may come with the theme-dark class, so they are tested first. */
  shownTheme() {
    return ["light", "midnight", "darker", "dark"].find((name) => document.documentElement.classList.contains(`theme-${name}`)) ?? null;
  }

  themeFor(target) {
    return target === "day" ? "light" : this.cfg.nightTheme;
  }

  // ── changing Discord's theme ──

  /** Look up the helper lazily: it only exists once Discord has loaded it. */
  findSetters() {
    // Discord's own Appearance helper: handles both synced and device-only theme settings
    if (!this.settingsUtils) this.settingsUtils = BdApi.Webpack.getModule((m) => typeof m?.updateTheme === "function", { searchExports: true });
  }

  async applyTheme(target) {
    this.findSetters();
    const name = this.themeFor(target);
    try {
      if (this.settingsUtils) {
        // cross-fade through a GPU snapshot (cheap); a global `* { transition }` rule made the switch crawl
        const change = () => this.settingsUtils.updateTheme(name);
        if (this.cfg.fade && document.startViewTransition) document.startViewTransition(change);
        else change();
        return true;
      }
    } catch (err) {
      console.error("[EclipseSwitch] could not set the theme", err);
    }
    return false;
  }

  /** Make Discord match the target. `force` re-applies even if we already did. */
  async sync(force = false, announce = false) {
    const target = this.target();
    // while Discord is still loading (this.booting) we re-check every time: its own saved theme may land after ours
    if (!force && !this.booting && target === this.lastTarget) return;
    // the exact theme, not just light or dark: Discord often restarts in Dark when the night theme is Midnight
    const alreadyRight = this.shownTheme() === this.themeFor(target);
    if (alreadyRight && !force) { this.lastTarget = target; return; }
    const ok = await this.applyTheme(target);
    if (ok) this.lastTarget = target; // a failed attempt (helper not loaded yet) must be retried, not remembered
    if (!ok) { if (!this.booting) BdApi.UI.showToast(this.t("toast.fail"), { type: "error", timeout: 6000 }); }
    else if (announce) BdApi.UI.showToast(`${this.t(`mode.${this.cfg.mode}`)} · ${this.t(target === "day" ? "toast.day" : "toast.night")}`, { type: "success" });
  }

  // ── companion theme ──

  themeInfo() {
    const theme = BdApi.Themes.get(THEME_ID);
    return { installed: !!theme, enabled: !!theme && BdApi.Themes.isEnabled(THEME_ID), version: theme?.version ?? "?" };
  }

  async fetchTheme() {
    const res = await BdApi.Net.fetch(THEME_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const css = await res.text();
    // refuse anything that does not look like our theme (error page, captive portal...)
    if (!/@name\s+Eclipse\b/.test(css.slice(0, 800)) || !css.includes("--eclipse-")) throw new Error("unexpected content");
    return css;
  }

  /** Download Eclipse into the BetterDiscord themes folder; a first install enables it too, an update leaves that alone. Throws on any problem. */
  async installTheme() {
    const css = await this.fetchTheme(), had = !!BdApi.Themes.get(THEME_ID);
    const fs = require("fs"), path = require("path");
    const file = path.join(BdApi.Themes.folder, "Eclipse.theme.css");
    fs.writeFileSync(file, fs.existsSync(file) ? keepTweaks(fs.readFileSync(file, "utf8"), css) : css);
    // BetterDiscord picks the file up on its own: wait for it before enabling
    for (let i = 0; i < 50 && !BdApi.Themes.get(THEME_ID); i++) await new Promise((r) => setTimeout(r, 100));
    if (!BdApi.Themes.get(THEME_ID)) throw new Error("BetterDiscord did not load the file");
    if (!had && !BdApi.Themes.isEnabled(THEME_ID)) BdApi.Themes.enable(THEME_ID);
    this.remoteVersion = null;
    this.renderButton();
  }

  /** First install only, once: offer the companion theme. Nothing is downloaded without a click. */
  offerTheme() {
    if (this.themeInfo().installed || !BdApi.UI.showNotice) return;
    const install = async (close) => {
      close();
      BdApi.UI.showToast(this.t("theme.busy"));
      try { await this.installTheme(); this.applyLook(); BdApi.UI.showToast(this.t("toast.themeOk"), { type: "success" }); }
      catch (err) { BdApi.UI.showToast(this.t("toast.themeFail", { error: err.message }), { type: "error", timeout: 6000 }); }
    };
    this.closeOffer = BdApi.UI.showNotice(this.t("theme.offer"), { type: "info", buttons: [
      { label: this.t("theme.install"), onClick: install },
      { label: this.t("theme.later"), onClick: (close) => close() },
    ] });
  }

  /** Read the published version without installing anything. */
  async checkThemeUpdate() {
    const css = await this.fetchTheme();
    this.remoteVersion = /@version\s+([\d.]+)/.exec(css.slice(0, 800))?.[1] ?? null;
  }

  // ── updates of the plugin and of the theme ──

  localVersion() { return BdApi.Plugins.get("EclipseSwitch")?.version ?? CHANGELOG[0].v; }

  /** The published plugin file, read as text. */
  async fetchPlugin() {
    const res = await BdApi.Net.fetch(PLUGIN_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const js = await res.text(), version = /@version\s+([\d.]+)/.exec(js.slice(0, 800))?.[1];
    // refuse anything that does not look like this plugin, or that is cut short
    if (!/@name\s+EclipseSwitch\b/.test(js.slice(0, 800)) || !version || !js.includes("module.exports") || !js.trimEnd().endsWith("};")) throw new Error("unexpected content");
    return { js, version };
  }

  /** New features of the published file that the installed version does not have: read as text, never run. */
  readNews(js) {
    const out = [], from = js.indexOf("const CHANGELOG = ["), text = js.slice(from, js.indexOf("\n];", from));
    if (from < 0) return out;
    for (const part of text.split(/\n  \{ v: /).slice(1)) {
      const v = /^"([\d.]+)"/.exec(part)?.[1];
      if (!v || !newer(v, this.localVersion())) continue;
      for (const [line] of part.matchAll(/\["n"(?:, "(?:[^"\\]|\\.)*")+\]/g)) { try { const x = JSON.parse(line); if (x[1] && x[2]) out.push(x); } catch {} }
    }
    return out;
  }

  /** Read both published versions without installing anything. */
  async checkUpdates() {
    const { js, version } = await this.fetchPlugin();
    this.pluginVersion = version;
    this.pluginNews = this.readNews(js);
    if (this.themeInfo().installed) await this.checkThemeUpdate();
    this.checkedAt = Date.now();
    this.renderButton();
  }

  /** The published version of "plugin" or "theme" when it is newer than the installed one, else "". */
  updateOf(what) {
    const theme = this.themeInfo(), [remote, local] = what === "plugin" ? [this.pluginVersion, this.localVersion()] : [theme.installed && this.remoteVersion, theme.version];
    return remote && newer(remote, local) ? remote : "";
  }

  hasUpdate() { return !!(this.updateOf("plugin") || this.updateOf("theme")); }

  /** Write the published plugin over the installed one: BetterDiscord loads it by itself. */
  async installPlugin(quiet = false) {
    const { js, version } = await this.fetchPlugin();
    if (quiet && this.inUse()) return false; // a window was opened meanwhile: later
    this.cfg.openNews = quiet ? "" : version;
    this.save();
    this.mark();
    this.saveStats();
    const fs = require("fs"), path = require("path");
    fs.writeFileSync(path.join(BdApi.Plugins.folder, "EclipseSwitch.plugin.js"), js);
    this.pluginVersion = null;
    return true;
  }

  inUse() { return !!(this.modal || this.pop || this.black || this.panel?.isConnected); }

  /** The option of Settings: install what was found, never under the user's hands, and only one try per version. */
  async autoInstall() {
    if (!this.cfg.updateCheck || !this.cfg.autoUpdate || this.installing) return;
    this.installing = true;
    this.tried ??= new Set();
    try {
      for (const what of ["theme", "plugin"]) {
        const v = this.updateOf(what), id = `${what} ${v}`;
        if (!v || this.tried.has(id) || this.inUse()) continue;
        this.tried.add(id);
        try { if (await (what === "theme" ? this.installTheme() : this.installPlugin(true)) === false) this.tried.delete(id); }
        catch (e) { console.warn("[EclipseSwitch] automatic update failed", e); }
      }
    } finally { this.installing = false; }
  }

  /** First start of a version: open its notes after a click on Update, one line otherwise. */
  greet() {
    const cur = this.localVersion(), prev = this.cfg.lastVersion;
    if (prev === cur) return;
    this.cfg.newsSeen ||= cur; // a first install has nothing to catch up on
    this.cfg.lastVersion = cur;
    const asked = this.cfg.openNews === cur;
    this.cfg.openNews = "";
    this.save();
    if (prev && newer(cur, prev)) this.greetTimer = setTimeout(() => (asked ? this.openOptions("news") : BdApi.UI.showToast(this.t("upd.done", { version: cur }), { type: "info", timeout: 8000 })), asked ? 800 : 5000);
  }

  /** New features not read yet. */
  unread() { return CHANGELOG.filter((c) => newer(c.v, this.cfg.newsSeen || CHANGELOG[0].v)).reduce((n, c) => n + c.c.filter((x) => x[0] === "n").length, 0); }

  // ── look: accent, density, immersive mode, burn-in guard (styles the Eclipse theme) ──

  accentColor() {
    const a = this.cfg.accent;
    if (a === "server") return this.serverColor ?? null; // no server open, or a grey icon: the theme's own accent
    return ACCENTS[a] ?? (/^#[0-9a-f]{6}$/i.test(a) ? a : null);
  }

  /** The accent taken from a server's icon, computed once per icon (the CDN serves it with CORS, as Discord shows it). */
  async serverAccentFor(gid) {
    const icon = this.store("GuildStore")?.getGuild?.(gid)?.icon;
    if (!icon) return null;
    const key = `${gid}:${icon}`;
    this.iconCache ??= new Map();
    if (!this.iconCache.has(key)) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = `https://cdn.discordapp.com/icons/${gid}/${icon}.png?size=64`;
      this.iconCache.set(key, img.decode().then(() => iconAccent(img)).catch(() => null));
    }
    return this.iconCache.get(key);
  }

  /** Server accent: follow the open server, cross-fading like a theme change. Messages (no server) get the theme's accent. */
  async updateServerAccent() {
    if (this.cfg.accent !== "server") return;
    const seq = (this.accentSeq = (this.accentSeq ?? 0) + 1);
    const gid = this.store("SelectedGuildStore")?.getGuildId?.();
    const color = gid ? await this.serverAccentFor(gid) : null;
    if (seq !== this.accentSeq || this.cfg.accent !== "server" || color === this.serverColor) return; // a newer switch won
    this.serverColor = color;
    const change = () => this.applyLook();
    if (this.cfg.fade && document.startViewTransition && !document.hidden) document.startViewTransition(change);
    else change();
  }

  /** Our theme variables live in their own style sheet: Discord rewrites the style attribute of <html> when its theme changes. */
  setVars(vars) {
    Object.assign((this.vars ??= {}), vars);
    const css = Object.entries(this.vars).filter(([, v]) => v).map(([k, v]) => `${k}:${v};`).join("");
    if (css === this.varsCss) return;
    this.varsCss = css;
    BdApi.DOM.removeStyle("EclipseSwitch-vars");
    if (css) BdApi.DOM.addStyle("EclipseSwitch-vars", `:root:root:root{${css}}`);
  }

  applyLook() {
    const root = document.documentElement, c = this.cfg;
    const accent = this.accentColor();
    this.setVars({ "--eclipse-night-accent": accent, "--eclipse-day-accent": accent && `color-mix(in srgb, ${accent} 72%, #000)` });
    const attr = (name, value) => (value ? root.setAttribute(name, value) : root.removeAttribute(name));
    attr("data-eclipse-density", c.density === "normal" ? "" : c.density);
    attr("data-eclipse-hide", [c.hideRail && "rail", c.hideMembers && "members"].filter(Boolean).join(" "));
    attr("data-eclipse-burnin", c.burnin ? "on" : "");
    attr("data-eclipse-layout", c.layout === "flat" ? "flat" : "");
    attr("data-eclipse-text", c.textLight === "normal" ? "" : c.textLight);
    attr("data-eclipse-warm", c.warm === "off" ? "" : c.warm);
    attr("data-eclipse-media", c.mediaDim ? "dim" : "");
    this.trackActivity(c.burnin || c.blackout > 0);
    this.updateIdle();
    this.updateShift();
  }

  clearLook() {
    const root = document.documentElement;
    BdApi.DOM.removeStyle("EclipseSwitch-vars");
    this.vars = this.varsCss = undefined;
    this.shiftStep = -1; // BetterDiscord keeps the instance on disable/enable: forget the step so start() sets the drift again
    for (const a of ["data-eclipse-density", "data-eclipse-hide", "data-eclipse-burnin", "data-eclipse-idle", "data-eclipse-layout", "data-eclipse-text", "data-eclipse-warm", "data-eclipse-media"]) root.removeAttribute(a);
  }

  // ── statistics: how long the fixed areas were at full light, dimmed or black while Discord was on screen ──

  /** What the fixed areas look like now; null while Discord is not on screen (nothing is counted). */
  lightNow() {
    if (document.hidden) return null;
    if (this.black) return "black";
    const theme = this.themeInfo(); // the dimming rules are in the theme: without it nothing is dimmed
    const works = theme.enabled && (!this.isLightNow() || !newer(THEME_MIN, theme.version)); // before 2.1 the day theme did not get darker
    return works && document.documentElement.hasAttribute("data-eclipse-idle") ? "dim" : "full";
  }

  /** Charge the time since the last call to the state we were in, then note the new state. Called at every change and every 30 s. */
  mark() {
    const now = Date.now(), sec = (now - (this.markedAt ?? now)) / 1000;
    if (this.light && sec > 0 && sec < 120) { // a longer gap means the PC was asleep
      this.count(this.light, sec);
      if (this.pure) this.count("night", sec);
    }
    this.markedAt = now;
    this.light = this.lightNow();
    this.pure = document.documentElement.classList.contains("theme-midnight");
  }

  count(what, n = 1) {
    const day = (this.stats.days[dayKey()] ??= { ...NO_TIME });
    day[what] = (day[what] ?? 0) + n;
    this.stats.total[what] = (this.stats.total[what] ?? 0) + n;
    if (Date.now() - (this.statsSavedAt ??= Date.now()) > 300000) this.saveStats(); // one write every five minutes at most
  }

  saveStats() {
    this.statsSavedAt = Date.now();
    const keys = Object.keys(this.stats.days).sort();
    for (const k of keys.slice(0, Math.max(0, keys.length - STATS_DAYS))) delete this.stats.days[k];
    BdApi.Data.save("EclipseSwitch", "stats", this.stats);
  }

  /** Rest, total and percentage of a day or of the totals. */
  restOf(x = {}) {
    const v = { ...NO_TIME, ...x }, rest = v.dim + v.black, total = v.full + rest;
    return { ...v, rest, total, pct: total ? Math.round((rest / total) * 100) : 0 };
  }

  updateIdle() {
    const root = document.documentElement;
    const still = Date.now() - this.lastActivity;
    const away = still > Math.max(1, Number(this.cfg.idleMinutes) || 5) * 60000;
    const idle = this.cfg.burnin && (away || (this.cfg.restBlur && !document.hasFocus() && still >= BLUR_DELAY));
    // "all" dims the messages too: never behind another window in use, nor while a video plays
    if (idle) root.setAttribute("data-eclipse-idle", away && this.cfg.restChat && !this.watching() ? "all" : "");
    else root.removeAttribute("data-eclipse-idle");
    this.mark();
  }

  // ── black screen: every pixel off while you are away, except a dim clock that never stays in one place ──

  /** A stream, a call video or a clip is on screen (looping GIFs do not count). */
  watching() {
    return [...document.querySelectorAll("video")].some((v) => !v.paused && !v.loop && v.readyState > 2 && v.clientWidth > 160);
  }

  updateBlackout() {
    if (this.black) return this.moveClock();
    const after = Number(this.cfg.blackout) || 0;
    if (after > 0 && Date.now() - this.lastActivity > after * 60000 && !this.watching()) this.blackout();
  }

  blackout() {
    if (this.black) return;
    this.closePopup();
    this.black = h("div", { class: "es-black" }, h("div", {}, h("span", { innerHTML: ICONS.ring }), h("span")));
    document.body.append(this.black);
    this.moveClock();
    // the hand that pressed the button is still moving: listen for the wake-up a moment later
    this.mark();
    this.count("blackouts");
    this.blackAC = new AbortController();
    const wake = (e) => { e.preventDefault(); e.stopImmediatePropagation(); this.wake(); }; // the key that wakes is not typed in Discord
    this.blackArm = setTimeout(() => {
      for (const ev of ACTIVITY_EVENTS) window.addEventListener(ev, wake, { capture: true, passive: false, signal: this.blackAC.signal });
    }, 900);
    this.clockTimer = setInterval(() => this.moveClock(), 30000);
  }

  wake() {
    if (!this.black) return;
    clearTimeout(this.blackArm);
    clearInterval(this.clockTimer);
    this.blackAC.abort();
    this.black.remove();
    this.black = null;
    this.lastActivity = Date.now();
    document.documentElement.removeAttribute("data-eclipse-idle");
    this.mark();
  }

  /** Another random place for the clock, twice a minute. */
  moveClock() {
    const box = this.black.firstChild;
    box.lastChild.textContent = new Date().toLocaleTimeString(this.lang(), { hour: "2-digit", minute: "2-digit" });
    box.style.left = `${5 + Math.random() * 75}%`;
    box.style.top = `${5 + Math.random() * 75}%`;
  }

  /**
   * Share of the window whose background is pure black, from a grid of points (our own window is skipped).
   * An estimate: pictures and icons count as lit, and a point on a line of text counts for the third its letters fill.
   */
  blackShare() {
    const cols = 48, rows = 30, seen = new Map();
    const lit = (el) => { // true = lit, false = black, null = see-through
      if (!seen.has(el)) {
        const c = getComputedStyle(el), m = c.backgroundColor.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0], a = m[3] ?? 1;
        const glow = Math.max(m[0], m[1], m[2]) * a * (c.backgroundColor.startsWith("color(") ? 255 : 1);
        seen.set(el, /^(IMG|VIDEO|CANVAS)$/.test(el.tagName) || c.backgroundImage.includes("url(") || (a > 0 && glow >= 1) ? true : a > 0.95 ? false : null);
      }
      return seen.get(el);
    };
    let black = 0;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const stack = document.elementsFromPoint(((x + 0.5) / cols) * innerWidth, ((y + 0.5) / rows) * innerHeight).filter((e) => !e.closest(".es-modal-back,.es-modes"));
      if (stack.map(lit).find((v) => v !== null) ?? false) continue;
      const top = stack[0], svg = top?.closest?.("svg");
      const text = !svg && [...(top?.childNodes ?? [])].some((n) => n.nodeType === 3 && n.data.trim());
      black += svg ? 0 : text ? 0.67 : 1;
    }
    return Math.round((black / (cols * rows)) * 100);
  }

  // ── title bar button ──

  renderButton() {
    this.button?.remove();
    this.button = null;
    releaseToolbar();
    if (!this.cfg.showButton) return;
    const mode = this.cfg.mode;
    const upd = this.hasUpdate();
    this.button = h("button", {
      class: `es-btn${upd ? " upd" : ""}`,
      title: this.t("tip", { mode: this.t(`mode.${mode}`) }) + (upd ? `\n${this.t("upd.menu")}` : ""),
      innerHTML: ICONS[mode],
      oncontextmenu: (e) => { e.preventDefault(); this.openOptions(); },
      onclick: () => this.togglePopup(),
    });
    getToolbar().append(this.button);
    this.button.style.order = "1";
  }

  /** Compact menu under the title bar button: one icon per mode, a hover tooltip explains each one. */
  togglePopup() {
    if (this.pop) return this.closePopup();
    const { dayStart, nightStart } = this.cfg;
    const tip = (m) => this.t(`pop.${m}`, { day: dayStart, night: nightStart });
    const pick = (mode) => { this.closePopup(); this.setMode(mode); };
    const action = (icon, label, run) => h("button", { title: label, onclick: () => { this.closePopup(); run(); } }, h("span", { style: "display:flex", innerHTML: ICONS[icon] }), h("span", { textContent: label }));
    const pop = h("div", { class: "es-modes", role: "menu" },
      this.statusLine("es-modes-now"),
      h("div", { class: "es-modes-row" }, MODES.map((m) => h("button", { class: m === this.cfg.mode ? "on" : "", role: "menuitemradio", ariaChecked: String(m === this.cfg.mode), title: tip(m), onclick: () => pick(m) },
        h("span", { style: "display:flex", innerHTML: ICONS[m] }), h("span", { textContent: this.t(`mode.${m}`) })))),
      this.hasUpdate() && h("div", { class: "es-modes-foot es-modes-upd" }, action("download", this.t("upd.menu"), () => this.openOptions("news"))),
      h("div", { class: "es-modes-foot" }, action("blackout", this.t("blackout.now"), () => this.blackout()), action("options", this.t("pop.options"), () => this.openOptions())));
    document.body.append(pop);
    const r = this.button.getBoundingClientRect();
    pop.style.top = `${r.bottom + 6}px`;
    pop.style.right = `${Math.max(8, innerWidth - r.right - 4)}px`;
    this.pop = pop;
    this.popAway = (e) => { if (!pop.contains(e.target) && !this.button.contains(e.target)) this.closePopup(); };
    this.popKey = (e) => { if (e.key === "Escape") { e.stopPropagation(); this.closePopup(); } };
    document.addEventListener("mousedown", this.popAway, true);
    document.addEventListener("keydown", this.popKey, true);
  }

  /** Right now, and what comes next: "Night · day at 07:00", or the rule holding the night. */
  statusLine(cls = "es-chip") {
    const state = this.target(), why = this.nightReason(), at = this.nextSwitch();
    const extra = why ? this.t(`now.${why}`) : at ? this.t(state === "day" ? "now.nextNight" : "now.nextDay", { at }) : "";
    return h("span", { class: cls }, h("b", { textContent: this.t(`now.${state}`) }), extra ? ` · ${extra}` : "");
  }

  closePopup() {
    if (!this.pop) return;
    document.removeEventListener("mousedown", this.popAway, true);
    document.removeEventListener("keydown", this.popKey, true);
    this.pop.remove();
    this.pop = null;
  }

  setMode(mode) {
    this.cfg.mode = mode;
    this.save();
    this.renderButton();
    this.sync(true, true);
  }

  /** The hotkey flips between Day and Night (manual modes). */
  toggleDayNight() {
    this.setMode(this.target() === "day" ? "night" : "day");
  }

  /** Show the settings in a modal (right-click on the title bar button). */
  openOptions(tab) {
    if (this.modal) return;
    if (tab) this.tab = tab;
    const close = () => { document.removeEventListener("keydown", onKey, true); this.modal?.remove(); this.modal = null; this.newsFrom = null; };
    const onKey = (e) => { if (e.key === "Escape" && !this.capturing) { e.stopPropagation(); close(); } };
    this.closeOptions = close;
    this.modal = h("div", { class: "es-modal-back", onmousedown: (e) => { if (e.target === this.modal) close(); } },
      h("div", { class: "es-modal", role: "dialog", ariaLabel: "EclipseSwitch" },
        h("div", { class: "es-modal-head" }, h("span", { textContent: this.t("modal.title") }), this.statusLine(),
          h("button", { class: "es-modal-x", innerHTML: ICONS.close, title: this.t("modal.close"), ariaLabel: this.t("modal.close"), onclick: close })),
        h("div", { class: "es-modal-body" }, this.getSettingsPanel())));
    document.addEventListener("keydown", onKey, true);
    document.body.append(this.modal);
  }

  // ── lifecycle ──

  start() {
    if (this.unsaved) { this.save(); this.unsaved = false; } // write every option down, so later defaults cannot change them
    if (this.fresh) { this.fresh = false; this.offerTimer = setTimeout(() => this.offerTheme(), 4000); } // once Discord has settled
    BdApi.DOM.addStyle("EclipseSwitch", CSS);
    this.renderButton();
    this.applyLook();
    this.greet();
    const check = () => { if (this.cfg.updateCheck) this.checkUpdates().then(() => this.autoInstall()).catch((e) => console.warn("[EclipseSwitch] update check failed", e)); };
    this.checkTimer = setTimeout(() => { check(); this.checkTimer = setInterval(check, CHECK_EVERY); }, 20000);
    // After a reload Discord applies its own saved theme (and loads its helpers) late: keep enforcing the target for 30 s
    this.booting = true;
    let tries = 0;
    this.bootTimer = setInterval(() => {
      this.sync(false, false);
      if (++tries >= 20) { clearInterval(this.bootTimer); this.booting = false; }
    }, 1500);
    this.sync(false, false);
    // one light timer: day/night boundaries, smart rules and the idle dimming
    // every 30 s is plenty for a schedule, idle dimming and a 4-minute pixel shift; a hidden window needs none of it
    this.timer = setInterval(() => { this.mark(); this.sync(false, true); if (!document.hidden) { this.updateIdle(); this.updateShift(); this.updateBlackout(); } this.autoInstall(); }, 30000);
    this.onBlur = () => { if (!this.cfg.restBlur) return; clearTimeout(this.blurTimer); this.blurTimer = setTimeout(() => this.updateIdle(), BLUR_DELAY + 100); };
    this.onFocus = () => { clearTimeout(this.blurTimer); this.lastActivity = Date.now(); this.updateIdle(); };
    window.addEventListener("blur", this.onBlur);
    this.onShow = () => this.mark();
    this.onQuit = () => { this.mark(); this.saveStats(); };
    document.addEventListener("visibilitychange", this.onShow);
    window.addEventListener("beforeunload", this.onQuit);
    this.mark();
    window.addEventListener("focus", this.onFocus);
    // in System mode, react immediately to the OS changing its colour scheme
    this.mql = window.matchMedia("(prefers-color-scheme: light)");
    this.onScheme = () => { if (this.cfg.mode === "system") this.sync(true, true); };
    this.mql.addEventListener("change", this.onScheme);
    // server accent: one listener on the selected server, cheap (it only fires when you switch servers)
    this.onGuild = () => this.updateServerAccent();
    this.store("SelectedGuildStore")?.addChangeListener?.(this.onGuild);
    this.updateServerAccent();
    // hotkey + activity tracking
    this.onKey = (e) => {
      if (this.capturing) return;
      const combo = comboOf(e);
      if (!combo || this.black) return;
      const run = combo === this.cfg.hotkey ? () => this.toggleDayNight() : combo === this.cfg.blackoutKey ? () => this.blackout() : null;
      if (!run) return;
      e.preventDefault();
      run();
    };
    // Activity tracking only matters for the burn-in guard. The listeners disarm themselves after the first
    // event and re-arm one second later, so between two arms the browser dispatches nothing to us at all
    // (a mouse move costs zero, not one call per event).
    this.onActivity = () => {
      this.activityAC?.abort();
      this.lastActivity = Date.now();
      document.documentElement.removeAttribute("data-eclipse-idle");
      if (this.light !== "full") this.mark();
      this.rearm = setTimeout(() => this.armActivity(), 1000);
    };
    document.addEventListener("keydown", this.onKey, true);
    this.trackActivity(this.cfg.burnin || this.cfg.blackout > 0);
  }

  armActivity() {
    this.activityAC = new AbortController();
    const opts = { once: true, passive: true, capture: true, signal: this.activityAC.signal };
    for (const ev of ACTIVITY_EVENTS) window.addEventListener(ev, this.onActivity, opts);
  }

  trackActivity(on) {
    if (!this.onActivity || on === !!this.tracking) return; // start() calls this again once the handler exists
    this.tracking = on;
    clearTimeout(this.rearm);
    this.activityAC?.abort();
    if (on) { this.lastActivity = Date.now(); this.armActivity(); }
  }

  /** Burn-in pixel shift: one of four offsets (0-2px), changed every 4 minutes. Costs one style update per step. */
  updateShift() {
    if (!this.cfg.burnin) { this.setVars({ "--eclipse-dx": null, "--eclipse-dy": null }); this.shiftStep = -1; return; }
    const step = Math.floor(Date.now() / SHIFT_MS) % SHIFT_STEPS.length;
    if (step === this.shiftStep) return;
    if (this.shiftStep >= 0 && this.themeInfo().enabled) this.count("shifts");
    this.shiftStep = step;
    this.setVars({ "--eclipse-dx": `${SHIFT_STEPS[step][0]}px`, "--eclipse-dy": `${SHIFT_STEPS[step][1]}px` });
  }

  stop() {
    clearTimeout(this.offerTimer);
    clearTimeout(this.greetTimer);
    clearTimeout(this.checkTimer); // one id space for both kinds of timers
    clearInterval(this.checkTimer);
    this.closeOffer?.();
    clearInterval(this.timer);
    clearInterval(this.bootTimer);
    this.booting = false;
    this.mql?.removeEventListener("change", this.onScheme);
    this.store("SelectedGuildStore")?.removeChangeListener?.(this.onGuild);
    document.removeEventListener("keydown", this.onKey, true);
    window.removeEventListener("blur", this.onBlur);
    window.removeEventListener("focus", this.onFocus);
    clearTimeout(this.blurTimer);
    this.wake();
    document.removeEventListener("visibilitychange", this.onShow);
    window.removeEventListener("beforeunload", this.onQuit);
    this.onQuit?.();
    this.light = null;
    this.trackActivity(false);
    this.clearLook();
    if (this.modal) this.closeOptions();
    this.closePopup();
    this.button?.remove();
    this.button = null;
    releaseToolbar();
    BdApi.DOM.removeStyle("EclipseSwitch");
  }

  // ── settings panel ──

  getSettingsPanel() {
    BdApi.DOM.addStyle("EclipseSwitch", CSS);
    const cfg = this.cfg;
    const t = (k, v) => this.t(k, v);
    const set = (k, after) => (v) => { cfg[k] = v; this.save(); after?.(); };
    const rerender = () => {
      const p = root.parentElement;
      if (!p) return;
      const FOCUS = "button,input,summary,a", top = root.lastChild.scrollTop, at = [...root.querySelectorAll(FOCUS)].indexOf(document.activeElement);
      p.replaceChildren(this.getSettingsPanel());
      p.querySelector(".es-page").scrollTop = top;
      if (at >= 0) p.querySelectorAll(FOCUS)[at]?.focus({ preventScroll: true }); // the keyboard stays where it was
      this.modal?.querySelector(".es-modal-head .es-chip")?.replaceWith(this.statusLine());
    };

    const sw = (checked, onChange) =>
      h("label", { class: "es-switch" }, h("input", { type: "checkbox", checked, onchange: (e) => onChange(e.target.checked) }), h("span"));
    const row = (title, desc, control, cls = "") =>
      h("div", { class: `es-row ${cls}`.trim() },
        h("div", { class: "es-lab" }, h("div", { class: "es-row-title", textContent: title }), [].concat(desc || []).map((d) => h("div", { class: "es-desc", textContent: d }))),
        control);
    const seg = (opts, value, onChange) => {
      const box = h("div", { class: "es-seg" });
      const paint = (v) => [...box.children].forEach((b) => b.classList.toggle("on", b.dataset.v === v));
      for (const [v, l] of Object.entries(opts)) {
        box.append(h("button", { textContent: l, onclick: () => { paint(v); onChange(v); } }));
        box.lastChild.dataset.v = v;
      }
      paint(value);
      return box;
    };
    const time = (value, onChange) => h("input", { class: "es-time", type: "time", value, onchange: (e) => e.target.value && onChange(e.target.value) });
    const num = (value, onChange, step = 1) => h("input", { class: "es-in", type: "number", step, value, onchange: (e) => onChange(Number(e.target.value)) });
    const card = (title, ...rows) => h("div", { class: "es-sect" }, title && h("div", { class: "es-card-title", textContent: title }), h("div", { class: "es-card" }, rows.filter(Boolean)));

    const busyButton = (label, work, okToast, ghost) => {
      const b = h("button", { class: `es-act${ghost ? " ghost" : ""}`, textContent: label, onclick: async () => {
        b.disabled = true; b.textContent = t("theme.busy");
        try { await work(); if (okToast) BdApi.UI.showToast(t(okToast), { type: "success" }); }
        catch (err) { BdApi.UI.showToast(t(okToast ? "toast.themeFail" : "toast.checkFail", { error: err.message }), { type: "error", timeout: 6000 }); }
        rerender();
      } });
      return b;
    };
    const info = this.themeInfo();
    const enableTheme = () => { BdApi.Themes.enable(THEME_ID); this.applyLook(); rerender(); };
    // only the action that applies: Install when missing, Enable when switched off (updates are on What's new)
    const themeAction = () => !info.installed ? busyButton(t("theme.install"), () => this.installTheme(), "toast.themeOk")
      : !info.enabled ? h("button", { class: "es-act", textContent: t("theme.enable"), onclick: enableTheme }) : null;

    // hotkey capture field
    const keyField = (key) => {
      const field = h("input", { class: "es-in es-key", readOnly: true, value: cfg[key] || "", placeholder: t("hotkey.none") });
      field.onfocus = () => { this.capturing = true; field.value = ""; field.placeholder = t("hotkey.placeholder"); };
      field.onblur = () => { this.capturing = false; field.value = cfg[key] || ""; field.placeholder = t("hotkey.none"); };
      field.onkeydown = (e) => {
        if (e.key === "Tab") return;
        e.preventDefault(); e.stopPropagation();
        if (e.key === "Backspace" || e.key === "Delete") { cfg[key] = ""; this.save(); field.blur(); return; }
        if (e.key === "Escape") return field.blur();
        const combo = comboOf(e);
        if (!combo || !/^(Ctrl|Alt|Meta)/.test(combo) && !/^F\d+$/.test(combo.split("+").pop())) return; // need a modifier (or an F key)
        const other = key === "hotkey" ? "blackoutKey" : "hotkey";
        if (cfg[other] === combo) cfg[other] = ""; // one shortcut, one action
        cfg[key] = combo; this.save(); field.blur(); rerender();
      };
      return field;
    };

    // sun times for the chosen place
    const sunText = () => {
      const { lat, lon } = this.coords();
      const sun = sunTimes(new Date(), lat, lon);
      if (sun.polar) return t(sun.polar === "day" ? "sun.polarDay" : "sun.polarNight");
      return t("sun.range", { rise: fmtMin(sun.rise), set: fmtMin(sun.set) });
    };
    // city search box: built-in cities answer instantly, open-meteo's geocoder completes the list
    const normalize = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const cityBox = () => {
      const current = cfg.city === "custom" ? (cfg.cityName || `${Number(cfg.lat).toFixed(2)}, ${Number(cfg.lon).toFixed(2)}`) : (CITIES[cfg.city]?.[0] ?? "");
      const input = h("input", { class: "es-in", placeholder: t("sun.search"), value: current, autocomplete: "off", spellcheck: false });
      const pop = h("div", { class: "es-pop", style: "display:none" });
      const box = h("div", { class: "es-city" }, input, pop);
      let timer = null, seq = 0;
      const pick = (name, lat, lon, key) => {
        if (key) { cfg.city = key; cfg.cityName = ""; } else { cfg.city = "custom"; cfg.cityName = name; cfg.lat = lat; cfg.lon = lon; }
        this.save(); this.sync(false, true); rerender();
      };
      const show = (items, note) => {
        pop.replaceChildren(...items.map((i) => h("div", { class: "es-opt", onmousedown: (e) => { e.preventDefault(); i.pick(); } }, i.label, i.sub ? h("small", { textContent: i.sub }) : null)),
          ...(note ? [h("div", { class: "es-note", textContent: note })] : []));
        pop.style.display = items.length || note ? "" : "none";
      };
      const local = (q) => Object.entries(CITIES).filter(([k, v]) => normalize(v[0]).includes(q) || k.includes(q)).slice(0, 5)
        .map(([k, v]) => ({ label: v[0], lat: v[1], lon: v[2], pick: () => pick(v[0], v[1], v[2], k) }));
      const search = async (raw) => {
        const q = normalize(raw.trim());
        if (q.length < 2) return show([]);
        const mine = ++seq;
        const base = local(q);
        show(base, t("sun.searching"));
        try {
          const res = await BdApi.Net.fetch(`https://geocoding-api.open-meteo.com/v1/search?count=8&format=json&language=${this.lang()}&name=${encodeURIComponent(raw.trim())}`);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          if (mine !== seq) return; // a newer keystroke superseded this answer
          const remote = (data.results ?? []).map((r) => {
            const sub = [r.admin1, r.country].filter(Boolean).join(", ");
            return { label: r.name, sub, lat: r.latitude, lon: r.longitude, pick: () => pick(sub ? `${r.name}, ${r.country ?? r.admin1}` : r.name, r.latitude, r.longitude) };
          });
          // a built-in city and its geocoder twin (same name, within ~0.5°) are one entry
          const twin = (r) => base.some((b) => normalize(b.label) === normalize(r.label) && Math.abs(b.lat - r.lat) < 0.5 && Math.abs(b.lon - r.lon) < 0.5);
          const all = [...base, ...remote.filter((r) => !twin(r))].slice(0, 9);
          show(all, all.length ? "" : t("sun.noResult"));
        } catch (err) {
          if (mine === seq) show(base, t("sun.offline"));
        }
      };
      input.oninput = () => { clearTimeout(timer); timer = setTimeout(() => search(input.value), 300); };
      input.onfocus = () => input.select();
      input.onblur = () => { clearTimeout(timer); seq++; pop.style.display = "none"; input.value = current; };
      input.onkeydown = (e) => { if (e.key === "Enter") pop.querySelector(".es-opt")?.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true })); };
      return box;
    };

    // accent swatches
    const swatch = (id, color) => {
      const on = cfg.accent === id;
      const b = h("button", { class: `es-dot${on ? " on" : ""}`, title: id === "default" ? t("accent.default") : id, ariaLabel: id === "default" ? t("accent.default") : id, onclick: () => { cfg.accent = id; this.save(); this.applyLook(); rerender(); } });
      b.style.background = color ?? "conic-gradient(#8b7bff,#ff5c8a,#ffb340,#3ddc97,#4aa3ff,#8b7bff)";
      return b;
    };
    const customOn = /^#/.test(cfg.accent);
    const picker = h("label", { class: `es-dot es-pick${customOn ? " on" : ""}`, title: t("accent.custom") },
      h("input", { type: "color", value: customOn ? cfg.accent : "#8b7bff", ariaLabel: t("accent.custom"),
        onchange: (e) => { cfg.accent = e.target.value; this.save(); this.applyLook(); rerender(); } }),
      customOn ? null : h("span", { textContent: "+" }));
    if (customOn) picker.style.background = cfg.accent;
    // server colour: a dot painted with the open server's colour, a small server glyph on it
    const serverOn = cfg.accent === "server";
    const serverDot = h("button", { class: `es-dot es-srv${serverOn ? " on" : ""}`, title: t("accent.server"), ariaLabel: t("accent.server"),
      innerHTML: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><rect x="4" y="4" width="16" height="6" rx="2"/><rect x="4" y="14" width="16" height="6" rx="2"/></svg>',
      onclick: () => { cfg.accent = "server"; this.save(); this.serverColor = undefined; this.updateServerAccent(); this.applyLook(); setTimeout(rerender, 150); } });
    if (this.serverColor) serverDot.style.background = this.serverColor;
    const accents = h("div", { class: "es-sw" }, swatch("default"), serverDot, ...Object.entries(ACCENTS).map(([id, c]) => swatch(id, c)), picker);
    const guildName = this.store("GuildStore")?.getGuild?.(this.store("SelectedGuildStore")?.getGuildId?.())?.name;
    const accentDesc = !serverOn ? null : this.serverColor && guildName ? t("accent.serverOn", { name: guildName }) : t("accent.serverDesc");

    const tabs = { oled: t("tab.oled"), daynight: t("tab.daynight"), look: t("tab.look"), stats: t("tab.stats"), settings: t("tab.settings"), news: t("tab.news"), support: t("tab.support") };
    const tabIcons = { oled: "oled", stats: "stats", daynight: "night", look: "look", settings: "options", news: "gift", support: "heart" };
    const tab = (this.tab in tabs) ? this.tab : "oled";
    const smart = ["auto", "sun", "system"].includes(cfg.mode);
    const themeOn = info.installed && info.enabled;

    const unit = (input, u) => h("div", { class: "es-num" }, input, h("span", { class: "es-desc", textContent: u }));

    const old = themeOn && newer(THEME_MIN, info.version);
    const seeUpdate = () => { goTo("news"); if (!this.updateOf("theme")) this.checkUpdates().then(() => { if (this.tab === "news") this.refresh?.(); }).catch((err) => { this.upd = { error: err.message }; if (this.tab === "news") this.refresh?.(); }); };
    const need = () => old ? h("div", { class: "es-card es-row es-need" }, h("div", { class: "es-lab" }, h("div", { class: "es-row-title", textContent: t("look.oldTheme", { version: info.version, min: THEME_MIN }) })), h("button", { class: "es-act", textContent: t("look.seeUpdate"), onclick: seeUpdate }))
      : !themeOn && h("div", { class: "es-card es-row es-need" }, h("div", {}, h("div", { class: "es-row-title", textContent: t("look.needTheme") }), !info.installed && h("div", { class: "es-desc", textContent: t("theme.desc") })), themeAction());
    const look = (key, after) => (v) => { cfg[key] = v; this.save(); this.applyLook(); after?.(); };
    // the dial: how much of Discord is switched off right now
    const hero = () => {
      const day = this.isLightNow(), pct = day ? 0 : this.blackShare(), midnight = cfg.nightTheme === "midnight";
      return h("div", { class: "es-hero" }, dial(pct), h("div", {},
        h("div", { class: "es-hero-t", textContent: t("black.title", { pct }) }),
        h("div", { class: "es-desc", textContent: t(day ? "black.day" : midnight ? "black.desc" : "black.low") }),
        !day && !midnight ? h("button", { class: "es-act", textContent: t("black.use"), onclick: async () => { cfg.nightTheme = "midnight"; this.save(); await this.sync(true, false); setTimeout(rerender, 500); } }) : null,
        today.rest >= 60 && h("div", { class: "es-desc", textContent: t("stats.today", { rest: span(today.rest), total: span(today.total) }) })));
    };
    const preset = Object.keys(PRESETS).find((p) => Object.entries(PRESETS[p]).every(([k, v]) => cfg[k] === v)) ?? "custom";

    const goTo = (id) => { this.tab = id; if (id !== "news") this.upd = this.upd?.busy ? this.upd : null; root.lastChild.scrollTop = 0; rerender(); this.panel.querySelector(".es-nav .on")?.focus({ preventScroll: true }); };
    /** "Title: details" or "Title. Details" in two parts. */
    const split = (x) => { const m = /^(.{3,70}?)(?: ?: |\. )(.+)$/.exec(x); return m ? [m[1], m[2][0].toUpperCase() + m[2].slice(1)] : [x, ""]; };
    /** Rare options behind one line; it stays as the user left it. */
    const fold = (id, label, open, rows) => h("details", { class: "es-more", open: this.folds?.[id] ?? open, ontoggle: (e) => { if (e.target.isConnected) (this.folds ??= {})[id] = e.target.open; } }, h("summary", {}, h("span", { textContent: label }), h("span", { class: "es-go", innerHTML: ICONS.go })), rows.filter(Boolean));
    const link = (label, href, cls = "") => h("a", { class: `es-act ${cls}`, href, target: "_blank", rel: "noreferrer noopener", textContent: label });
    const dial = (pct) => {
      const len = 2 * Math.PI * 38, box = h("div", { class: "es-dial" });
      box.innerHTML = `<svg viewBox="0 0 84 84" fill="none" aria-hidden="true"><circle cx="42" cy="42" r="38" stroke="var(--es-border)" stroke-width="4"/><circle cx="42" cy="42" r="38" stroke="var(--es-accent)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(len * pct) / 100} ${len}" opacity="${pct ? 1 : 0}"/></svg><b>${pct}%</b>`;
      return box;
    };
    const lang = this.lang(), date = (d) => new Date(d).toLocaleDateString(lang, { day: "numeric", month: "short" });
    this.mark();
    const all = this.restOf(this.stats.total), today = this.restOf(this.stats.days[dayKey()]);
    const kinds = ["full", "dim", "black"];

    const statsPage = () => {
      const off = !cfg.burnin && !(cfg.blackout > 0);
      const turnOn = off && h("button", { class: "es-act", textContent: t("stats.on"), onclick: () => { Object.assign(cfg, PRESETS.balanced); this.save(); this.applyLook(); rerender(); } });
      const started = all.total >= 120;
      const head = h("div", { class: "es-hero" }, dial(all.pct), h("div", {},
        h("div", { class: "es-hero-t", textContent: off ? t("stats.off") : started ? t("stats.title", { pct: all.pct }) : t("stats.empty") }),
        h("div", { class: "es-desc", textContent: off ? t("stats.offDesc") : started ? t("stats.desc", { rest: span(all.rest), total: span(all.total), date: date(this.stats.since).replace(/\.$/, "") }) : t("stats.emptyDesc") }),
        turnOn));
      const bar = (parts) => h("div", { class: "es-bar", ariaHidden: "true" }, parts.filter(([, v]) => v > 0).map(([k, v]) => h("i", { class: `es-i-${k}`, style: `flex:${v} 0 0` })));
      const why = h("div", { class: "es-card" }, fold("why", t("stats.why"), !started, ["1", "2", "3"].map((n) => row(t(`why.${n}`), t(`why.${n}d`), null))));
      if (!started) return [head, why];

      const compare = card(t("stats.compare"), h("div", { class: "es-pad" },
        h("div", { class: "es-cmp" },
          h("span", { textContent: t("stats.without") }), bar([["full", all.total]]), h("b", { textContent: span(all.total) }),
          h("span", { textContent: t("stats.with") }), bar(kinds.map((k) => [k, all[k]])), h("b", { textContent: span(all.full) })),
        h("div", { class: "es-legend" }, kinds.map((k) => h("span", {}, h("i", { class: `es-i-${k}` }), t(`stats.${k}`), h("b", { textContent: span(all[k]) }))))));

      const list = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return { d, ...this.restOf(this.stats.days[dayKey(d)]) }; });
      const top = Math.max(...list.map((x) => x.total), 1);
      const read = h("div", { class: "es-desc", ariaLive: "polite", textContent: t("stats.hint") });
      const days = card(t("stats.days"), h("div", { class: "es-pad" },
        h("div", { class: "es-days" }, list.map((x) => {
          const text = t("stats.day", { date: date(x.d), full: span(x.full), dim: span(x.dim), black: span(x.black) });
          const show = () => { read.textContent = text; };
          return h("button", { class: "es-day", ariaLabel: text, onmouseenter: show, onfocus: show },
            h("span", {}, ["black", "dim", "full"].filter((k) => x[k] > 0).map((k) => h("i", { class: `es-i-${k}`, style: `height:${(x[k] / top) * 80}px` }))), String(x.d.getDate()));
        })), read));

      const tile = (value, label) => h("div", { class: "es-tile" }, h("b", { textContent: value }), label);
      const figures = h("div", { class: "es-tiles" },
        tile(String(Object.values(this.stats.days).filter((x) => (x.dim ?? 0) + (x.black ?? 0) > 0).length), t("stats.protected")),
        tile(String(all.blackouts), t("stats.blackouts")), tile(String(all.shifts), t("stats.shifts")), tile(span(all.night), t("stats.night")));

      const reset = h("button", { class: "es-act ghost", textContent: t("stats.reset"), onclick: () => {
        if (!reset.classList.contains("danger")) {
          reset.className = "es-act danger"; reset.textContent = t("stats.sure");
          setTimeout(() => { reset.className = "es-act ghost"; reset.textContent = t("stats.reset"); }, 5000);
          return;
        }
        this.stats = { since: Date.now(), total: {}, days: {} };
        this.saveStats();
        rerender();
      } });
      return [head, compare, days, figures, why, h("div", { class: "es-head" }, t("stats.local"), reset)];
    };

    const supportPage = () => [h("div", { class: "es-card es-support" },
      h("span", { innerHTML: ICONS.heart }),
      h("div", { class: "es-hero-t", textContent: t("sup.title") }),
      all.rest >= 3600 && h("div", { class: "es-impact", textContent: t("sup.impact", { rest: span(all.rest) }) }),
      h("div", { class: "es-desc", textContent: t("sup.desc") }),
      h("div", { class: "es-sw" }, link(`♥ ${t("sup.patreon")}`, PATREON_URL, "big"), link(t("sup.paypal"), PAYPAL_URL, "big ghost")),
      h("div", { class: "es-desc", textContent: t("sup.free") }))];

    /** Update card: the plugin, the theme, then when it was checked. One button per line, the one that applies. */
    const updateCard = () => {
      const state = this.upd ?? {}, lines = [];
      const work = async (id, run) => {
        this.upd = { busy: id };
        rerender();
        let error = "";
        try { await run(); } catch (err) { error = err.message; }
        this.upd = error ? { error } : null;
        if (this.tab === "news") this.refresh?.(); // another page may be open by now
      };
      const act = (id, label, run, cls = "") => h("button", { class: `es-act ${cls}`.trim(), disabled: !!state.busy, textContent: state.busy === id ? t("upd.busy") : label, onclick: () => work(id, run) });
      const line = (icon, title, desc, button, has, more) => lines.push(h("div", { class: `es-up${has ? " has" : ""}` }, h("span", { class: "es-ic", innerHTML: ICONS[icon] }),
        h("div", { class: "es-lab" }, h("div", { class: "es-row-title", textContent: title }), h("div", { class: "es-desc", textContent: desc }), more), button));
      const mine = this.updateOf("plugin"), local = this.localVersion(), theme = this.updateOf("theme"), CAP = 4;
      const brings = mine ? (this.pluginNews ?? []).map((x) => split(x[lang === "fr" ? 2 : 1])[0]) : [];
      line(mine ? "download" : "ring", mine ? t("upd.plugin", { remote: mine }) : "EclipseSwitch", mine ? t("upd.pluginDesc", { local }) : t(this.checkedAt ? "upd.ok" : "upd.version", { version: local }),
        mine && act("plugin", t("theme.update"), () => this.installPlugin()), mine,
        brings.length ? h("ul", {}, brings.slice(0, CAP).map((x) => h("li", { textContent: x })), brings.length > CAP && h("li", { textContent: t("upd.more", { n: brings.length - CAP }) })) : null);
      line(theme ? "download" : "look", theme ? t("upd.theme", { remote: theme }) : t("theme.title"),
        theme ? t("upd.themeDesc", { local: info.version }) : !info.installed ? t("theme.missing") : !info.enabled ? t("upd.themeOff", { version: info.version }) : t(this.checkedAt ? "upd.ok" : "upd.version", { version: info.version }),
        theme ? act("theme", t("theme.update"), async () => { await this.installTheme(); BdApi.UI.showToast(t("upd.themeDone"), { type: "success" }); }) : themeAction(), theme);
      const when = this.checkedAt ? t("upd.checked", { time: new Date(this.checkedAt).toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" }) }) : t("upd.never");
      return h("div", { class: "es-card" }, lines, state.error && h("div", { class: "es-err", role: "alert", textContent: t("upd.fail", { error: state.error }) }),
        h("div", { class: "es-upfoot" }, h("span", { textContent: `${when} ${t(cfg.updateCheck && cfg.autoUpdate ? "upd.autoOn" : "upd.autoOff")}` }),
          h("div", { class: "es-sw" }, h("button", { class: "es-act ghost", textContent: t("upd.change"), onclick: () => goTo("settings") }), act("check", t("upd.check"), () => this.checkUpdates(), "ghost"))));
    };

    /** Every new feature, newest first: the version on the left, a click on a line opens its page. */
    const newsPage = () => {
      const seen = this.newsFrom ??= cfg.newsSeen || CHANGELOG[0].v; // what was unread stays marked while the window is open
      if (cfg.newsSeen !== CHANGELOG[0].v) { cfg.newsSeen = CHANGELOG[0].v; this.save(); }
      const releases = CHANGELOG.map((c) => ({ ...c, items: c.c.filter((x) => x[0] === "n") })).filter((c) => c.items.length);
      return [updateCard(), ...releases.map((c) => h("section", { class: "es-rel" },
        h("div", { class: "es-rel-v" }, h("b", { textContent: `v${c.v}` }), h("span", { textContent: new Date(`${c.d}T12:00`).toLocaleDateString(lang, { day: "numeric", month: "short", year: "numeric" }) }), newer(c.v, seen) && h("span", { class: "es-tag", textContent: t("news.new") })),
        h("div", { class: "es-card" }, c.items.map((x) => {
          const [title, text] = split(x[lang === "fr" ? 2 : 1]), page = x[3], open = page in tabs && page !== "news";
          return h(open ? "button" : "div", { class: "es-item", title: open ? `${t("news.open")} ${tabs[page]}` : null, onclick: open ? () => goTo(page) : null }, h("span", { class: "es-ic", innerHTML: ICONS[tabIcons[page] ?? "gift"] }),
            h("span", { class: "es-lab" }, h("span", { class: "es-row-title", textContent: title }), text && h("span", { class: "es-desc", textContent: text })), open && h("span", { class: "es-go", innerHTML: ICONS.go }));
        }))))];
    };

    const pages = {
      stats: tab === "stats" ? statsPage() : [],
      support: tab === "support" ? supportPage() : [],
      news: tab === "news" ? newsPage() : [],
      oled: tab !== "oled" ? [] : [
        hero(),
        need(),
        card(t("care.title"),
          row(t("care.preset"), t(`care.now.${preset}`), seg({ off: t("care.off"), balanced: t("care.balanced"), max: t("care.max") }, preset, (p) => { Object.assign(cfg, PRESETS[p]); this.save(); this.applyLook(); rerender(); })),
          row(t("blackout.nowTitle"), t("blackout.keyDesc"), h("button", { class: "es-act ghost", textContent: t("blackout.go"), title: cfg.blackoutKey || null, onclick: () => this.blackout() })),
          fold("care", t("care.more"), preset === "custom", [
            row(t("burnin.title"), t("burnin.desc"), sw(cfg.burnin, look("burnin", rerender))),
            cfg.burnin && row(t("burnin.idle"), null, unit(num(cfg.idleMinutes, look("idleMinutes", rerender)), "min"), "sub"),
            cfg.burnin && row(t("blur.title"), t("blur.desc"), sw(cfg.restBlur, look("restBlur", rerender)), "sub"),
            cfg.burnin && row(t("chat.title"), t("chat.desc"), sw(cfg.restChat, look("restChat", rerender)), "sub"),
            row(t("blackout.title"), t("blackout.desc"), unit(num(cfg.blackout, (v) => look("blackout", rerender)(Math.max(0, v || 0))), "min")),
            row(t("media.title"), t("media.desc"), sw(cfg.mediaDim, look("mediaDim", rerender)))])),
      ],
      daynight: [
        card(null,
          row(t("mode.title"), null, seg(Object.fromEntries(MODES.map((m) => [m, t(`mode.${m}`)])), cfg.mode, (v) => { this.setMode(v); rerender(); })),
          cfg.mode === "auto" && row(t("schedule.day"), null, time(cfg.dayStart, set("dayStart", () => { this.sync(false, true); rerender(); }))),
          cfg.mode === "auto" && row(t("schedule.night"), null, time(cfg.nightStart, set("nightStart", () => { this.sync(false, true); rerender(); }))),
          cfg.mode === "sun" && row(t("sun.city"), [sunText(), t("sun.cityDesc")], cityBox()),
          cfg.mode === "sun" && row(t("sun.riseOff"), t("sun.offDesc"), unit(num(cfg.riseOffset, set("riseOffset", () => { this.sync(false, true); rerender(); })), "min")),
          cfg.mode === "sun" && row(t("sun.setOff"), null, unit(num(cfg.setOffset, set("setOffset", () => { this.sync(false, true); rerender(); })), "min")),
          cfg.mode !== "day" && row(t("night.title"), t("night.desc"), seg({ dark: t("night.dark"), darker: t("night.darker"), midnight: t("night.midnight") }, cfg.nightTheme, (v) => { cfg.nightTheme = v; this.save(); this.sync(true, false); }))),
        cfg.mode !== "day" && need(),
        cfg.mode !== "day" && card(t("comfort.title"),
          row(t("text.title"), null, seg({ dim: t("text.dim"), normal: t("text.normal"), bright: t("text.bright") }, cfg.textLight, look("textLight"))),
          row(t("warm.title"), t("warm.desc"), seg({ off: t("warm.off"), soft: t("warm.soft"), strong: t("warm.strong") }, cfg.warm, look("warm")))),
        smart && card(t("rules.title"),
          row(t("rules.voice"), null, sw(cfg.ruleVoice, set("ruleVoice", () => this.sync(false, true)))),
          row(t("rules.game"), null, sw(cfg.ruleGame, set("ruleGame", () => this.sync(false, true))))),
      ],
      settings: [
        card(null,
          row(t("lang.label"), null, seg({ auto: t("lang.auto"), en: "English", fr: "Français" }, cfg.language, (v) => { cfg.language = v; this.save(); this.renderButton(); rerender(); })),
          row(t("button.title"), t("button.desc"), sw(cfg.showButton, (v) => { cfg.showButton = v; this.save(); this.renderButton(); })),
          row(t("fade.title"), t("fade.desc"), sw(cfg.fade, set("fade")))),
        card(t("keys.title"),
          row(t("hotkey.title"), t("keys.desc"), keyField("hotkey")),
          row(t("blackout.key"), t("blackout.keyDesc"), keyField("blackoutKey"))),
        card(t("upd.title"),
          row(t("upd.auto"), t("upd.autoDesc"), sw(cfg.updateCheck, set("updateCheck", rerender))),
          cfg.updateCheck && row(t("upd.now"), t("upd.nowDesc"), sw(cfg.autoUpdate, set("autoUpdate")), "sub")),
        card(t("tab.about"),
          row(t("about.version", { version: this.localVersion() }), t("cred.bd"), link(t("cred.source"), `${REPO_URL}/tree/main/Plugins/EclipseSwitch`, "ghost")),
          row(t("cred.bug"), null, link("GitHub", `${REPO_URL}/issues`, "ghost")),
          row(t("lic.title"), t("lic.desc"), link(t("lic.full"), `${REPO_URL}/blob/main/LICENSE`, "ghost"))),
      ],
      look: [
        need(),
        card(t("look.style"),
          row(t("accent.title"), accentDesc, accents),
          row(t("density.title"), null, seg({ compact: t("density.compact"), normal: t("density.normal"), airy: t("density.airy") }, cfg.density, look("density"))),
          row(t("layout.title"), null, seg({ islands: t("layout.islands"), flat: t("layout.flat") }, cfg.layout, look("layout")))),
        card(t("look.interface"),
          row(t("hide.rail"), null, sw(cfg.hideRail, set("hideRail", () => this.applyLook()))),
          row(t("hide.members"), null, sw(cfg.hideMembers, set("hideMembers", () => this.applyLook())))),
      ],
    };

    const upd = this.hasUpdate(), unread = this.unread();
    const badge = (id) => id === "news" && (upd || unread) ? h("i", { class: `es-n${upd ? " upd" : ""}`, textContent: upd ? t("upd.badge") : String(unread) }) : null;
    const root = this.panel = h("div", { class: "es-wrap" },
      h("nav", { class: "es-nav" }, Object.entries(tabs).map(([id, label]) => h("button", { class: `${id === tab ? "on" : ""}${id === "support" ? " es-nav-sup" : id === "news" ? " es-nav-end" : ""}`, ariaCurrent: id === tab ? "page" : null, title: label, onclick: () => goTo(id) },
        h("span", { style: "display:flex!important", innerHTML: ICONS[tabIcons[id]] }), h("span", { textContent: label }), badge(id)))),
      h("div", { class: "es-page" }, pages[tab].filter(Boolean)));
    this.refresh = rerender;
    return root;
  }
};
