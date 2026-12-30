# 資料格式契約（Data Format）

## 1. 儲存鍵名

- `localStorage` Key：`weight_qty_converter_state_v1`

## 2. 單位換算常數（`UNIT_META`）

| 鍵名 | 標籤 | 名稱 | `toGrams` | `dec` | `unitDec` |
| :--- | :--- | :--- | ---: | ---: | ---: |
| `kg` | `kg` | 公斤 | `1000` | `3` | `6` |
| `g` | `g` | 公克 | `1` | `2` | `4` |
| `catty` | `台斤` | 台斤 | `600` | `3` | `6` |
| `lb` | `lb` | 磅 | `453.59237` | `3` | `6` |

## 3. 預設狀態結構（`DEFAULT_STATE`）

| 欄位 | 型別 | 預設值 | 說明 |
| :--- | :--- | :--- | :--- |
| `mode` | string | `"actual"` | `"actual"` 或 `"nominal"` 基準模式 |
| `nominalQty` | number | `500` | 標示總數量 |
| `actualQty` | number | `484` | 實測總數量 |
| `baseWeight` | number | `2.77` | 基準總重量 |
| `tareWeight` | number | `0` | 預設皮重／空盒重 |
| `unit` | string | `"kg"` | 主重量單位 |
| `calcWeight` | number | `2.77` | 反推計算輸入重量 |
| `calcQty` | number | `500` | 正推計算輸入數量 |
| `roundMode` | string | `"round"` | 取整模式 |
| `refTab` | string | `"byQty"` | 快速對照表頁籤 |
| `toolbarCollapsed` | boolean | `false` | 護眼工具列是否收合 |
| `fontScale` | number | `1` | 字級縮放倍率 |
| `darkEye` | boolean | `false` | 深色護眼模式開關 |
| `uwMode` | string | `"qty"` | 單重模組計算目標（`"qty"` / `"total"` / `"single"`） |
| `uwSingleVal` | number | `5.723` | 單件重量數值 |
| `uwSingleUnit` | string | `"g"` | 單件重量單位（`"g"` / `"kg"`） |
| `uwTotalVal` | number | `2.77` | 總重量數值 |
| `uwTotalUnit` | string | `"kg"` | 總重量單位（`"g"` / `"kg"`） |
| `uwQtyVal` | number | `484` | 合計數量 |
| `scaleGrossVal` | number | `2.77` | 磅秤毛重 |
| `scaleTareVal` | number | `0` | 磅秤皮重 |
| `scaleUnit` | string | `"kg"` | 磅秤顯示單位（`"g"` / `"kg"`） |
| `scaleUwG` | number | `5.723` | 磅秤單重（克） |
| `records` | array | `[]` | 盤點紀錄陣列 |

## 4. 預設鎖定行為

- `isUnlocked` 初始值固定為 `false`（預設鎖定防誤觸），**不得**持久化自動解鎖。
