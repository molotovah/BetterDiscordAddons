#!/usr/bin/env node
/**
 * Regenerates the addon tables of README.md from the meta headers of every
 * plugin (Plugins/<Name>/<Name>.plugin.js) and theme (Themes/<Name>/<Name>.theme.css).
 *
 *   node scripts/update-readme.js          rewrite README.md
 *   node scripts/update-readme.js --check  exit 1 if README.md is outdated or a header is invalid
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const README = path.join(ROOT, "README.md");
const REPO = "molotovah/BetterDiscordAddons"; // keep in sync with the @source/@updateUrl headers
const BRANCH = "main";
const REQUIRED = ["name", "author", "version", "description"];

/** Parse the first /** ... *\/ block of a file into a { key: value } object. */
function parseMeta(file) {
  const src = fs.readFileSync(file, "utf8");
  const block = src.match(/\/\*\*([\s\S]*?)\*\//)?.[1] ?? "";
  const meta = {};
  for (const m of block.matchAll(/^\s*\*?\s*@(\w+)\s+(.+?)\s*$/gm)) meta[m[1]] = m[2];
  return meta;
}

/** List addons of one kind: [{ folder, file, meta }]. */
function scan(dir, ext) {
  const base = path.join(ROOT, dir);
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .flatMap((d) => {
      const file = path.join(base, d.name, `${d.name}${ext}`);
      return fs.existsSync(file) ? [{ folder: `${dir}/${d.name}`, file, meta: parseMeta(file) }] : [];
    })
    .sort((a, b) => a.folder.localeCompare(b.folder));
}

function table(items, ext) {
  if (!items.length) return "_Nothing here yet — stay tuned!_";
  const rows = items.map(({ folder, meta }) => {
    const raw = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${folder}/${meta.name}${ext}`;
    const desc = (meta.description ?? "").split(" / ")[0]; // bilingual descriptions: keep the English half
    return `| [**${meta.name}**](${folder}) | ${desc} | \`${meta.version}\` | [⬇ Download](${raw}) |`;
  });
  return ["| Name | Description | Version | Download |", "| --- | --- | :---: | :---: |", ...rows].join("\n");
}

function main() {
  const check = process.argv.includes("--check");
  const plugins = scan("Plugins", ".plugin.js");
  const themes = scan("Themes", ".theme.css");

  // validate headers
  const problems = [];
  for (const { file, meta } of [...plugins, ...themes]) {
    const rel = path.relative(ROOT, file);
    for (const k of REQUIRED) if (!meta[k]) problems.push(`${rel}: missing @${k}`);
    if (meta.author && meta.author !== "molotovah") problems.push(`${rel}: unexpected @author "${meta.author}"`);
    for (const [k, v] of Object.entries(meta)) if (/CHANGE_ME/.test(v)) problems.push(`${rel}: @${k} still contains a placeholder`);
  }
  if (problems.length) {
    console.error(problems.join("\n"));
    if (check) process.exit(1);
  }

  const readme = fs.readFileSync(README, "utf8");
  const replaceBlock = (text, name, content) =>
    text.replace(new RegExp(`(<!-- ${name}:START -->)[\\s\\S]*?(<!-- ${name}:END -->)`), `$1\n${content}\n$2`);
  let next = replaceBlock(readme, "PLUGINS", table(plugins, ".plugin.js"));
  next = replaceBlock(next, "THEMES", table(themes, ".theme.css"));

  if (check) {
    if (next !== readme) { console.error("README.md is outdated: run `node scripts/update-readme.js`"); process.exit(1); }
    console.log("README.md is up to date");
  } else if (next !== readme) {
    fs.writeFileSync(README, next);
    console.log("README.md updated");
  } else {
    console.log("README.md already up to date");
  }
}

main();
