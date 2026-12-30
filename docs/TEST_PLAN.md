# 測試計畫（Test Plan）

## 1. 自動化測試（CI 強制執行）

由 `npm run check` 觸發，使用 Node.js 內建模組（零外部套件）：

1. **`scripts/check-html.mjs`**
   - 驗證 `VERSION.json` 指定入口檔存在。
   - 驗證無外部 `http://` / `https://` 資源連結。
   - 驗證所有 `<script>` 區塊可通過 `new vm.Script()` 語法解析。
   - 驗證 HTML 無重複 `id`，且所有 `getElementById("...")` 皆存在於 DOM。
   - 驗證無 `eval()`、`new Function()`、`document.write()` 與原生 `alert/confirm/prompt`。
   - 輸出 CSP 與 `innerHTML` 狀態稽核資訊（S0 階段視為基線提醒，S1 起將改為強制阻擋）。
2. **`tests/baseline-contracts.test.js`**（`node --test`）
   - 驗證 `EX3.0-盤點磅秤工具V0.1.0.html` 與 `LICENSE` 的 SHA-256與入口檔位元組數符合 `VERSION.json` 與 `docs/BASELINE_MANIFEST.json`。
   - 驗證 `STORAGE_KEY === "weight_qty_converter_state_v1"`。
   - 驗證 `UNIT_META` 四大單位換算倍率（`kg`/`g`/`catty`/`lb`）。
   - 驗證 `DEFAULT_STATE` 核心預設值與 `isUnlocked = false` 預設鎖定。
   - 驗證 24 個核心內部函式簽名存在。
3. **`scripts/baseline.mjs`**：核對雜湊、位元組數、行數與靜態指標。
4. **`tests/behavior.test.js`**：在最小 DOM 模擬中執行主程式，驗證換算、解析與持久化。
5. **`tests/known-issues.test.js`**：以 `todo` 追蹤 [已知問題](KNOWN_ISSUES.md)，不阻擋 CI。
6. **`tests/repo-consistency.test.js`**：版本號、Markdown 連結、函式行號與問題編號一致性。

## 2. 人工實機驗證（`MANUAL_PENDING`）

以下項目無法僅靠 Node.js 靜態／契約測試驗證，每次功能異動後須於實機環境確認：

- [ ] `MANUAL_PENDING`：桌面版 Chrome / Edge 直接雙擊離線開啟無 Console Error。
- [ ] `MANUAL_PENDING`：實體電子秤透過 Web Serial API 連線、去皮、歸零、穩定判定與斷線處理。
- [ ] `MANUAL_PENDING`：列印預覽排版（A4 直式／橫式）與分頁清晰度。
- [ ] `MANUAL_PENDING`：護眼主題切換、字級縮放與行動版螢幕響應式檢查。
- [ ] `MANUAL_PENDING`：匯出 JSON / CSV / Markdown 後於 Excel / 文字編輯器開啟驗證繁體中文無亂碼。
