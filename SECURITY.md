# 安全性政策（Security Policy）

## 專案定位

`EX3.0-盤點磅秤工具` 為純離線單檔 HTML 前端應用，無後端伺服器，所有資料僅儲存於使用者本機瀏覽器的 `localStorage`。

## 目前已知基線狀態（S0-FOUNDATION）

完整的靜態安全盤點與 S1 強化項目請見 [`docs/SECURITY_BASELINE.md`](./docs/SECURITY_BASELINE.md)。主要待強化項目包含：

1. 補上嚴格離線 `<meta http-equiv="Content-Security-Policy">`。
2. 強化 JSON 匯入檔案大小上限、白名單欄位驗證與原型鏈污染防護。
3. 強化 CSV 匯出公式注入（Formula Injection）跳脫防護。
4. 強化 `localStorage` 寫入失敗時的明確錯誤回報。
5. 強化 Web Serial 磅秤串流緩衝上限與異常封包拒收邏輯。
6. 稽核並最小化 14 處 `innerHTML` 寫入位置。

## 問題回報

若發現安全弱點或潛在資料毀損風險，請於 GitHub Issues（非公開風險請勿張貼真實業務敏感資料）標記 `[Security]` 並附上重現步驟與預期行為。
