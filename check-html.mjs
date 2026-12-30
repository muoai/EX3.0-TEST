import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const rootDir = process.cwd();
const versionPath = path.join(rootDir, "VERSION.json");
const version = JSON.parse(fs.readFileSync(versionPath, "utf8"));
const htmlPath = path.join(rootDir, version.entryFile);

if (!fs.existsSync(htmlPath)) {
  console.error(`[FAIL] 找不到入口檔案: ${version.entryFile}`);
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, "utf8");
const errors = [];
const warnings = [];

// 1. External URLs check
const externalUrls = [...new Set([...html.matchAll(/https?:\/\/[^\s"'<>)]+/gi)].map((m) => m[0]))];
if (externalUrls.length > 0) {
  errors.push(`偵測到 ${externalUrls.length} 個外部 URL: ${externalUrls.join(", ")}`);
}

// 2. Extract and parse inline scripts
const scriptBlocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
let jsCode = "";
scriptBlocks.forEach((m, idx) => {
  if (/\bsrc\s*=/i.test(m[1])) {
    errors.push(`第 ${idx + 1} 個 <script> 含外部 src 屬性`);
  }
  jsCode += m[2] + "\n";
});

try {
  new vm.Script(jsCode, { filename: version.entryFile });
} catch (err) {
  errors.push(`JS 語法錯誤: ${err.message}`);
}

// 3. Duplicate DOM IDs & missing getElementById references
const idMatches = [...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
const idCounts = new Map();
for (const id of idMatches) {
  idCounts.set(id, (idCounts.get(id) || 0) + 1);
}
const duplicateIds = [...idCounts.entries()].filter(([, c]) => c > 1);
if (duplicateIds.length > 0) {
  errors.push(`重複 DOM ID: ${duplicateIds.map(([id, c]) => `${id}(${c})`).join(", ")}`);
}

const htmlIdSet = new Set(idMatches);
const refIds = [...new Set([...jsCode.matchAll(/getElementById\(\s*['"]([^'"]+)['"]\s*\)/g)].map((m) => m[1]))];
const missingIds = refIds.filter((id) => !htmlIdSet.has(id));
if (missingIds.length > 0) {
  errors.push(`JS 參照不存在的 DOM ID: ${missingIds.join(", ")}`);
}

// 4. Dangerous dynamic execution & native dialog checks
if (/\beval\s*\(/.test(jsCode)) errors.push("偵測到 eval()");
if (/\bnew\s+Function\b/.test(jsCode)) errors.push("偵測到 new Function");
if (/document\.write\s*\(/.test(jsCode)) errors.push("偵測到 document.write()");
if (/\b(?:alert|confirm|prompt)\s*\(/.test(jsCode)) errors.push("偵測到原生 alert/confirm/prompt");

// 5. Stage-aware security baseline warnings (S0 tracks; S1+ will enforce)
const hasCsp = /http-equiv\s*=\s*["']Content-Security-Policy["']/i.test(html);
const innerHtmlCount = (jsCode.match(/\.innerHTML\s*=/g) || []).length;
if (!hasCsp) {
  if (version.stage === "S0-FOUNDATION") {
    warnings.push("尚未配置離線 Content-Security-Policy <meta>（排入 S1 必補）");
  } else {
    errors.push("缺少離線 Content-Security-Policy <meta>");
  }
}
if (innerHtmlCount > 0) {
  warnings.push(`偵測到 ${innerHtmlCount} 處 innerHTML 賦值（排入 S1 逐項稽核）`);
}

console.log(`[check-html] 檔案: ${version.entryFile} | 階段: ${version.stage}`);
console.log(`[check-html] 外部 URL: ${externalUrls.length} | Script 區塊: ${scriptBlocks.length} | DOM ID: ${htmlIdSet.size} | getElementById: ${refIds.length}`);

for (const w of warnings) {
  console.warn(`[WARN] ${w}`);
}

if (errors.length > 0) {
  for (const e of errors) console.error(`[FAIL] ${e}`);
  process.exit(1);
}

console.log("[PASS] 靜態 HTML/JS 基線檢查通過");
