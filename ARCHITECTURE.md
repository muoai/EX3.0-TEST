# 架構說明（Architecture）

## 1. 目前架構（S0-FOUNDATION）

目前 `EX3.0-盤點磅秤工具V0.1.0.html` 為單檔純離線 HTML5 應用：

- **Markup + Style + Script 內嵌單檔**：零外部 CSS / JS / 字型 / 圖片依賴。
- **單一 IIFE 作用域**：所有邏輯封裝於 `(function () { "use strict"; ... })();`，避免污染全域變數。
- **本機持久化**：使用瀏覽器 `localStorage` 單一鍵名 `weight_qty_converter_state_v1`。
- **硬體擴充介面**：透過瀏覽器原生 `navigator.serial`（Web Serial API）支援實體電子磅秤串流讀取。

## 2. 目標架構（S2 模組化參考）

後續進入 S2 階段時，將採零依賴 UMD 五層架構，同時維持單檔 `dist/` 離線輸出能力：

```text
src/
  core/
    storage-adapter.js   # CORE-002：localStorage 存取與錯誤回報
    validator.js         # CORE-005：白名單、邊界檢查與原型鏈防護
    import-guard.js      # CORE-007：JSON 匯入驗證與失敗回滾
    export-engine.js     # CORE-008：CSV 防公式注入 / JSON / MD 匯出
  modules/               # 純函式商業邏輯（換算、對照表、磅秤協定解析）
  ui/                    # 樣板與樣式
  app/                   # DOM 事件與畫面狀態調度
```

所有核心換算與驗證模組須脫離 DOM，讓 Node.js 自動化測試可直接 `require()` 驗證。
