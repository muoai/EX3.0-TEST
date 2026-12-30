# AGENTS.md — 開發與 AI 協作規範

本文件定義 `muoai/EX3.0-TEST` 的專案邊界、受保護契約及必要驗證。

## 專案基線
- 專案：EX3.0-盤點磅秤工具
- 版本：參照 `VERSION.json`
- 主程式：`EX3.0-盤點磅秤工具V0.1.0.html`
- 基線 SHA-256：參照 `VERSION.json` 與 `docs/BASELINE_MANIFEST.json`
- localStorage Key：`weight_qty_converter_state_v1`

## 受保護邊界
1. `LICENSE`：維持 CC0-1.0 原文。
2. 原始 V0.1.0 HTML：除非明確進入核准的安全強化或重構階段，不得覆寫基線。
3. localStorage Key：未完成遷移設計與舊版相容測試前不得更改。
4. 純離線原則：禁止加入外部 CDN、遠端字型、圖片或執行期 HTTP(S) 資源。
5. 基線 manifest：更新正式基線時須同步更新版本資訊、雜湊及變更紀錄。

## 允許編輯範圍
- 文件：根目錄治理文件及 `docs/**`
- 檢查工具：`scripts/**`
- 自動化測試：`tests/**`
- CI 與範本：`.github/**`
- 應用程式：依 ROADMAP 階段與明確變更計畫進行。

## 必要驗證
提交前執行 `npm run check`（流程見 `docs/DEVELOPMENT.md`，缺陷見 `docs/KNOWN_ISSUES.md`）。不得將靜態檢查等同完整功能驗收。實體 Web Serial、列印及特定瀏覽器操作須保留 `MANUAL_PENDING`，直到實際驗證完成。

## 演進順序
依 `docs/ROADMAP.md` 推進 S0 基礎、S1 安全、S2 模組化、S3 測試、S4 治理與 S5 發佈。每階段須有變更範圍、測試證據及回復策略。
