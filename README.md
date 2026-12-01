# Mostafa Mohamed Elsayed — Portfolio (React + Vite)

React 18 + TypeScript + Tailwind CSS rebuild of [my_portfolio](https://github.com/MostafaMo426/my_portfolio), preserving the dark theme design system, interactive skills matrix, filterable project showcase, EmailJS contact form, and responsive layout.

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom dark theme tokens (`#0D1117`, `#161B22`, `#1C2128`, `#30363D`, `#54C5F8`, `#0175C2`, `#00B4AB`)
- **Animations**: Framer Motion (`whileInView` scroll triggers, `AnimatePresence` project filter transitions)
- **Icons**: `lucide-react`
- **Font**: Inter (Google Fonts)
- **Contact Form**: `@emailjs/browser`

## Local Development

```bash
cd my_portfolio_react
npm install
cp .env.example .env
npm run dev
```

Set `VITE_EMAILJS_PUBLIC_KEY` in `.env` before sending emails through the contact form.

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

`vercel.json` is pre-configured with SPA fallback rewrites (`/(.*) -> /index.html`).

1. Import the repository in Vercel and set **Root Directory** to `my_portfolio_react`.
2. Add the environment variable `VITE_EMAILJS_PUBLIC_KEY`.
3. Deploy (Vercel auto-detects Vite: build command `npm run build`, output directory `dist`).
