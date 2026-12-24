// What can be checked without a browser: texts, release notes, links and pictures of the guides.
import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const read = (file) => readFileSync(path.join(root, file), "utf8");
const literal = (src, name, open, close) => {
  const at = src.indexOf(`const ${name} = ${open}`), end = src.indexOf(`\n${close};`, at);
  assert.ok(at >= 0 && end > at, `${name} not found`);
  return vm.runInNewContext(`(${src.slice(src.indexOf(open, at), end + 2)})`);
};
const slots = (text) => (String(text).match(/\{\w+\}/g) ?? []).sort().join();

for (const name of ["VoiceRadar", "EclipseSwitch"]) {
  const src = read(`Plugins/${name}/${name}.plugin.js`);
  const texts = literal(src, "I18N", "{", "}"), log = literal(src, "CHANGELOG", "[", "]");

  test(`${name}: the same texts and placeholders in English and French`, () => {
    assert.deepEqual(Object.keys(texts.fr).sort(), Object.keys(texts.en).sort());
    assert.deepEqual(Object.keys(texts.en).filter((k) => slots(texts.en[k]) !== slots(texts.fr[k])), []);
  });

  test(`${name}: every text used by name exists`, () => {
    const used = [...src.matchAll(/\bt\("([\w.]+)"/g)].map((m) => m[1]);
    assert.ok(used.length > 20);
    assert.deepEqual(used.filter((k) => !(k in texts.en)), []);
  });

  test(`${name}: the release notes start with the current version, in both languages`, () => {
    assert.equal(log[0].v, /@version\s+(\S+)/.exec(src)[1]);
    for (const { v, d, c } of log) {
      assert.match(d, /^\d{4}-\d\d-\d\d$/, v);
      for (const line of c) {
        assert.ok("nif".includes(line[0]) && line[1] && line[2], `${v}: ${line[1]}`);
        if (name === "VoiceRadar" && line[0] === "n") assert.ok(["radar", "alerts", "activity", "squads", "window"].includes(line[3]), `${v}: no topic on "${line[1]}"`);
      }
    }
  });
}

const walk = (dir) => readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const guides = ["README.md", ...walk("Plugins"), ...walk("Themes")].filter((f) => f.endsWith(".md"));

test("no long dash in addons and guides", () => {
  const files = [...guides, ...walk("Plugins"), ...walk("Themes")].filter((f) => /\.(md|js|css)$/.test(f));
  assert.deepEqual([...new Set(files)].filter((f) => read(f).includes("\u2014")), []);
});

test("links and pictures of the guides lead somewhere", () => {
  // same rule as GitHub: lower case, punctuation and emoji dropped, every space turned into a dash
  const anchors = (file) => {
    const s = read(file);
    return new Set([...[...s.matchAll(/^#+\s+(.+)$/gm)].map((m) => m[1].toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, "").replace(/\s/g, "-")), ...[...s.matchAll(/<a (?:id|name)="([^"]+)"/g)].map((m) => m[1])]);
  };
  const broken = [];
  for (const file of guides) {
    const s = read(file), links = [...[...s.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]), ...[...s.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1])];
    for (const link of links) {
      if (/^(https?|mailto):/.test(link)) continue;
      const [to, anchor] = decodeURIComponent(link).split("#"), target = to ? path.join(path.dirname(file), to) : file;
      if (!existsSync(path.join(root, target))) broken.push(`${file}: ${link}`);
      else if (anchor && target.endsWith(".md") && !anchors(target).has(anchor)) broken.push(`${file}: ${link}`);
    }
  }
  assert.deepEqual(broken, []);
});
