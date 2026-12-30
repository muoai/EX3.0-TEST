# 已知問題（Known Issues）

以下問題存在於 V0.1.0 基線。均已由 `tests/known-issues.test.js` 在最小 DOM 模擬環境重現；真實瀏覽器確認為 `MANUAL_PENDING`。

| 編號 | 嚴重度 | 問題 | 影響 | 建議修法 | 狀態 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| KI-001 | 高 | 盤點紀錄合計直接相加 `gross`／`net`，未依各筆 `unitLabel` 換算 | 1 kg 與 500 g 兩筆會顯示合計 `501 kg`（應為 1.5 kg） | 先以 `UNIT_META.toGrams` 換算成克，再轉為目前單位 | OPEN |
| KI-002 | 高 | JSON 匯入未驗證紀錄內容，且在渲染前就寫入 `localStorage` | 壞紀錄（如 `null`）覆蓋原紀錄，之後每次開啟渲染都拋錯 | 先驗證、再套用、最後寫入；載入時過濾壞紀錄 | OPEN |
| KI-003 | 中 | CSV 備註欄未跳脫公式前綴 | 試算表開啟時備註可能被當成公式執行 | 以 `=` `+` `-` `@` Tab CR 開頭者加上前置 `'` | OPEN |
| KI-004 | 中 | 匯出日期使用 UTC（`toISOString`） | 台灣時間 08:00 前匯出，檔名與報表日期為前一天 | 改用本地日期組字串 | OPEN |

嚴重度：高＝資料或數字錯誤；中＝特定情境下錯誤。

## 處理流程
1. 修復入口 HTML。
2. 移除對應測試的 `todo`，並將本表狀態改為 `FIXED`。
3. 執行 `npm run baseline:update`，更新 `CHANGELOG.md` 與相關文件。
4. 執行 `npm run check`。
