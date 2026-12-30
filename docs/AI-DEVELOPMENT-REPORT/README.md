# AI 開發與驗收報告目錄

本目錄存放各階段的開發分析、安全檢查、測試證據、回歸比對與結案驗收報告。

建議每階段建立獨立子目錄（例如 `S1-SECURITY/`），並依序建立：
1. `01-BASELINE-ANALYSIS.md`：現況與基線分析
2. `02-CHANGE-PLAN.md`：修改計畫、風險及回復策略
3. `03-SECURITY-REVIEW.md`：安全檢查結果
4. `04-TEST-EVIDENCE.md`：自動化測試及人工驗證證據
5. `05-FINAL-ACCEPTANCE.md`：驗收結論、未完成項目與後續工作

報告必須區分 `PASS`、`FAIL`、`NOT_RUN` 與 `MANUAL_PENDING`，不可將未執行項目描述為通過。
