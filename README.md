# Unity 作品集

純 HTML／CSS／JavaScript 的個人作品集網站，不需要安裝任何東西，直接打開 `index.html` 就能看。

## 檔案說明

| 檔案 | 內容 |
| --- | --- |
| `index.html` | 網頁的架構：首頁、關於我、每週作品、WING IT |
| `css/style.css` | 顏色、字體、排版（最上面的 `:root` 可以改顏色） |
| `js/works.js` | 10 件每週作品的資料，改作品內容只要改這裡 |
| `js/main.js` | 把作品資料變成卡片、隨機排列的簡筆畫、大笨鳥的腳印 |
| `images/` | 遊戲畫面和塗鴉 |

## 修改資料

- 自我介紹和 WING IT：直接改 `index.html` 裡的文字。
- 每週作品：改 `js/works.js`。換截圖就把圖片放進 `images/`，再改那件作品的 `image`。
- 改了 CSS 或 JS 之後，把 `index.html` 裡 `?v=` 的數字加 1，不然瀏覽器可能還在用暫存的舊檔案。

## 部署到 GitHub Pages

1. 在 GitHub 建立一個 Public 儲存庫。
2. 上傳這個資料夾裡的所有檔案，`index.html` 要在最外層。
3. 到 Settings → Pages，Source 選 Deploy from a branch，Branch 選 `main` 和 `/ (root)`，按 Save。
4. 等幾分鐘，同一頁會出現網址。
