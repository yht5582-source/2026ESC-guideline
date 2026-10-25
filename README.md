# 2026 ESC 文件導航（保守公開版）

一個為醫療專業人員設計的繁體中文靜態網站，用來整理 2026 年四份 ESC 新文件的查閱問題，並直接前往 ESC 官方來源。

## 重要範圍

- 本站不是臨床決策支援系統，不提供診斷、風險分數、Class／Level、治療門檻、劑量、處方或個別化建議。
- Safety Gate 只顯示一般性急症流程提醒；未知值不視為陰性，且提醒不代表診斷。
- 不輸入、不儲存、不傳送姓名、病歷號或自由文字病史；沒有後端、Cookie、localStorage 或分析服務。
- 本站為獨立製作，非 European Society of Cardiology（ESC）官方產品，亦未受 ESC 背書。
- ESC 指引及相關材料受著作權保護。本站不重製、翻譯或將推薦內容轉化為軟體演算法；完整內容與正式用語一律回到官方文件確認。

## 四份官方文件

- [2026 ESC Guidelines for the management of heart failure](https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/heart-failure/)
- [2026 ESC Guidelines on Cardiac Rehabilitation](https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/cardiac-rehabilitation/)
- [2026 ESC Guidelines for the management of cardiovascular disease and chronic kidney disease](https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/cvd-chronic-kidney-disease/)
- [Fifth Universal Definition of Myocardial Infarction (2026)](https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/universal-definition-myocardial-infarction/)

官方文件公開日期：2026-08-28。連結一律使用 ESC 公開網站 `www.escardio.org` 的指引頁面（v1.1 前誤用內部 CMS 主機與 ESC365 簡報頁）。網站內文字為原創的主題層級導覽，不取代原始文件。

## 功能

- 雙入口首頁：整理臨床查閱問題／直接查四份文件；每份文件卡可直接開啟該文件的導覽卡。
- 網址記錄目前頁面（`#/organizer`、`#/explorer/<文件>`），重新整理、返回鍵與書籤都會回到同一頁。
- Safety Gate 先於閱讀清單呈現，明確區分 urgent、unknown 與資訊導覽狀態；產生清單後會隨輸入即時更新，不會停留在過期結果。
- 依文件、繁體中文或英文關鍵字（含文件名稱，空白分隔多詞）篩選 24 張原創導覽卡。
- 可列印查閱清單（附產生時間與使用邊界）；列印內容不含任何病人識別資訊。
- 響應式、鍵盤可操作並支援 reduced motion。

## 本機執行

需要 Node.js 24 或更新版本。

```bash
npm ci
npm run typecheck
npm test
npm run build
npm run preview
```

網站的 GitHub Pages base 固定為 `/2026ESC-guideline/`。

## 測試

目前測試套件包含 396 項測試：資料契約、搜尋、閱讀清單、Safety Gate、完整 243 種三態輸入組合矩陣、hash 路由，以及主要 UI 互動。部署 workflow 會依序執行 `npm ci`、typecheck、完整 tests 與 production build，成功後才上傳 `dist` Pages artifact。

## GitHub Pages 首次啟用

Repository 使用 `.github/workflows/deploy-pages.yml` 部署。首次推送空 repository 後，Pages 的 build type 必須設為 `workflow`；可於 **Settings → Pages → Source → GitHub Actions** 確認。workflow 的 build job 只有 `contents: read`，deploy job 才有 `pages: write` 與 `id-token: write`。

## 授權

本站原始碼採 [MIT License](LICENSE)。ESC 名稱、指引、網站內容與相關材料的權利屬其各自權利人，並不因本 repository 的程式碼授權而改變。
