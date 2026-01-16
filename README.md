# Noodle Restaurant QR Menu

A production-ready, mobile-optimized digital menu web app powered by Next.js and Google Sheets.

## Features
- 📱 **Mobile First**: Optimized for QR scanning.
- 🎨 **Modern Design**: Clean interface with Light/Dark mode.
- ⚡ **Dynamic Data**: Fetches menu items directly from Google Sheets.
- 🚀 **Fast**: Built with Next.js App Router and caching strategies.

## Getting Started

### Prerequisites
- Node.js 18+ installed.
- A Google Cloud Project with Sheets API enabled.

### 1. Installation
```bash
npm install
```

### 2. Configure Environment
1. Copy the example environment file variables (see `GOOGLE_SHEETS_SETUP.md`).
2. Create `.env.local`:
   ```env
   GOOGLE_SHEETS_ID=...
   GOOGLE_SERVICE_ACCOUNT_EMAIL=...
   GOOGLE_PRIVATE_KEY=...
   ```

### 3. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

## Deployment
This app is ready to be deployed on [Vercel](https://vercel.com).
1. Push code to GitHub.
2. Import project in Vercel.
3. Add the Environment Variables in Vercel settings.

## Documentation
- [Google Sheets Setup](./GOOGLE_SHEETS_SETUP.md)
