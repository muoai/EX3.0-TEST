# EX3.0-盤點磅秤工具（EX3.0-TEST）

純離線、零外部依賴的單檔 HTML 盤點磅秤與重量／數量反推換算工具。本倉庫目前處於 **`S0-FOUNDATION`（基石結構建立階段）**，保留原始 `EX3.0-盤點磅秤工具V0.1.0.html` 完整位元組不變，並補齊自動化靜態檢查、契約測試、GitHub Actions CI 與工程治理文件，作為後續 **S1 安全強化 → S2 模組化重構 → S3 自動測試 → S4 治理文件 → S5 發佈打包** 的穩定起點。

## 快速開始

### 1. 直接離線使用

1. 下載或複製倉庫內的 `EX3.0-盤點磅秤工具V0.1.0.html`。
2. 以桌面版 Chrome 或 Edge（或任一現代瀏覽器）直接雙擊開啟，無需安裝任何套件或連網。
3. 本機資料儲存於瀏覽器 `localStorage`，鍵名為 `weight_qty_converter_state_v1`。

> 注意：實體電子秤 **Web Serial API** 連線功能與列印排版屬於 `MANUAL_PENDING` 項目，需於桌面版 Chrome / Edge 搭配實機驗證。

### 2. 本地自動化檢查（零外部套件）

需要 Node.js 18 以上（CI 測試矩陣涵蓋 Node.js 20 與 22）：

```bash
npm run check
```

或分開執行：

```bash
npm run check:html   # 靜態 HTML/JS 語法、外部 URL、ID 完整性與基線雜湊檢查
npm test             # 契約測試（檔案雜湊、STORAGE_KEY、核心公式與安全基線標記）
```

## 倉庫結構

```text
EX3.0-TEST/
├── EX3.0-盤點磅秤工具V0.1.0.html   # S0 原始基線主程式（不可任意覆寫）
├── LICENSE                         # CC0-1.0 授權條款（原樣保留）
├── README.md                       # 專案總覽與快速開始
├── AGENTS.md                       # AI / 開發者協作邊界與 CI 閘門規範
├── CONTRIBUTING.md                 # 分支、提交與 PR 流程
├── SECURITY.md                     # 資安原則與回報方式
├── CHANGELOG.md                    # 版本變更紀錄
├── VERSION.json                    # 機器可讀版本與基線資訊
├── package.json                    # 零依賴自動化檢查腳本入口
├── .editorconfig                   # 統一編碼與縮排規範
├── .gitattributes                  # 統一換行符與二進位檔案設定
├── .gitignore                      # 忽略暫存與系統檔案
├── .github/
│   ├── workflows/quality.yml       # GitHub Actions CI（Node 20 / 22）
│   ├── PULL_REQUEST_TEMPLATE.md    # PR 檢核清單
│   └── ISSUE_TEMPLATE/             # 錯誤回報與功能建議範本
├── docs/
│   ├── ARCHITECTURE.md             # 分層架構與離線設計原則
│   ├── BASELINE_MANIFEST.json      # S0 原始檔案位元組／行數／SHA-256 清單
│   ├── DATA_FORMAT.md              # localStorage 結構、單位與匯出契約
│   ├── MODULE_INVENTORY.md         # 24 個內部函式與四大功能模組清冊
│   ├── SECURITY_BASELINE.md        # S0 安全稽核現況與 S1 強化清單
│   ├── TEST_PLAN.md                # 自動化驗證與人工實機檢核表
│   ├── ROADMAP.md                  # S0 → S5 持續精進路線圖
│   └── AI-DEVELOPMENT-REPORT/      # 未來各階段變更與驗收報告目錄
├── scripts/
│   └── check-html.mjs              # 零依賴靜態 HTML / JS 檢查腳本
└── tests/
    └── baseline-contracts.test.js  # Node 內建 node:test 契約測試
```

## 核心功能（V0.1.0 基線）

- **基準校準與雙向換算**：支援 `actual`（實測數）與 `nominal`（標示總數）模式，單位涵蓋 `kg`、`g`、`台斤`、`lb`。
- **單件重量計算模組**：支援 `qty`、`total`、`single` 三向反推與 `g` / `kg` 切換。
- **電子磅秤模組**：支援毛重／皮重／淨重與計數計算，並內建 `navigator.serial` Web Serial 連線介面。
- **快速對照表與盤點紀錄**：提供 `byQty` 雙模式對照表、盤點紀錄表、JSON 匯出入、CSV 匯出、Markdown 匯出與列印。
- **護眼輔助與防誤觸鎖定**：內建工具列收合、字級縮放、深色護眼切換與預設鎖定（`isUnlocked = false`）開關。

## 開發原則

- **先安全、再抽象；先相容、再重構；未驗收不得宣告完成。**
- 保持 `STORAGE_KEY = "weight_qty_converter_state_v1"` 向後相容。
- 保持零外部依賴、純離線可執行特性。

## 授權

本專案採用 [CC0-1.0](./LICENSE) 授權。
