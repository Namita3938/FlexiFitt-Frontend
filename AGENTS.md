# FlexiFit – Website Frontend Development Guidelines

This is a modern React.js + Vite web frontend application for **FlexiFit Gym and Fitness Management**.

## Tech Stack
- React.js
- Vite
- JavaScript only (NO TypeScript)
- React Router DOM
- Axios
- CSS3 (Responsive Design)

## Mandatory Permanent White Theme
The entire website must ALWAYS use a white background. No dark mode.
Fixed Design Palette:
- Main page background: `#FFFFFF`
- All screen backgrounds: `#FFFFFF`
- Card background: `#FFFFFF`
- Secondary surface: `#F8FAFC`
- Primary blue: `#2563EB`
- Secondary green: `#16A34A`
- Main text: `#0F172A`
- Secondary text: `#64748B`
- Borders: `#E2E8F0`

## Rules
- Frontend only: demo data fallback until backend APIs are connected.
- Axios service layer in `src/services/` with environment variable `VITE_API_BASE_URL`.
- Clean folder structure: `components`, `pages`, `admin`, `layouts`, `routes`, `services`, `hooks`, `context`, `assets`, `styles`, `utils`.
- JavaScript (`.jsx` / `.js`) only, NO TypeScript.
