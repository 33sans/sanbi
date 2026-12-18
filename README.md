# 三筆 SANBI｜台灣繪師委託（原型）

三個步驟，完成委託：選繪師 → 全款交平台保管 → 確認交稿撥款。

> 目前為原型示範版：示範繪師資料，登入／會員申請表單尚未串接後端，不儲存任何輸入，也無法收款。

## 上傳到 GitHub Pages

1. 到 github.com 建一個新 repo，名稱建議 `sanbi`，選 **Public**（免費版 GitHub Pages 需要公開 repo）。
2. 把這個資料夾裡的 `index.html`、`.nojekyll`、`README.md` 三個檔案拖進 repo 上傳（Add file → Upload files），按 Commit。
3. 進 repo 的 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
4. 等 1–2 分鐘，頁面會顯示網址，格式是 `https://你的帳號.github.io/sanbi/`，打開確認網站正常。

## 綁自己的網域（買好網域後）

1. 在 repo 的 **Settings → Pages → Custom domain** 填入你的網域（例如 `sanbi.tw`），按 Save。GitHub 會自動在 repo 產生 `CNAME` 檔案，不要刪它。
2. 到你買網域的註冊商（PChome 買網址、中華電信、Porkbun 等）改 DNS：
   - 根網域（sanbi.tw）：加 4 筆 A 記錄，指向 GitHub Pages 的 IP：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
   - www 子網域：加 1 筆 CNAME 記錄，指向 `你的帳號.github.io`
3. 回 GitHub Pages 設定頁，等 DNS 檢查通過（幾分鐘到幾小時），勾選 **Enforce HTTPS**。

## 之後接後端

前端放 GitHub Pages，後端另外接，不影響：

- 會員登入／資料庫：Supabase 或 Firebase，前端直接呼叫 API
- 金流：綠界／藍新等第三方支付，付款通知（webhook）用 Supabase Edge Functions 或 Render 等小後端接收
- **不要把任何金鑰、密碼、API secret 放進這個 repo**，公開 repo 所有人都看得到

## 聯絡

33bluemoday33@gmail.com
