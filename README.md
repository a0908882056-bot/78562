# 中央大學廁所地圖

本資料夾包含依《中央大學廁所地圖－需求檢核與最終系統規格書 v1.0》製作的前端展示版本。

## 本機啟動

在 Windows 可直接執行 `啟動廁所地圖.bat`；它會在本機啟動 HTTP 伺服器並開啟網站。要停止伺服器，關閉縮小的伺服器視窗即可。也可手動啟動：

```powershell
python -m http.server 8000
```

請使用 HTTP/HTTPS 網址，不要直接用 `file://` 開啟 `index.html`。OpenStreetMap 標準圖磚要求網頁請求帶有有效 Referer；直接開啟本機檔案無法提供此資訊。程式在 `file://` 模式會停止請求底圖並顯示啟動提示，避免 403 圖塊鋪滿畫面。HTTP/HTTPS 模式使用官方規範的 HTTPS 圖磚網址及可見授權標示。網站需連線載入 Leaflet、OpenStreetMap 圖磚及 Google Fonts；地圖服務無法連線時，仍可使用廁所清單、搜尋、篩選及詳情。

## 展示模式

- `index.html`、`styles.css`：頁面結構與響應式介面。
- `app.js`：地圖、搜尋、篩選、詳情、回報及管理端操作。
- `data-service.js`：模擬資料存取層，使用瀏覽器 `localStorage` 保存展示資料；後續可替換為 Firebase Authentication 與 Cloud Firestore adapter。
- 首次開啟會載入 10 筆校園示意資料及 1 筆待審回報。這些不是校方清冊的正式資料。
- 管理端登入按鈕使用模擬 Google 管理員，不會連接 Firebase 或 Google OAuth。
- 一般使用者回報、資料維護、審核、稽核紀錄與 CSV 匯入均在本機瀏覽器模擬。

## CSV 匯入欄位

提供 `id,name,building,floor,latitude,longitude,accessible,genderNeutral,babyChanging,ostomate,bidet` 欄位範本。匯入前會檢查欄位、必填值、座標範圍及重複 ID；可空白 ID 由模擬資料層產生。週一至週五預設 07:00–22:00，週末預設休息，正式串接前應依校方清冊欄位映射及實際開放時間調整。

## 測試

已執行 JavaScript 語法檢查、`git diff --check`，並以桌面及 360px 手機寬度操作搜尋、AND 篩選、地圖／清單切換、詳情、回報、管理登入、審核、稽核紀錄、管理表單驗證與 CSV 負向檢核。資料儲存及帳號皆為模擬，Firebase 驗證、Rules 與正式校方資料驗收尚未包含在本階段。
