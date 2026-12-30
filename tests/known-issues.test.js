"use strict";

// 已知問題：斷言描述「應有行為」，目前以 todo 標記（失敗不阻擋 CI）。
// 修復後請移除 todo，使其成為正式回歸測試，並更新 docs/KNOWN_ISSUES.md。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/load-app.js");

const record = (over) => ({
  time: "1/1 08:00", note: "", gross: 1, net: 1, qty: 1, diff: 0,
  unitLabel: "kg", exact: false, ...over
});

test("KI-001 混合單位紀錄的合計應先換算", { todo: true }, () => {
  const t = loadApp({
    stored: { records: [record({ gross: 1, net: 1 }), record({ gross: 500, net: 500, unitLabel: "g" })] }
  });
  assert.match(t.el("recordTableFoot").innerHTML, /<td>1\.5 kg<\/td>/);
});

test("KI-002 匯入壞紀錄不得寫入現行狀態", { todo: true }, () => {
  const t = loadApp();
  t.el("addRecordBtn").click();
  t.importJson({ records: [null] });
  assert.equal(t.savedState().records[0]?.qty, 484);
});

test("KI-003 CSV 備註欄應防公式注入", { todo: true }, () => {
  const t = loadApp({ stored: { records: [record({ note: "=1+1" })] } });
  t.el("exportCsvBtn").click();
  assert.doesNotMatch(t.downloads[0].content, /,"=1\+1",/);
});

test("KI-004 匯出檔名日期應使用本地日期", { todo: true }, () => {
  const previous = process.env.TZ;
  process.env.TZ = "Asia/Taipei";
  try {
    const t = loadApp({ now: "2026-12-30T23:00:00Z" }); // 台北 12/31 07:00
    t.el("exportJsonBtn").click();
    assert.match(t.downloads[0].filename, /2026-12-31/);
  } finally {
    if (previous === undefined) delete process.env.TZ; else process.env.TZ = previous;
  }
});
