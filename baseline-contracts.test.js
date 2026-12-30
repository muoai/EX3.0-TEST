"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const rootDir = process.cwd();
const version = JSON.parse(fs.readFileSync(path.join(rootDir, "VERSION.json"), "utf8"));
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, "docs/BASELINE_MANIFEST.json"), "utf8"));
const htmlBuffer = fs.readFileSync(path.join(rootDir, version.entryFile));
const htmlText = htmlBuffer.toString("utf8");

test("S0 基線 HTML 檔案完整性（SHA-256 與位元組數）", () => {
  const actualSha = crypto.createHash("sha256").update(htmlBuffer).digest("hex");
  assert.equal(actualSha, version.baselineSha256);
  assert.equal(htmlBuffer.length, version.baselineBytes);
  const htmlEntry = manifest.files.find((f) => f.path === version.entryFile);
  assert.ok(htmlEntry, "BASELINE_MANIFEST.json 應包含主 HTML 檔案");
  assert.equal(actualSha, htmlEntry.sha256);
});

test("LICENSE（CC0-1.0）完整性", () => {
  const licenseBuffer = fs.readFileSync(path.join(rootDir, "LICENSE"));
  const actualSha = crypto.createHash("sha256").update(licenseBuffer).digest("hex");
  const licenseEntry = manifest.files.find((f) => f.path === "LICENSE");
  assert.ok(licenseEntry, "BASELINE_MANIFEST.json 應包含 LICENSE");
  assert.equal(actualSha, licenseEntry.sha256);
});

test("localStorage STORAGE_KEY 契約不變", () => {
  assert.match(htmlText, /const\s+STORAGE_KEY\s*=\s*"weight_qty_converter_state_v1";/);
  assert.equal(version.storageKey, "weight_qty_converter_state_v1");
});

test("預設防誤觸鎖定（isUnlocked 預設為 false）", () => {
  assert.match(htmlText, /let\s+isUnlocked\s*=\s*false;/);
});

test("UNIT_META 四大單位換算常數契約", () => {
  assert.match(htmlText, /kg:\s*\{\s*label:\s*"kg".*toGrams:\s*1000/);
  assert.match(htmlText, /g:\s*\{\s*label:\s*"g".*toGrams:\s*1\b/);
  assert.match(htmlText, /catty:\s*\{\s*label:\s*"台斤".*toGrams:\s*600/);
  assert.match(htmlText, /lb:\s*\{\s*label:\s*"lb".*toGrams:\s*453\.59237/);
});

test("DEFAULT_STATE 核心基準預設值契約", () => {
  assert.match(htmlText, /nominalQty:\s*500,/);
  assert.match(htmlText, /actualQty:\s*484,/);
  assert.match(htmlText, /baseWeight:\s*2\.77,/);
  assert.match(htmlText, /uwSingleVal:\s*5\.723,/);
  assert.match(htmlText, /records:\s*\[\]/);
});

test("核心 24 個內部函式存在", () => {
  const expectedFunctions = [
    "loadState",
    "saveState",
    "showToast",
    "fmt",
    "parseNum",
    "getMetrics",
    "applyRounding",
    "escapeHtml",
    "copyText",
    "fallbackCopy",
    "downloadFile",
    "syncToolbarUI",
    "syncInputsFromState",
    "renderAll",
    "getUnitWeightModuleResult",
    "renderUnitWeightModule",
    "getScaleMetrics",
    "renderScaleModule",
    "parseScaleLine",
    "disconnectScaleSerial",
    "connectScaleSerial",
    "renderRefTable",
    "renderRecords",
    "bindNumberInput"
  ];
  for (const name of expectedFunctions) {
    const re = new RegExp(`(?:async\\s+)?function\\s+${name}\\s*\\(`);
    assert.match(htmlText, re, `缺少函式 ${name}`);
  }
});

test("純離線原則：零外部 http/https 資源", () => {
  const matches = htmlText.match(/https?:\/\/[^\s"'<>)]+/gi) || [];
  assert.equal(matches.length, 0);
});

test("治理文件與 CI 必備檔案存在", () => {
  const requiredFiles = [
    "README.md",
    "AGENTS.md",
    "CHANGELOG.md",
    "CONTRIBUTING.md",
    "SECURITY.md",
    "VERSION.json",
    "package.json",
    ".editorconfig",
    ".gitattributes",
    ".gitignore",
    ".github/workflows/quality.yml",
    ".github/PULL_REQUEST_TEMPLATE.md",
    "docs/ARCHITECTURE.md",
    "docs/BASELINE_MANIFEST.json",
    "docs/DATA_FORMAT.md",
    "docs/MODULE_INVENTORY.md",
    "docs/SECURITY_BASELINE.md",
    "docs/TEST_PLAN.md",
    "docs/ROADMAP.md",
    "scripts/check-html.mjs",
    "tests/baseline-contracts.test.js"
  ];
  for (const rel of requiredFiles) {
    assert.equal(fs.existsSync(path.join(rootDir, rel)), true, `缺少檔案: ${rel}`);
  }
});
