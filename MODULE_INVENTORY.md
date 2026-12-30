# 模組與函式清冊（S0 基線）

`EX3.0-盤點磅秤工具V0.1.0.html`（Script 起始於第 1333 行）共包含 **24 個內部具名函式**：

| 領域分類 | 函式名稱 | 起始行號 | 責任說明 |
| :--- | :--- | ---: | :--- |
| 狀態與儲存 | `loadState()` | 1482 | 從 `localStorage` 載入並合併預設狀態 |
| 狀態與儲存 | `saveState()` | 1497 | 寫入狀態至 `weight_qty_converter_state_v1` |
| 介面回饋 | `showToast(msg)` | 1505 | 顯示暫時性狀態提示訊息 |
| 數值與公式 | `fmt(num, digits = 3)` | 1514 | 數值格式化顯示 |
| 數值與公式 | `parseNum(input, fallback = 0)` | 1521 | 數值解析與備援值退回 |
| 數值與公式 | `getMetrics()` | 1526 | 計算基準單重、換算倍率與差異 KPI |
| 數值與公式 | `applyRounding(rawQty, mode)` | 1563 | 數量取整規則套用 |
| 安全與輸出 | `escapeHtml(str)` | 1570 | HTML 特殊字元跳脫 |
| 介面工具 | `copyText(text)` | 1579 | 複製文字至剪貼簿 |
| 介面工具 | `fallbackCopy(text)` | 1589 | 舊版瀏覽器剪貼簿複製退回 |
| 匯出工具 | `downloadFile(filename, content, mimeType)` | 1605 | 觸發本機檔案下載 |
| 介面渲染 | `syncToolbarUI()` | 1617 | 同步護眼工具列、主題與鎖定按鈕狀態 |
| 介面渲染 | `syncInputsFromState()` | 1637 | 將狀態值回填至各輸入欄位 |
| 介面渲染 | `renderAll()` | 1654 | 主畫面完整重繪入口 |
| 單重模組 | `getUnitWeightModuleResult()` | 1763 | 單件重量／總重／數量三向反推計算 |
| 單重模組 | `renderUnitWeightModule()` | 1797 | 更新單重計算模組與公式列 |
| 磅秤模組 | `getScaleMetrics()` | 1874 | 計算電子磅秤毛重／皮重／淨重／數量 |
| 磅秤模組 | `renderScaleModule()` | 1891 | 更新電子磅秤 LCD 顯示區域 |
| 磅秤連線 | `parseScaleLine(line)` | 1915 | 解析串列埠回傳重量文字行 |
| 磅秤連線 | `disconnectScaleSerial()` | 1928 | 安全關閉 Web Serial 連線 |
| 磅秤連線 | `connectScaleSerial()` | 1949 | 開啟 Web Serial 並持續讀取串流 |
| 對照與紀錄 | `renderRefTable(m)` | 2005 | 渲染快速對照表（`byQty` 等視圖） |
| 對照與紀錄 | `renderRecords(m)` | 2092 | 渲染盤點紀錄表格與小計 |
| 表單綁定 | `bindNumberInput(inputEl, key)` | 2198 | 數值輸入欄位與狀態雙向綁定 |
