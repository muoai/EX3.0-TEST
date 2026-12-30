# 持續精進工作流程

## 指令
| 指令 | 用途 |
| :--- | :--- |
| `npm run check` | 提交前必跑：靜態檢查、基線核對、全部測試 |
| `npm test` | 只跑測試 |
| `npm run baseline` | 核對雜湊與靜態指標 |
| `npm run baseline:update` | 入口 HTML **經核准**變更後重算基線 |

## 測試分層
| 檔案 | 守護內容 | 失敗時代表 |
| :--- | :--- | :--- |
| `tests/baseline-contracts.test.js` | 受保護檔案與常數契約 | 動到了受保護邊界 |
| `tests/behavior.test.js` | 換算、解析、持久化的現行行為 | 功能回歸 |
| `tests/known-issues.test.js` | 尚未修復的缺陷（`todo`，不阻擋） | — |
| `tests/repo-consistency.test.js` | 版本、連結、清冊、問題編號一致 | 文件過期 |

`tests/helpers/load-app.js` 以最小 DOM 模擬直接執行入口 HTML 的腳本，不修改原檔。它不能驗證版面、列印、剪貼簿與 Web Serial。

## 一次變更的步驟
1. 開分支（命名見 `CONTRIBUTING.md`）。
2. 先寫測試：新缺陷登錄到 `KNOWN_ISSUES.md` 並加 `todo` 測試。
3. 修改程式。
4. 若入口 HTML 有變：`npm run baseline:update`。
5. 更新 `CHANGELOG.md`，執行 `npm run check`。
6. 實機項目依 `TEST_PLAN.md` 保持 `MANUAL_PENDING` 直到實測。
