"use strict";

// 文件與設定不得與實際內容脫節。
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(rootDir, rel), "utf8");
const version = JSON.parse(read("VERSION.json"));

function markdownFiles(dir = "") {
  return fs.readdirSync(path.join(rootDir, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = path.join(dir, e.name);
    if (e.isDirectory()) return [".git", "node_modules"].includes(e.name) ? [] : markdownFiles(rel);
    return e.name.endsWith(".md") ? [rel] : [];
  });
}

test("版本號在 package.json、VERSION.json、入口檔名一致", () => {
  assert.equal(JSON.parse(read("package.json")).version, version.version);
  assert.ok(version.entryFile.endsWith(`V${version.version}.html`));
});

test("Markdown 相對連結皆指向存在的路徑", () => {
  const broken = [];
  for (const file of markdownFiles()) {
    for (const [, target] of read(file).matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      const resolved = path.join(rootDir, path.dirname(file), decodeURI(target.split("#")[0]));
      if (!fs.existsSync(resolved)) broken.push(`${file} -> ${target}`);
    }
  }
  assert.deepEqual(broken, []);
});

test("模組清冊的函式名稱與行號符合入口檔", () => {
  const lines = read(version.entryFile).split("\n");
  const actual = [];
  lines.forEach((line, i) => {
    const m = line.match(/^\s*(?:async\s+)?function\s+(\w+)\s*\(/);
    if (m) actual.push(`${m[1]}:${i + 1}`);
  });
  const documented = [...read("docs/MODULE_INVENTORY.md").matchAll(/\| `(\w+)\([^`]*\)` \| (\d+) \|/g)]
    .map((m) => `${m[1]}:${m[2]}`);
  assert.deepEqual(documented.sort(), actual.sort());
});

test("已知問題清冊與 todo 測試一一對應", () => {
  const ids = (text, re) => [...text.matchAll(re)].map((m) => m[1]).sort();
  assert.deepEqual(
    ids(read("docs/KNOWN_ISSUES.md"), /^\| (KI-\d{3}) \|.*\| OPEN \|$/gm),
    ids(read("tests/known-issues.test.js"), /test\("(KI-\d{3}) .*todo: true/g)
  );
});
