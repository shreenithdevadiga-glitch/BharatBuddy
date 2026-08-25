# 🇮🇳 BharatBuddy — Community Help Platform

> Connecting India, one help at a time.

Designed & Built by **Shreenith** · Made in India 🇮🇳

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Open `.env.local` and add your Anthropic API key:

```bash
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
```

> ⚠️ Do NOT add `NEXT_PUBLIC_` prefix — keeping it server-side protects your key.

Get your key from: https://console.anthropic.com/

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
bharatbuddy/
├── src/
│   └── app/
│       ├── api/
│       │   └── chat/
│       │       └── route.js    ← Secure AI proxy (key stays server-side)
│       ├── page.jsx            ← Main application UI
│       ├── layout.jsx          ← Root HTML layout
│       └── globals.css         ← Global CSS reset
├── public/                     ← Static assets
├── .env.local                  ← API key (never commit this)
├── .gitignore
├── jsconfig.json
├── next.config.js
├── package.json
└── README.md
```

---

## ✅ Critical Bugs Fixed

| # | Bug | Fix |
|---|-----|-----|
| 1 | API key exposed in browser bundle | Moved to server-side `/api/chat` route — key never reaches browser |
| 2 | Submitted requests disappeared silently | Requests now stored in React state and appear in list immediately |
| 3 | Missing Authorization header — AI chat always failed | `/api/chat` route attaches `x-api-key` header server-side |

---

## ✨ Features

- 🩸 **Blood Donor Network** — Emergency blood requests with blood group filtering
- 🔍 **Lost & Found** — Report and recover lost items
- 🎓 **Student Hub** — Share notes, find scholarships
- 🏆 **Community Heroes** — Leaderboard and achievement badges
- 🚨 **Emergency SOS** — 5-second countdown with real emergency numbers
- 🤖 **AI Assistant** — Powered by Claude (Anthropic) via secure server proxy
- 🌐 **8 Indian Languages** — EN, Hindi, Kannada, Tamil, Telugu, Malayalam, Marathi, Bengali
- 🌙 **Dark / Light Mode** — Toggle in navbar
- 📊 **Admin Dashboard** — Overview, Security, Reports tabs
- 📱 **Mobile Responsive** — Works on all screen sizes

---

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI**: React + inline styles
- **AI**: Anthropic Claude API via secure server-side proxy
- **Language**: JavaScript (JSX)

---

## 📦 Build for Production

```bash
npm run build
npm run start
```

---

## 🔐 Security Notes

- `ANTHROPIC_API_KEY` is server-side only — never visible in browser DevTools
- All AI requests go through `/api/chat` route which validates input before forwarding
- Never commit `.env.local` to Git — it is already in `.gitignore`

---

© 2026 BharatBuddy. All rights reserved. · DPDP Act Compliant
