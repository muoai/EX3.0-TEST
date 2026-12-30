# 持續精進路線圖（Roadmap）

| 階段 | 狀態 | 核心目標 | 驗收門檻 |
| :--- | :--- | :--- | :--- |
| **S0-FOUNDATION** | **已完成（本次）** | 建立倉庫基石結構、保留原檔雜湊、補齊 CI 與契約測試 | `npm run check` 全數 PASS |
| **S1-SECURITY** | 待啟動 | 優先修復 [已知問題](KNOWN_ISSUES.md) KI-001～004；補齊離線 CSP、Validator、匯入上限／回滾、CSV 防公式注入、串流邊界與錯誤警示 | 新增安全測試套件並通過 |
| **S2-MODULARIZE** | 規劃中 | 依零依賴 UMD 拆分 `CORE-002/005/007/008` 與純商業邏輯，提供 `scripts/build.js` 產出單檔 `dist/` | `dist/` 可離線執行且零回歸 |
| **S3-TESTING** | 規劃中 | 擴充單元測試、安全測試與 `vm.Context` 啟動整合測試 | 核心換算與防護 100% 覆蓋 |
| **S4-GOVERNANCE** | 規劃中 | 補齊 `DATA-DICTIONARY.md`、`API-CONTRACTS.md` 與 `01..10` 開發報告 | 與實作簽名完全同步 |
| **S5-RELEASE** | 規劃中 | 完善 GitHub Actions 自動建置打包並附上實機 `MANUAL_PENDING` 檢核紀錄 | CI 綠燈與版本標籤發佈 |
