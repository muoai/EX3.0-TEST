# 安全基線稽核（S0 現況與 S1 目標）

## 1. S0 靜態掃描實測結果

針對 `EX3.0-盤點磅秤工具V0.1.0.html`（SHA-256：`a98cfe4c4fbb337ab7568be869fad04556d5ed9a1d98a12e0abd4e61682cc012`）實測：

| 檢查項目 | S0 現況 | 說明 |
| :--- | :--- | :--- |
| 外部 URL (`http://` / `https://`) | `0` 處 | 符合純離線零外部依賴 |
| `eval` / `new Function` / `document.write` | `0` 處 | 無動態程式碼執行風險 |
| 原生 `alert` / `confirm` / `prompt` | `0` 處 | 已採站內確認視窗與 Toast |
| 離線 CSP `<meta>` 標籤 | **缺失** | S1 必補 |
| `innerHTML` 寫入 | `14` 處 | 位於公式列、對照表與紀錄表，S1 須逐一稽核跳脫 |
| 內嵌事件屬性 (`on*=`) | `1` 處 | `reader.onload = () =>`（JS 屬性指派，無 HTML 內嵌） |
| `JSON.parse` 呼叫 | `2` 處 | S1 須補大小上限、白名單與原型鏈污染防護 |
| CSV 匯出 (`text/csv`) | `1` 處 | S1 須補公式注入跳脫 (`=`, `+`, `-`, `@`, `\t`, `\r`) |
| `navigator.serial` 連線 | `1` 處 | S1 須補行長／緩衝上限、異常封包拒收與不穩定鎖定 |
| `localStorage` 寫入錯誤回報 | 待強化 | S1 須回傳明確 `{ ok, error }` 並於畫面警示 |

## 2. S1 安全強化優先清單

已重現的缺陷見 [KNOWN_ISSUES.md](KNOWN_ISSUES.md)。

1. 加入嚴格離線 CSP：
   `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; base-uri 'none'; form-action 'none';`
2. 建立集中式 Validator：欄位白名單、列舉檢查、數值上下界、字串長度上限、控制字元清除，以及遞迴阻擋 `__proto__`、`constructor`、`prototype`。
3. 匯入保護：檔案大小與筆數上限、先預覽後確認、失敗或取消採 fail-closed 回滾不污染現行狀態。
4. 匯出安全：CSV 文字欄位防公式注入並遵循 RFC-4180 引號跳脫，數值欄位嚴格以 `Number.isFinite()` 檢查。
5. 磅秤串流安全：限制單行長度與滾動緩衝大小、拒絕負值或超載封包、讀值不穩定時禁用記秤按鈕。
6. 明確標示鎖定開關為「防誤觸保護」，而非權限驗證安全機制。
