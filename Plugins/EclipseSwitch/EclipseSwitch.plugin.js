/**
 * @name EclipseSwitch
 * @author molotovah
 * @authorLink https://github.com/molotovah
 * @version 1.7.1
 * @description Day/night switch for Discord (schedule, real sunrise and sunset, hotkey, smart rules) plus a server-colour accent, density, immersive mode and an OLED burn-in guard for the Eclipse theme. / Bascule jour/nuit pour Discord (horaire, vrai lever et coucher du soleil, raccourci, règles) plus un accent aux couleurs du serveur, densité, mode immersif et anti-burn-in OLED pour le thème Eclipse.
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
    "tip": "Eclipse: {mode} (click for the menu, right-click for options)",
    "pop.auto": "Schedule: day from {day}, night from {night}",
    "pop.sun": "Sun: day and night follow the real sunrise and sunset",
    "pop.day": "Day: always the light theme",
    "pop.night": "Night: always the dark theme",
    "pop.system": "System: follows your operating system",
    "pop.options": "Options",
    "tab.daynight": "Day and night",
    "tab.general": "General",
    "tab.look": "Eclipse look",
    "rules.title": "Smart rules",
    "look.style": "Style",
    "look.interface": "Interface",
    "look.needTheme": "These options need the Eclipse theme.",
    "modal.title": "EclipseSwitch options",
    "modal.close": "Close",
    "toast.day": "Day theme enabled",
    "toast.night": "Night theme enabled",
    "toast.fail": "EclipseSwitch could not change Discord's theme (Discord was updated?). Use Settings → Appearance.",
    "mode.title": "Mode",
    "button.title": "Title bar button",
    "button.desc": "Right-click the button for these options.",
    "night.title": "Night theme",
    "night.desc": "The Discord dark theme used at night. Midnight is pure black.",
    "night.dark": "Dark",
    "night.darker": "Darker",
    "night.midnight": "Midnight",
    "now": "Right now",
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
    "theme.desc": "Downloaded from the official repository only when you click.",
    "theme.missing": "Not installed",
    "theme.off": "Installed (v{version}), disabled",
    "theme.on": "Enabled (v{version})",
    "theme.install": "Install",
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
    "hotkey.title": "Keyboard shortcut",
    "hotkey.desc": "Toggles day/night. Click the field and press the keys; Backspace clears it.",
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
    "burnin.title": "OLED burn-in guard",
    "burnin.desc": "Drifts static areas by 1 px every few minutes and dims them after a while without input.",
    "burnin.idle": "Dim after",
    "theme.check": "Check for updates",
    "theme.latest": "Up to date (v{version})",
    "theme.available": "Update available: v{remote} (installed v{local})",
    "toast.checkFail": "Could not check for updates: {error}",
  },
  fr: {
    "lang.label": "Langue",
    "lang.auto": "Auto (Discord)",
    "mode.auto": "Horaire",
    "mode.system": "Système",
    "mode.day": "Jour",
    "mode.night": "Nuit",
    "tip": "Eclipse : {mode} (clic pour le menu, clic droit pour les options)",
    "pop.auto": "Horaire : jour dès {day}, nuit dès {night}",
    "pop.sun": "Soleil : le jour et la nuit suivent le vrai lever et coucher du soleil",
    "pop.day": "Jour : toujours le thème clair",
    "pop.night": "Nuit : toujours le thème sombre",
    "pop.system": "Système : suit le réglage de ton système",
    "pop.options": "Options",
    "tab.daynight": "Jour et nuit",
    "tab.general": "Général",
    "tab.look": "Apparence Eclipse",
    "rules.title": "Règles intelligentes",
    "look.style": "Style",
    "look.interface": "Interface",
    "look.needTheme": "Ces options demandent le thème Eclipse.",
    "modal.title": "Options d'EclipseSwitch",
    "modal.close": "Fermer",
    "toast.day": "Thème jour activé",
    "toast.night": "Thème nuit activé",
    "toast.fail": "EclipseSwitch n'a pas pu changer le thème de Discord (mise à jour de Discord ?). Utilise Paramètres → Apparence.",
    "mode.title": "Mode",
    "button.title": "Bouton de la barre de titre",
    "button.desc": "Clic droit sur le bouton pour ces options.",
    "night.title": "Thème de nuit",
    "night.desc": "Le thème sombre de Discord utilisé la nuit. Minuit est le noir pur.",
    "night.dark": "Sombre",
    "night.darker": "Plus sombre",
    "night.midnight": "Minuit",
    "now": "En ce moment",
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
    "theme.desc": "Téléchargé depuis le dépôt officiel seulement quand tu cliques.",
    "theme.missing": "Non installé",
    "theme.off": "Installé (v{version}), désactivé",
    "theme.on": "Activé (v{version})",
    "theme.install": "Installer",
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
    "hotkey.title": "Raccourci clavier",
    "hotkey.desc": "Bascule jour/nuit. Clique le champ et appuie sur les touches ; Retour arrière l'efface.",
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
    "burnin.title": "Protection anti-burn-in OLED",
    "burnin.desc": "Décale les zones fixes de 1 px toutes les quelques minutes et les atténue après un moment sans activité.",
    "burnin.idle": "Atténuer après",
    "theme.check": "Vérifier les mises à jour",
    "theme.latest": "À jour (v{version})",
    "theme.available": "Mise à jour disponible : v{remote} (installée v{local})",
    "toast.checkFail": "Impossible de vérifier les mises à jour : {error}",
  },
};

const SHIFT_MS = 4 * 60 * 1000;
const SHIFT_STEPS = [[0, 0], [2, 0], [2, 2], [0, 2]];
const ACTIVITY_EVENTS = ["mousemove", "mousedown", "keydown", "wheel"];
const MODES = ["auto", "sun", "day", "night", "system"];

// The companion theme, fetched from the official repository only when the user asks for it
const THEME_ID = "Eclipse";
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

const DEFAULTS = {
  language: "auto", // "auto" | "en" | "fr"
  mode: "auto", // "auto" | "sun" | "day" | "night" | "system"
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
  accent: "default", // "default" | "server" | key of ACCENTS | "#rrggbb"
  density: "normal", // "compact" | "normal" | "airy"
  hideRail: false,
  hideMembers: false,
  burnin: true,
  idleMinutes: 5,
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
.es-modes{position:fixed;z-index:10000;display:flex;gap:2px;padding:4px;background:var(--es-float);border:1px solid var(--es-border);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.es-modes button{position:relative;width:32px;height:30px;display:flex;align-items:center;justify-content:center;border:0;border-radius:7px;background:transparent;color:var(--es-icon);cursor:pointer}
.es-modes button:hover{background:var(--es-hover);color:var(--es-icon-hover)}
.es-modes button.on{background:var(--brand-500,#5865f2);color:#fff}
.es-modes svg{width:18px;height:18px}
.es-modes i{width:1px;margin:4px 2px;background:var(--es-border)}
.es-modes button::after{content:attr(data-tip);position:absolute;top:calc(100% + 8px);right:0;width:max-content;max-width:230px;padding:6px 9px;border-radius:7px;background:var(--es-float);border:1px solid var(--es-border);color:var(--es-text);font-size:12px;font-weight:500;line-height:1.35;text-align:left;white-space:normal;pointer-events:none;opacity:0;transform:translateY(-2px);transition:opacity .12s,transform .12s;z-index:1}
.es-modes button:hover::after{opacity:1;transform:none;transition-delay:.15s}
.es-modal-back{position:fixed;inset:0;z-index:1001;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center}
.es-modal{width:min(640px,92vw);max-height:86vh;display:flex;flex-direction:column;background:var(--es-bg);border:1px solid var(--es-edge);border-radius:16px;overflow:hidden}
.es-modal-head{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;font-weight:700;font-size:16px;color:var(--es-strong);border-bottom:1px solid var(--es-border)}
.es-modal-x{border:0;background:transparent;color:var(--es-muted);font-size:16px;cursor:pointer}
.es-modal-x:hover{color:var(--es-text)}
.es-modal-body{overflow:auto;padding:16px 18px;min-height:min(430px,70vh)}
.es-wrap{display:flex;flex-direction:column;gap:14px;padding-bottom:4px}
.es-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
.es-tabs{display:flex;gap:2px;background:var(--es-card);border-radius:8px;padding:3px}
.es-tabs button{border:0;background:transparent;color:var(--es-muted);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:500;white-space:nowrap}
.es-tabs button:hover{color:var(--es-text)}
.es-tabs button.on{background:var(--brand-500,#5865f2);color:#fff}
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
.es-seg{display:flex;background:var(--es-card);border-radius:8px;padding:3px;gap:2px;flex:none}
.es-seg button{border:0;background:transparent;color:var(--es-muted);padding:6px 12px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:500;white-space:nowrap}
.es-seg button.on{background:var(--brand-500,#5865f2);color:#fff}
.es-select,.es-time{background:var(--es-card);color:var(--es-text);border:1px solid var(--es-border);border-radius:8px;padding:6px 10px;font-size:14px}
.es-act{border:0;border-radius:6px;padding:7px 14px;font-size:13px;font-weight:500;cursor:pointer;background:var(--brand-500,#5865f2);color:#fff}
.es-act.ghost{background:var(--es-hover);color:var(--es-text)}
.es-act:hover{filter:brightness(1.1)}
.es-act:disabled{opacity:.6;cursor:default}
.es-in{background:var(--es-card);color:var(--es-text);border:1px solid var(--es-border);border-radius:8px;padding:6px 10px;font-size:14px;width:110px}
.es-key{width:170px;text-align:center;cursor:pointer}
.es-sw{display:flex;gap:6px;align-items:center;flex-wrap:nowrap;justify-content:flex-end;flex:none}
.es-dot{width:24px;height:24px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0}
.es-dot.on{border-color:var(--es-text);box-shadow:0 0 0 2px var(--es-card2) inset}
.es-color{-webkit-appearance:none;appearance:none;width:24px;height:24px;padding:0;border:2px solid transparent;border-radius:50%;background:none;cursor:pointer;overflow:hidden}
.es-color::-webkit-color-swatch-wrapper{padding:0}
.es-color::-webkit-color-swatch{border:0;border-radius:50%}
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
    this.cfg = { ...DEFAULTS, ...(BdApi.Data.load("EclipseSwitch", "cfg") ?? {}) };
    this.lastTarget = null; // last "day"/"night" we applied: we only act when it changes
    this.lastActivity = Date.now();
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

  /** The smart rules can only push towards night, and never override a manual Day/Night. */
  /** A Discord store, looked up once (not on every tick). */
  store(name) {
    this.stores ??= {};
    return (this.stores[name] ??= BdApi.Webpack.getStore(name));
  }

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

  // ── changing Discord's theme ──

  /** Look up the helper lazily: it only exists once Discord has loaded it. */
  findSetters() {
    // Discord's own Appearance helper: handles both synced and device-only theme settings
    if (!this.settingsUtils) this.settingsUtils = BdApi.Webpack.getModule((m) => typeof m?.updateTheme === "function", { searchExports: true });
  }

  async applyTheme(target) {
    this.findSetters();
    const name = target === "day" ? "light" : this.cfg.nightTheme;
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
    const alreadyRight = target === "day" ? this.isLightNow() : !this.isLightNow();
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

  /** Download Eclipse into the BetterDiscord themes folder and enable it. Throws on any problem. */
  async installTheme() {
    const css = await this.fetchTheme();
    const fs = require("fs"), path = require("path");
    fs.writeFileSync(path.join(BdApi.Themes.folder, "Eclipse.theme.css"), css);
    // BetterDiscord picks the file up on its own: wait for it before enabling
    for (let i = 0; i < 50 && !BdApi.Themes.get(THEME_ID); i++) await new Promise((r) => setTimeout(r, 100));
    if (!BdApi.Themes.get(THEME_ID)) throw new Error("BetterDiscord did not load the file");
    if (!BdApi.Themes.isEnabled(THEME_ID)) BdApi.Themes.enable(THEME_ID);
    this.remoteVersion = null;
  }

  /** Read the published version without installing anything. */
  async checkThemeUpdate() {
    const css = await this.fetchTheme();
    this.remoteVersion = /@version\s+([\d.]+)/.exec(css.slice(0, 800))?.[1] ?? null;
  }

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

  applyLook() {
    const root = document.documentElement, c = this.cfg;
    const accent = this.accentColor();
    if (accent) {
      root.style.setProperty("--eclipse-night-accent", accent);
      root.style.setProperty("--eclipse-day-accent", `color-mix(in srgb, ${accent} 72%, #000)`);
    } else {
      root.style.removeProperty("--eclipse-night-accent");
      root.style.removeProperty("--eclipse-day-accent");
    }
    const attr = (name, value) => (value ? root.setAttribute(name, value) : root.removeAttribute(name));
    attr("data-eclipse-density", c.density === "normal" ? "" : c.density);
    attr("data-eclipse-hide", [c.hideRail && "rail", c.hideMembers && "members"].filter(Boolean).join(" "));
    attr("data-eclipse-burnin", c.burnin ? "on" : "");
    this.trackActivity(c.burnin);
    this.updateIdle();
    this.updateShift();
  }

  clearLook() {
    const root = document.documentElement;
    for (const p of ["--eclipse-night-accent", "--eclipse-day-accent", "--eclipse-dx", "--eclipse-dy"]) root.style.removeProperty(p);
    this.shiftStep = -1; // BetterDiscord keeps the instance on disable/enable: forget the step so start() sets the drift again
    for (const a of ["data-eclipse-density", "data-eclipse-hide", "data-eclipse-burnin", "data-eclipse-idle"]) root.removeAttribute(a);
  }

  updateIdle() {
    const root = document.documentElement;
    const idle = this.cfg.burnin && Date.now() - this.lastActivity > Math.max(1, Number(this.cfg.idleMinutes) || 5) * 60000;
    if (idle) root.setAttribute("data-eclipse-idle", "");
    else root.removeAttribute("data-eclipse-idle");
  }

  // ── title bar button ──

  renderButton() {
    this.button?.remove();
    this.button = null;
    releaseToolbar();
    if (!this.cfg.showButton) return;
    const mode = this.cfg.mode;
    this.button = h("button", {
      class: "es-btn",
      title: this.t("tip", { mode: this.t(`mode.${mode}`) }),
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
    const pop = h("div", { class: "es-modes", role: "menu" },
      MODES.map((m) => h("button", { class: m === this.cfg.mode ? "on" : "", role: "menuitemradio", "aria-checked": String(m === this.cfg.mode),
        "aria-label": this.t(`mode.${m}`), innerHTML: ICONS[m], onclick: () => pick(m) }, null)),
      h("i"),
      h("button", { "aria-label": this.t("pop.options"), innerHTML: ICONS.options, onclick: () => { this.closePopup(); this.openOptions(); } }));
    [...pop.querySelectorAll("button")].forEach((b, i) => { b.dataset.tip = i < MODES.length ? tip(MODES[i]) : this.t("pop.options"); });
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
  openOptions() {
    if (this.modal) return;
    const close = () => { document.removeEventListener("keydown", onKey, true); this.modal?.remove(); this.modal = null; };
    const onKey = (e) => { if (e.key === "Escape" && !this.capturing) { e.stopPropagation(); close(); } };
    this.modal = h("div", { class: "es-modal-back", onmousedown: (e) => { if (e.target === this.modal) close(); } },
      h("div", { class: "es-modal" },
        h("div", { class: "es-modal-head" }, h("span", { textContent: this.t("modal.title") }),
          h("button", { class: "es-modal-x", textContent: "✕", title: this.t("modal.close"), onclick: close })),
        h("div", { class: "es-modal-body" }, this.getSettingsPanel())));
    document.addEventListener("keydown", onKey, true);
    document.body.append(this.modal);
  }

  // ── lifecycle ──

  start() {
    BdApi.DOM.addStyle("EclipseSwitch", CSS);
    this.renderButton();
    this.applyLook();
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
    this.timer = setInterval(() => { this.sync(false, true); if (!document.hidden) { this.updateIdle(); this.updateShift(); } }, 30000);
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
      if (this.capturing || !this.cfg.hotkey || comboOf(e) !== this.cfg.hotkey) return;
      e.preventDefault();
      this.toggleDayNight();
    };
    // Activity tracking only matters for the burn-in guard. The listeners disarm themselves after the first
    // event and re-arm one second later, so between two arms the browser dispatches nothing to us at all
    // (a mouse move costs zero, not one call per event).
    this.onActivity = () => {
      this.activityAC?.abort();
      this.lastActivity = Date.now();
      document.documentElement.removeAttribute("data-eclipse-idle");
      this.rearm = setTimeout(() => this.armActivity(), 1000);
    };
    document.addEventListener("keydown", this.onKey, true);
    this.trackActivity(this.cfg.burnin);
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
    const root = document.documentElement;
    if (!this.cfg.burnin) { root.style.removeProperty("--eclipse-dx"); root.style.removeProperty("--eclipse-dy"); this.shiftStep = -1; return; }
    const step = Math.floor(Date.now() / SHIFT_MS) % SHIFT_STEPS.length;
    if (step === this.shiftStep) return;
    this.shiftStep = step;
    root.style.setProperty("--eclipse-dx", `${SHIFT_STEPS[step][0]}px`);
    root.style.setProperty("--eclipse-dy", `${SHIFT_STEPS[step][1]}px`);
  }

  stop() {
    clearInterval(this.timer);
    clearInterval(this.bootTimer);
    this.booting = false;
    this.mql?.removeEventListener("change", this.onScheme);
    this.store("SelectedGuildStore")?.removeChangeListener?.(this.onGuild);
    document.removeEventListener("keydown", this.onKey, true);
    this.trackActivity(false);
    this.clearLook();
    this.modal?.remove();
    this.modal = null;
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
    const rerender = () => { const p = root.parentElement; if (p) p.replaceChildren(this.getSettingsPanel()); };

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

    // theme card
    const themeStatus = () => {
      const i = this.themeInfo();
      if (!i.installed) return t("theme.missing");
      if (this.remoteVersion) return newer(this.remoteVersion, i.version) ? t("theme.available", { remote: this.remoteVersion, local: i.version }) : t("theme.latest", { version: i.version });
      return t(i.enabled ? "theme.on" : "theme.off", { version: i.version });
    };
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
    const outdated = info.installed && this.remoteVersion && newer(this.remoteVersion, info.version);
    const enableTheme = () => { BdApi.Themes.enable(THEME_ID); this.applyLook(); rerender(); };
    // only the action that applies: Install when missing, Update when a newer version was found, Enable when switched off,
    // otherwise a quiet Check (a permanent Update button next to Check was a duplicate)
    const themeAction = () => !info.installed ? busyButton(t("theme.install"), () => this.installTheme(), "toast.themeOk")
      : outdated ? busyButton(t("theme.update"), () => this.installTheme(), "toast.themeOk")
      : !info.enabled ? h("button", { class: "es-act", textContent: t("theme.enable"), onclick: enableTheme }) : null;
    const themeControls = h("div", { class: "es-sw" },
      info.installed && !outdated && busyButton(t("theme.check"), () => this.checkThemeUpdate(), null, true),
      themeAction());

    // hotkey capture field
    const keyField = h("input", { class: "es-in es-key", readOnly: true, value: cfg.hotkey || "", placeholder: t("hotkey.none") });
    keyField.onfocus = () => { this.capturing = true; keyField.value = ""; keyField.placeholder = t("hotkey.placeholder"); };
    keyField.onblur = () => { this.capturing = false; keyField.value = cfg.hotkey || ""; keyField.placeholder = t("hotkey.none"); };
    keyField.onkeydown = (e) => {
      e.preventDefault(); e.stopPropagation();
      if (e.key === "Backspace" || e.key === "Delete") { cfg.hotkey = ""; this.save(); keyField.blur(); return; }
      if (e.key === "Escape") return keyField.blur();
      const combo = comboOf(e);
      if (!combo || !/^(Ctrl|Alt|Meta)/.test(combo) && !/^F\d+$/.test(combo.split("+").pop())) return; // need a modifier (or an F key)
      cfg.hotkey = combo; this.save(); keyField.blur();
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
      const b = h("button", { class: `es-dot${on ? " on" : ""}`, title: id === "default" ? t("accent.default") : id, onclick: () => { cfg.accent = id; this.save(); this.applyLook(); rerender(); } });
      b.style.background = color ?? "conic-gradient(#8b7bff,#ff5c8a,#ffb340,#3ddc97,#4aa3ff,#8b7bff)";
      return b;
    };
    const customOn = /^#/.test(cfg.accent);
    const picker = h("label", { class: `es-dot es-pick${customOn ? " on" : ""}`, title: t("accent.custom") },
      h("input", { type: "color", value: customOn ? cfg.accent : "#8b7bff", "aria-label": t("accent.custom"),
        onchange: (e) => { cfg.accent = e.target.value; this.save(); this.applyLook(); rerender(); } }),
      customOn ? null : h("span", { textContent: "+" }));
    if (customOn) picker.style.background = cfg.accent;
    // server colour: a dot painted with the open server's colour, a small server glyph on it
    const serverOn = cfg.accent === "server";
    const serverDot = h("button", { class: `es-dot es-srv${serverOn ? " on" : ""}`, title: t("accent.server"), "aria-label": t("accent.server"),
      innerHTML: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><rect x="4" y="4" width="16" height="6" rx="2"/><rect x="4" y="14" width="16" height="6" rx="2"/></svg>',
      onclick: () => { cfg.accent = "server"; this.save(); this.serverColor = undefined; this.updateServerAccent(); this.applyLook(); setTimeout(rerender, 150); } });
    if (this.serverColor) serverDot.style.background = this.serverColor;
    const accents = h("div", { class: "es-sw" }, swatch("default"), serverDot, ...Object.entries(ACCENTS).map(([id, c]) => swatch(id, c)), picker);
    const guildName = this.store("GuildStore")?.getGuild?.(this.store("SelectedGuildStore")?.getGuildId?.())?.name;
    const accentDesc = !serverOn ? null : this.serverColor && guildName ? t("accent.serverOn", { name: guildName }) : t("accent.serverDesc");

    const tabs = { daynight: t("tab.daynight"), general: t("tab.general"), look: t("tab.look") };
    const tab = (this.tab in tabs) ? this.tab : "daynight";
    const smart = ["auto", "sun", "system"].includes(cfg.mode);
    const themeOn = info.installed && info.enabled;

    // right now, and what comes next: "Night · day at 07:00", or the rule holding the night
    const statusChip = () => {
      const state = this.target(), why = this.nightReason(), at = this.nextSwitch();
      const extra = why ? t(`now.${why}`) : at ? t(state === "day" ? "now.nextNight" : "now.nextDay", { at }) : "";
      return h("span", { class: "es-chip" }, `${t("now")}: `, h("b", { textContent: t(`now.${state}`) }), extra ? ` · ${extra}` : "");
    };
    const unit = (input, u) => h("div", { class: "es-num" }, input, h("span", { class: "es-desc", textContent: u }));

    const pages = {
      daynight: [
        card(null,
          row(t("mode.title"), null, seg(Object.fromEntries(MODES.map((m) => [m, t(`mode.${m}`)])), cfg.mode, (v) => { this.setMode(v); rerender(); })),
          cfg.mode === "auto" && row(t("schedule.day"), null, time(cfg.dayStart, set("dayStart", () => { this.sync(false, true); rerender(); }))),
          cfg.mode === "auto" && row(t("schedule.night"), null, time(cfg.nightStart, set("nightStart", () => { this.sync(false, true); rerender(); }))),
          cfg.mode === "sun" && row(t("sun.city"), [sunText(), t("sun.cityDesc")], cityBox()),
          cfg.mode === "sun" && row(t("sun.riseOff"), t("sun.offDesc"), unit(num(cfg.riseOffset, set("riseOffset", () => { this.sync(false, true); rerender(); })), "min")),
          cfg.mode === "sun" && row(t("sun.setOff"), null, unit(num(cfg.setOffset, set("setOffset", () => { this.sync(false, true); rerender(); })), "min")),
          cfg.mode !== "day" && row(t("night.title"), t("night.desc"), seg({ dark: t("night.dark"), darker: t("night.darker"), midnight: t("night.midnight") }, cfg.nightTheme, (v) => { cfg.nightTheme = v; this.save(); this.sync(true, false); }))),
        smart && card(t("rules.title"),
          row(t("rules.voice"), null, sw(cfg.ruleVoice, set("ruleVoice", () => this.sync(false, true)))),
          row(t("rules.game"), null, sw(cfg.ruleGame, set("ruleGame", () => this.sync(false, true))))),
      ],
      general: [
        card(null,
          row(t("lang.label"), null, seg({ auto: t("lang.auto"), en: "English", fr: "Français" }, cfg.language, (v) => { cfg.language = v; this.save(); this.renderButton(); rerender(); })),
          row(t("button.title"), t("button.desc"), sw(cfg.showButton, (v) => { cfg.showButton = v; this.save(); this.renderButton(); })),
          row(t("hotkey.title"), t("hotkey.desc"), keyField),
          row(t("fade.title"), t("fade.desc"), sw(cfg.fade, set("fade")))),
        card(t("theme.title"), row(themeStatus(), t("theme.desc"), themeControls)),
      ],
      look: [
        !themeOn && h("div", { class: "es-card es-row es-need" }, h("div", { class: "es-row-title", textContent: t("look.needTheme") }), themeAction()),
        card(t("look.style"),
          row(t("accent.title"), accentDesc, accents),
          row(t("density.title"), null, seg({ compact: t("density.compact"), normal: t("density.normal"), airy: t("density.airy") }, cfg.density, (v) => { cfg.density = v; this.save(); this.applyLook(); }))),
        card(t("look.interface"),
          row(t("hide.rail"), null, sw(cfg.hideRail, set("hideRail", () => this.applyLook()))),
          row(t("hide.members"), null, sw(cfg.hideMembers, set("hideMembers", () => this.applyLook()))),
          row(t("burnin.title"), t("burnin.desc"), sw(cfg.burnin, set("burnin", () => { this.applyLook(); rerender(); }))),
          cfg.burnin && row(t("burnin.idle"), null, unit(num(cfg.idleMinutes, set("idleMinutes", () => this.applyLook())), "min"), "sub")),
      ],
    };

    const root = h("div", { class: "es-wrap" },
      h("div", { class: "es-top" },
        h("div", { class: "es-tabs", role: "tablist" },
          Object.entries(tabs).map(([id, label]) => h("button", { class: id === tab ? "on" : "", role: "tab", "aria-selected": String(id === tab), textContent: label,
            onclick: () => { this.tab = id; rerender(); } }))),
        statusChip()),
      pages[tab].filter(Boolean));
    return root;
  }
};
