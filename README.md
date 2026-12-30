# EX3.0-盤點磅秤工具

純離線、零外部依賴的單檔 HTML 盤點磅秤與重量／數量反推換算工具。

> 專案代號：`EX3.0-TEST`｜版本：`0.1.0`｜階段：`S0-FOUNDATION`

## 專案目標
以原始 V0.1.0 單檔應用為穩定基線，逐步建立安全、可測試、可追蹤及可持續演進的工程架構。開發遵循「先安全、再抽象；先相容、再重構；未驗收不得宣告完成」。

## 快速開始
### 離線使用
1. 下載 `EX3.0-盤點磅秤工具V0.1.0.html`。
2. 使用桌面版 Chrome 或 Edge 等現代瀏覽器開啟。
3. 不需安裝套件或連接網路。

本機狀態使用 localStorage，鍵名為 `weight_qty_converter_state_v1`。實體磅秤 Web Serial 與列印等項目依測試計畫管理。

### 自動化檢查
需求：Node.js 18 以上。
```bash
npm run check
```
個別執行：`npm run check:html`、`npm run baseline`、`npm test`。修改前請先看 [持續精進工作流程](docs/DEVELOPMENT.md) 與 [已知問題](docs/KNOWN_ISSUES.md)。

> **注意**：盤點紀錄若混用 kg 與 g，目前的合計列不正確（KI-001）。

## 目錄導覽
```text
.
├── .github/ISSUE_TEMPLATE/
├── .github/workflows/quality.yml
├── docs/
│   ├── AI-DEVELOPMENT-REPORT/
│   ├── ARCHITECTURE.md
│   ├── BASELINE_MANIFEST.json
│   ├── DATA_FORMAT.md
│   ├── DEVELOPMENT.md
│   ├── KNOWN_ISSUES.md
│   ├── MODULE_INVENTORY.md
│   ├── ROADMAP.md
│   ├── SECURITY_BASELINE.md
│   └── TEST_PLAN.md
├── scripts/
│   ├── baseline.mjs
│   ├── check-html.mjs
│   └── lib/baseline.js
├── tests/
│   ├── helpers/load-app.js
│   ├── baseline-contracts.test.js
│   ├── behavior.test.js
│   ├── known-issues.test.js
│   └── repo-consistency.test.js
├── EX3.0-盤點磅秤工具V0.1.0.html
├── AGENTS.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── package.json
└── VERSION.json
```

## 核心功能
- 基準校準與重量／數量雙向換算，支援 kg、g、台斤、lb。
- 單件重量、總重量與數量三向反推。
- 電子磅秤毛重、皮重、淨重與數量計算。
- Web Serial 電子秤連線介面。
- 快速對照表、盤點紀錄、JSON／CSV／Markdown 匯出及 JSON 匯入。
- 護眼模式、字級縮放與防誤觸鎖定。

## 工程規範
- 原始 HTML 基線與 CC0-1.0 LICENSE 受保護，不得任意覆寫。
- 維持 localStorage Key 相容；資料格式變更必須先設計遷移。
- 執行期維持純離線、零外部依賴。
- 所有變更先通過 `npm run check`；未實測項目不得標記 PASS。
- 實體 Web Serial、列印與實機互動依 `MANUAL_PENDING` 清單管理。

## 文件入口
- [AI／開發者協作規範](AGENTS.md)
- [架構說明](docs/ARCHITECTURE.md)
- [資料格式契約](docs/DATA_FORMAT.md)
- [模組與函式清冊](docs/MODULE_INVENTORY.md)
- [安全基線](docs/SECURITY_BASELINE.md)
- [測試計畫](docs/TEST_PLAN.md)
- [持續精進路線圖](docs/ROADMAP.md)
- [持續精進工作流程](docs/DEVELOPMENT.md)
- [已知問題](docs/KNOWN_ISSUES.md)
- [開發與驗收報告](docs/AI-DEVELOPMENT-REPORT/README.md)
- [變更紀錄](CHANGELOG.md)
- [貢獻指南](CONTRIBUTING.md)
- [安全政策](SECURITY.md)

## 授權
本專案採用 [CC0-1.0](LICENSE)。
