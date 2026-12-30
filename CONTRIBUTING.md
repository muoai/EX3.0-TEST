# 貢獻與開發流程

感謝參與 `EX3.0-TEST`（`EX3.0-盤點磅秤工具`）的持續精進。

## 分支建議

- `main`：穩定基線，僅接收已通過 CI 檢查的變更。
- `feat/<topic>`：新功能或 S2+ 模組開發。
- `sec/<topic>`：S1 安全強化與修補。
- `docs/<topic>`：文件、架構說明與測試計畫更新。

## 提交前檢查

1. 確認沒有加入任何外部 CDN 或網路依賴。
2. 確認 `STORAGE_KEY`（`weight_qty_converter_state_v1`）保持相容。
3. 執行 `npm run check`，確認全部測試通過。
4. 若修改版本號或基線狀態，請同步更新 `VERSION.json`、`CHANGELOG.md` 與對應文件。
5. 提交 PR 時請完整填寫 `.github/PULL_REQUEST_TEMPLATE.md`，並清楚區分「自動化測試已通過」與「需人工實機驗證（`MANUAL_PENDING`）」。
