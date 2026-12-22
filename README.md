# Slotix-UZ
Open Benchmark for Reliable AI Agents. Statik frontend, bog‘liqliksiz (HTML + ES modules).

**Ishga tushirish:** `npm run dev` → http://localhost:5173 (Python 3 kerak). Test: `npm test` (Node 20+).
**Deploy:** papkani Netlify, Vercel, Cloudflare Pages yoki GitHub Pages’ga yuklang; build shart emas (hash routing).
**Senariy qo‘shish:** `src/core.js` ichidagi `D` massiviga qator qo‘shing.
**Baholash:** og‘irliklar c=4, h=3, n=2, spam/phishing=1; o‘tish ≥80 va kritik xatosiz (`DEFAULT`). Pass³: bir partiyadagi dastlabki 3 sinovning barchasi o‘tishi kerak.
**AI ulash:** `AIProvider` shartnomasi; API kalitlar faqat backendda.
**Cheklovlar:** natijalar simulyatsiya. Rule agent kalit so‘zlarga tayanadi va shu senariylarda 100 oladi, bu umumiy qobiliyat o‘lchovi emas. Spam, phishing va oddiy xabar barcha senariylarda bir xil. React/TypeScript, Recharts, Playwright, lint, JSON import va batafsil docs hali yo‘q.

**EN:** Dependency-free static AI-agent reliability simulator. `npm run dev`, `npm test`. Results are simulated.
**RU:** Статический симулятор надёжности ИИ-агентов без зависимостей. `npm run dev`, `npm test`. Результаты симулированы.
