// 用法：node scripts/baseline.mjs            核對基線（不寫檔）
//       node scripts/baseline.mjs --update   入口 HTML 經核准變更後，重算基線
// LICENSE 雜湊受保護，--update 不會改寫它。
import fs from "node:fs";
import path from "node:path";
import lib from "./lib/baseline.js";

const rootDir = process.cwd();
const read = (rel) => JSON.parse(fs.readFileSync(path.join(rootDir, rel), "utf8"));
const write = (rel, data) => fs.writeFileSync(path.join(rootDir, rel), JSON.stringify(data, null, 2) + "\n");

const version = read("VERSION.json");
const manifest = read("docs/BASELINE_MANIFEST.json");
const entry = lib.describeFile(rootDir, version.entryFile);
const metrics = lib.staticMetrics(fs.readFileSync(path.join(rootDir, version.entryFile), "utf8"), version.storageKey);
const licenseNow = lib.describeFile(rootDir, "LICENSE");
const licenseBase = manifest.files.find((f) => f.path === "LICENSE");

if (licenseNow.sha256 !== licenseBase.sha256) {
  console.error("[FAIL] LICENSE 內容與基線不符，請還原（此工具不會改寫 LICENSE 基線）");
  process.exit(1);
}

if (process.argv.includes("--update")) {
  const today = new Intl.DateTimeFormat("en-CA").format(new Date()); // 本地日期 YYYY-MM-DD
  Object.assign(version, {
    baselineSha256: entry.sha256,
    baselineBytes: entry.bytes,
    baselineLines: entry.lines,
    updatedAt: today
  });
  manifest.capturedAt = today;
  manifest.files = [entry, licenseBase];
  manifest.staticMetrics = metrics;
  write("VERSION.json", version);
  write("docs/BASELINE_MANIFEST.json", manifest);
  console.log(`[baseline] 已更新：${entry.sha256}`);
  console.log("[baseline] 請同步更新 CHANGELOG.md、SECURITY_BASELINE.md、MODULE_INVENTORY.md");
} else {
  const diffs = [];
  const compare = (label, actual, expected) => {
    if (actual !== expected) diffs.push(`${label}: 實際 ${actual}，基線 ${expected}`);
  };
  compare("sha256", entry.sha256, version.baselineSha256);
  compare("bytes", entry.bytes, version.baselineBytes);
  compare("lines", entry.lines, version.baselineLines);
  const base = manifest.files.find((f) => f.path === version.entryFile) || {};
  for (const key of ["sha256", "bytes", "lines"]) compare(`manifest.${key}`, entry[key], base[key]);
  for (const [key, value] of Object.entries(metrics)) compare(`staticMetrics.${key}`, value, manifest.staticMetrics[key]);
  if (diffs.length) {
    diffs.forEach((d) => console.error(`[FAIL] ${d}`));
    process.exit(1);
  }
  console.log("[PASS] 基線與靜態指標一致");
}
