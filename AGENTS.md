# AGENTS.md — 開發與 AI 協作規範

本文件定義 `muoai/EX3.0-TEST`（`EX3.0-盤點磅秤工具`）的可編輯範圍、受保護契約與強制驗證閘門。

## 1. 專案基線（S0-FOUNDATION）

- 上游基準 commit：`b7a03abea26131bee19db8947ff448ee9b6049fa`
- 主程式檔案：`EX3.0-盤點磅秤工具V0.1.0.html`（89,135 bytes / 2,678 lines）
- 基線 SHA-256：`a98cfe4c4fbb337ab7568be869fad04556d5ed9a1d98a12e0abd4e61682cc012`
- 持久化鍵名：`weight_qty_converter_state_v1`

## 2. 受保護邊界（Protected）

1. **`LICENSE`**：維持 CC0-1.0 原文不變。
2. **`STORAGE_KEY`**：未經明確遷移設計與舊版相容函式前，不得更改 `weight_qty_converter_state_v1`。
3. **純離線零依賴原則**：禁止在 HTML 內加入任何外部 CDN、字型、圖片或 `http://` / `https://` 執行期資源。
4. **S0 基線狀態**：在尚未進入 S1（安全強化）分支前，不得直接修改 `EX3.0-盤點磅秤工具V0.1.0.html` 原始內容；所有測試與文件須以實際原始檔為準。

## 3. 允許編輯範圍（Editable）

- 文件：`README.md`、`CHANGELOG.md`、`CONTRIBUTING.md`、`SECURITY.md`、`docs/**`
- 驗證腳本與測試：`scripts/**`、`tests/**`
- CI 與模板：`.github/**`、`.editorconfig`、`.gitattributes`、`.gitignore`
- 進入 S1+ 階段後：於獨立分支或新版本檔實作安全強化與模組化。

## 4. 強制驗證閘門（Mandatory CI Gates）

任何變更送出前皆須通過：

```bash
npm run check
```

不得宣稱未實測項目為 `PASS`；實體 Web Serial 磅秤連線、列印排版與實機瀏覽器互動一律標記為 `MANUAL_PENDING`。

## 5. 階段式演進規範

請依 `docs/ROADMAP.md` 循序推進：
`S0 基石建立` → `S1 安全強化` → `S2 零依賴 UMD 模組化（CORE-002/005/007/008）` → `S3 自動化測試擴充` → `S4 AI 治理文件同步` → `S5 CI 打包與發佈`。
