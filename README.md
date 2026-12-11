# 中央大學廁所地圖

依最終系統規格與 W14 後端簡報整合 Firebase 的靜態網站，部署於 GitHub Pages。前端採 HTML、CSS、JavaScript；Firebase Web SDK 使用模組化 CDN 載入，資料層集中在 `data-service.js`。

## Firebase 專案

- Firebase project: `project-3921162454877872824`
- Firestore Standard：`(default)`，`asia-east1`
- 前端 SDK 設定：`firebase-config.js`（Web API key 是用來識別專案的公開設定，資料安全由 Authentication 和 Firestore Rules 控制）
- Firestore schema 與規則：`firestore.rules`
- Firebase CLI 部署設定：`firebase.json`、`firestore.indexes.json`

Firebase Authentication 的 Google 登入、GitHub Pages Authorized domain 與 Firestore 規則已在專案設定。管理員首次授權仍需在 Firebase Console 的 `admins` 集合新增文件：文件 ID 使用該帳號的 Firebase UID，欄位 `role` 設為字串 `admin`。使用者先在網站登入一次後，可在 Firebase Authentication 的 Users 清單查看 UID。`admins` 文件不允許由網站客戶端建立或修改。

Firestore 規則是依目前網站欄位和操作設計的原型，已透過 Firebase Rules 編輯器發布。規則允許所有訪客讀取啟用中的廁所資料與匿名新增待審回報；回報內容只有管理員可以讀取。管理員可維護廁所、審核回報及新增稽核紀錄；不可由客戶端刪除資料或授予管理員角色。正式廣泛使用前請再次檢視規則並以實際權限情境驗證。

## 資料與展示模式

- `toilets/{id}`：地點、座標、設施、開放時間、啟用狀態與更新資料。
- `reports/{id}`：訪客問題回報、狀態和管理員審核資訊。
- `admins/{uid}`：僅 Firebase Console 維護的管理員角色。
- `auditLogs/{id}`：管理操作的稽核紀錄。
- 管理員第一次登入時，若 `toilets` 集合為空，網站會建立 10 筆明確標示為「模擬、非校方正式清冊」的展示資料。正式使用前應以管理端 CSV 匯入校方核實的清冊。
- 在 `file://` 本機開啟或 Firebase 初始化失敗時，資料層回到 localStorage 展示模式；部署網站會連線 Firestore。地圖底圖使用 OpenStreetMap。

## 本機啟動

執行 `啟動廁所地圖.bat`，或在此目錄執行 `python -m http.server 8000`，再瀏覽 `http://localhost:8000`。Firebase Auth 僅允許已在 Firebase Authentication Authorized domains 登記的網域；本機 Google 登入需另外加入 `localhost`。

## 後續驗收

依 W14 流程，先由使用者操作並填寫學生操作測試清單；再依失敗項目修正、執行技術檢查並完成系統測試與驗收報告。校方正式清冊、首次管理員 UID、Console Authentication/Rules 設定尚須完成後才能進行端到端驗收。
