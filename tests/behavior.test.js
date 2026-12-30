"use strict";

// 特徵測試：鎖定 V0.1.0「目前的正確行為」，作為重構與安全強化的回歸防護。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/load-app.js");

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} 應約等於 ${expected}`);

test("預設狀態：基準單重與反推係數", () => {
  const m = loadApp().app.getMetrics();
  assert.equal(m.valid, true);
  close(m.unitWeight, 2.77 / 484);
  close(m.factor, 484 / 2.77);
  assert.equal(m.diffQty, -16);
});

test("標示數量模式與皮重扣除", () => {
  const m = loadApp({ stored: { mode: "nominal", baseWeight: 3, tareWeight: 0.5 } }).app.getMetrics();
  close(m.unitWeight, 2.5 / 500);
  close(m.fullTheoryGross, 3);
});

test("淨重不大於 0 時判定基準無效", () => {
  assert.equal(loadApp({ stored: { baseWeight: 1, tareWeight: 1 } }).app.getMetrics().valid, false);
});

test("四種取整模式", () => {
  const { applyRounding } = loadApp().app;
  assert.equal(applyRounding(10.5, "round"), 11);
  assert.equal(applyRounding(10.9, "floor"), 10);
  assert.equal(applyRounding(10.1, "ceil"), 11);
  assert.equal(applyRounding(10.126, "exact"), 10.13);
});

test("重量反推數量、數量正推重量（畫面輸出）", () => {
  const t = loadApp();
  assert.equal(t.el("calcQtyResult").textContent, "484 件");
  assert.equal(t.el("calcWeightResult").textContent, "2.862 kg");
});

test("單件重量模組：三向反推", () => {
  const solve = (stored) => loadApp({ stored }).app.getUnitWeightModuleResult();
  close(solve({ uwMode: "qty", uwSingleVal: 5, uwTotalVal: 1, uwTotalUnit: "kg" }).qty, 200);
  close(solve({ uwMode: "total", uwSingleVal: 5, uwQtyVal: 200 }).totalOut, 1);
  close(solve({ uwMode: "single", uwTotalVal: 1, uwQtyVal: 200 }).singleG, 5);
  assert.equal(solve({ uwMode: "single", uwQtyVal: 0 }).valid, false);
});

test("電子磅秤：毛重、皮重、淨重、件數", () => {
  const s = loadApp({ stored: { scaleGrossVal: 1.5, scaleTareVal: 0.5, scaleUwG: 4 } }).app.getScaleMetrics();
  close(s.netG, 1000);
  assert.equal(s.pcs, 250);
});

test("磅秤資料行解析", () => {
  const { parseScaleLine } = loadApp().app;
  const pick = (line) => {
    const r = parseScaleLine(line);
    return r && [r.val, r.unit, r.isStable];
  };
  assert.deepEqual(pick("ST,GS,+  2.770kg"), [2.77, "kg", true]);
  assert.deepEqual(pick("US,NT, 500.2 g"), [500.2, "g", false]);
  assert.deepEqual(pick("2770 g"), [2770, "g", true]);
  assert.equal(pick("-----"), null);
});

test("HTML 跳脫", () => {
  assert.equal(loadApp().app.escapeHtml(`<a b="'&">`), "&lt;a b=&quot;&#39;&amp;&quot;&gt;");
});

test("損毀的 localStorage 退回預設值", () => {
  assert.equal(loadApp({ stored: "{not json" }).app.state.actualQty, 484);
});

test("舊版部分狀態會補齊預設欄位", () => {
  const { state } = loadApp({ stored: { actualQty: 100 } }).app;
  assert.equal(state.actualQty, 100);
  assert.equal(state.nominalQty, 500);
});

test("加入紀錄並持久化；鎖定時清空按鈕停用", () => {
  const t = loadApp();
  t.el("addRecordBtn").click();
  assert.equal(t.savedState().records.length, 1);
  assert.equal(t.savedState().records[0].qty, 484);
  assert.equal(t.el("clearRecordsBtn").disabled, true);
  t.el("lockToggleBtn").click();
  assert.equal(t.el("clearRecordsBtn").disabled, false);
});

test("JSON 匯出後可匯入還原", () => {
  const source = loadApp();
  source.el("addRecordBtn").click();
  source.el("exportJsonBtn").click();
  const target = loadApp();
  target.importJson(source.downloads[0].content);
  assert.equal(target.savedState().records.length, 1);
});

test("非 JSON 內容匯入不改變現有狀態", () => {
  const t = loadApp();
  t.el("addRecordBtn").click();
  t.importJson("{broken");
  assert.equal(t.app.state.records.length, 1);
});
