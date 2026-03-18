# BNI 目標計算器 (BNI Goal Calculator)

這是一個為 BNI 會員設計的簡易目標計算工具，幫助會員根據業務目標計算所需的引薦單數量及 1-2-1 頻率。

## 功能特點

- **即時計算**：輸入業務目標、平均客單價與成交率，自動算出引薦單需求。
- **行動量化**：根據 BNI 大數據自動計算本會期所需的 1-2-1 總次數及每週建議次數。
- **專業介面**：採用 BNI 品牌配色，簡潔易用，支援行動裝置。
- **激勵視覺**：內建鼓舞人心的商務合作意象照片。

## 如何運行

### 本地開發

1. 安裝依賴：
   ```bash
   npm install
   ```

2. 啟動開發伺服器：
   ```bash
   npm run dev
   ```

3. 打包生產版本：
   ```bash
   npm run build
   ```

## 部署

### Vercel

本專案已針對 Vercel 進行優化，您可以直接將此儲存庫導入 Vercel 進行部署。

### GitHub Pages

1. 在 `vite.config.ts` 中設置 `base` 路徑（如果部署在子目錄）。
2. 使用 GitHub Actions 進行自動化部署。

## 技術棧

- React 19
- Vite 6
- Tailwind CSS 4
- Lucide React (圖標)
- Motion (動畫)

---

## BNI Goal Calculator

A simple goal calculation tool designed for BNI members to help calculate the number of referrals and 1-2-1 frequency needed based on business goals.

### Features

- **Real-time Calculation**: Input revenue goal, average order value, and closing rate to automatically calculate referral needs.
- **Action Quantification**: Automatically calculate total 1-2-1s needed for the term and recommended weekly frequency based on BNI big data.
- **Professional Interface**: BNI brand colors, clean and easy to use, mobile responsive.
- **Inspirational Visuals**: Built-in inspirational business collaboration imagery.

### How to Run

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Build for production: `npm run build`

### Deployment

Optimized for Vercel and GitHub. Simply import the repository to Vercel for instant deployment.
