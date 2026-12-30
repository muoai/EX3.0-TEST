"use strict";

// 基線雜湊與靜態指標的唯一計算來源（供工具與測試共用）。
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const count = (text, re) => (text.match(re) || []).length;

function describeFile(rootDir, rel) {
  const buffer = fs.readFileSync(path.join(rootDir, rel));
  return {
    path: rel,
    bytes: buffer.length,
    lines: count(buffer.toString("utf8"), /\n/g),
    sha256: crypto.createHash("sha256").update(buffer).digest("hex")
  };
}

function staticMetrics(html, storageKey) {
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  const js = scripts.map((m) => m[1]).join("\n");
  const ids = [...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
  const refs = [...new Set([...js.matchAll(/getElementById\(\s*['"]([^'"]+)['"]\s*\)/g)].map((m) => m[1]))];
  return {
    externalUrls: new Set(html.match(/https?:\/\/[^\s"'<>)]+/gi) || []).size,
    scriptTags: scripts.length,
    internalFunctions: count(js, /^\s*(?:async\s+)?function\s+\w+\s*\(/gm),
    getElementByIdRefs: refs.length,
    duplicateDomIds: ids.length - new Set(ids).size,
    missingDomIds: refs.filter((id) => !ids.includes(id)).length,
    hasCspMeta: /http-equiv\s*=\s*["']Content-Security-Policy["']/i.test(html),
    innerHtmlAssignments: count(js, /\.innerHTML\s*=/g),
    jsonParseCalls: count(js, /JSON\.parse\s*\(/g),
    navigatorSerialCalls: count(js, /navigator\.serial\./g),
    csvExportMimeMatches: count(js, /text\/csv/g),
    storageKey
  };
}

module.exports = { describeFile, staticMetrics };
