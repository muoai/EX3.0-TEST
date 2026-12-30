# Changelog

本專案依循 Semantic Versioning 與 S0–S5 階段式演進紀錄。

## [Unreleased]

### Added
- 零依賴行為測試（直接執行入口 HTML 的腳本）與文件一致性測試。
- `npm run baseline`／`baseline:update`：基線核對與重算。
- `docs/KNOWN_ISSUES.md`（KI-001～004）與 `docs/DEVELOPMENT.md`。

### Changed
- `npm run check` 納入基線核對；CI 增加 Node 18。
- 將專案首頁整理為標準根目錄 `README.md`，開發報告索引移至 `docs/AI-DEVELOPMENT-REPORT/`。
- 將架構、基線、資料格式、安全、測試與路線圖文件集中至 `docs/`。
- 將檢查腳本、契約測試及 GitHub Actions 工作流程移至標準目錄。
- 修正文件與實際目錄結構不一致的問題。

### Preserved
- 原始 V0.1.0 HTML、LICENSE、SHA-256 基線與 localStorage Key 不變。
- 保持純離線、零外部執行期依賴原則。

## [0.1.0] - 2026-12-30（S0-FOUNDATION）
- 建立 EX3.0-TEST 獨立倉庫基石、工程治理文件、靜態檢查與契約測試。
- 原始 HTML 與 CC0-1.0 LICENSE 原樣保留。
