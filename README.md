# FlexiFit – Premium Gym & Fitness Management Website Frontend

FlexiFit is a modern, responsive, high-performance web frontend application designed for an elite gym and fitness management platform. Built strictly with **React.js, Vite, and JavaScript (ES6+)** with **CSS3** and a **Permanent White Theme**.

---

## 🎨 Permanent White Theme Specifications

The entire user interface strictly follows a clean, modern, light-theme design system:

| Variable | Color Hex | Usage |
| :--- | :--- | :--- |
| **Main Page Background** | `#FFFFFF` | Root HTML, body, and all page wrappers |
| **All Screen Backgrounds** | `#FFFFFF` | Hero sections, modals, drawers, auth cards |
| **Card Background** | `#FFFFFF` | Cards, stat tiles, panels |
| **Secondary Surface** | `#F8FAFC` | Subtle badges, toolbars, table headers, hover tints |
| **Primary Blue** | `#2563EB` | Call-to-action buttons, active pills, links |
| **Secondary Green** | `#16A34A` | Success badges, checkmarks, secondary accents |
| **Main Text** | `#0F172A` | Primary typography, headers, table data |
| **Secondary Text** | `#64748B` | Subtitles, descriptions, timestamps |
| **Borders** | `#E2E8F0` | Dividers, card strokes, inputs |

> **Theme Rule:** No dark backgrounds or dark mode toggle. Operating system dark mode is prevented via fixed CSS tokens.

---

## 🚀 Technology Stack

- **Framework:** React.js 18 (Functional Components & Hooks)
- **Bundler / Dev Server:** Vite 6
- **Language:** JavaScript only (`.jsx` / `.js`) — **Zero TypeScript**
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **Styling:** Modular CSS3 with responsive mobile-first media queries

---

## 📂 Project Architecture

```
FlexiFit/
├── .env.example              # Sample environment configuration
├── .env                      # Local environment variable
├── index.html                # Vite entry point with permanent light-theme styles
├── package.json              # Project dependencies & scripts
├── vite.config.js            # Vite configuration
├── README.md                 # Project documentation
└── src/
    ├── admin/                # Part B: Admin Dashboard screens
    │   ├── AdminLogin.jsx
    │   ├── AdminOverview.jsx
    │   ├── MemberManagement.jsx
    │   ├── TrainerManagement.jsx
    │   ├── BranchManagement.jsx
    │   ├── MembershipManagement.jsx
    │   ├── ClassManagement.jsx
    │   ├── BookingManagement.jsx
    │   ├── AttendanceOverview.jsx
    │   ├── PaymentOverview.jsx
    │   ├── ReportsAnalytics.jsx
    │   └── AdminSettings.jsx
    ├── assets/               # Static assets & brand media
    ├── components/
    │   ├── common/           # Reusable UI primitives (Button, Card, Input, Modal, Badge, etc.)
    │   └── layout/           # Responsive Navbar & Footer
    ├── context/              # AuthContext & ToastContext
    ├── hooks/                # Custom React hooks (useAuth, useToast)
    ├── layouts/              # PublicLayout, AdminLayout
    ├── pages/                # Part A: 13 Public Website pages
    │   ├── Home.jsx
    │   ├── AboutUs.jsx
    │   ├── Branches.jsx
    │   ├── Memberships.jsx
    │   ├── Trainers.jsx
    │   ├── Timetable.jsx
    │   ├── Blog.jsx
    │   ├── ContactUs.jsx
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   ├── ForgotPassword.jsx
    │   ├── VerifyOTP.jsx
    │   └── ResetPassword.jsx
    ├── routes/               # AppRoutes with separate public & admin route trees
    ├── services/             # Axios API integration layer
    │   ├── api.js            # Axios client with bearer token interceptor
    │   ├── authService.js    # Auth endpoints & fallback demo store
    │   ├── memberService.js  # Member CRUD
    │   ├── branchService.js  # Branch CRUD
    │   ├── bookingService.js # Booking CRUD
    │   ├── membershipService.js # Membership tiers CRUD
    │   ├── trainerService.js # Trainer CRUD
    │   └── classService.js   # Classes & schedule CRUD
    ├── styles/               # CSS stylesheets
    │   ├── theme.css         # CSS design variables & light-mode enforcement
    │   ├── index.css         # Typography, reset, navbar, footer, buttons
    │   ├── admin.css         # Admin sidebar, tables, charts, KPI widgets
    │   └── responsive.css    # Responsive breakpoints & page-specific styling
    └── utils/                # Dummy datasets, formatters, and validators
        ├── dummyData.js
        ├── formatters.js
        └── validators.js
```

---

## 🧭 Page & Route Directory

### Part A: Public Website (13 Pages)
1. **Home (`/`)** – Brand hero, value pillars, interactive BMI & metabolic calculator, featured tiers, class highlights, testimonials.
2. **About Us (`/about`)** – Heritage, four pillars, hospital-grade sanitation standards, facilities showcase.
3. **Gym Branches (`/branches`)** – 4 flagship metro locations with amenities, hours, and an interactive **"Book Free Club Tour"** modal.
4. **Membership Plans (`/memberships`)** – Monthly vs Annual billing toggle (20% discount badge), tier comparison table, interactive **"Enrollment Checkout"** modal, and FAQs.
5. **Trainers (`/trainers`)** – CSCS accredited coaches, filterable by specialty, with an interactive **"Book 1-on-1 Consultation"** modal.
6. **Class Timetable (`/classes`)** – Weekly schedule filterable by day of the week, format category, and branch with real-time **"Book Spot"** reservation modal.
7. **Blog (`/blog`)** – Science-backed fitness journal with category filter, search, and integrated article reader modal.
8. **Contact Us (`/contact`)** – Concierge contact details, branch hours, and working message form with validation.
9. **Login (`/login`)** – Member authentication with validation, demo auto-fill buttons, and admin toggle.
10. **Registration (`/register`)** – New athlete onboarding with tier & branch assignment.
11. **Forgot Password (`/forgot-password`)** – Dispatches 6-digit verification code.
12. **OTP Verification (`/verify-otp`)** – 6-digit numeric input with demo code hint (`123456`) and resend countdown.
13. **Password Reset (`/reset-password`)** – Secure new password entry and redirection to login.

### Part B: Admin Dashboard (12 Views)
Accessible via the **Admin** pill button in the top navigation or `/admin`:
- **Admin Login (`/admin/login`)** – Dedicated facility management entrance (demo: `admin@flexifit.com` / `adminpass123`).
- **Dashboard Overview (`/admin/dashboard`)** – KPI metric cards, MRR revenue bar chart, branch revenue distribution, and live turnstile check-ins feed.
- **Member Management (`/admin/members`)** – Searchable and filterable athlete directory with CRUD modals (Add, Edit, Delete).
- **Trainer Management (`/admin/trainers`)** – Coach directory with specialties, client counts, and staff profile modals.
- **Branch Management (`/admin/branches`)** – Facility network configuration, capacity limits, and operating hours.
- **Membership Management (`/admin/memberships`)** – Tier pricing, feature highlights, and promotion badges.
- **Class & Timetable Management (`/admin/classes`)** – Session scheduler with trainer and room assignments.
- **Booking Management (`/admin/bookings`)** – Reservation list with status toggles (Confirmed, Completed, Cancelled).
- **Attendance Overview (`/admin/attendance`)** – Live turnstile logs (QR code, RFID, facial recognition) with manual check-in modal.
- **Payment & Invoice Overview (`/admin/payments`)** – Invoice billing history with interactive receipt viewer and printable modal.
- **Reports & BI Analytics (`/admin/reports`)** – Date range selector, foot traffic day distribution, format popularity, and CSV/PDF export triggers.
- **Settings (`/admin/settings`)** – Global gym configuration, booking windows, email/SMS notification toggles, and backend API connectivity test.

---

## 🛠️ Installation & Execution

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
The application reads from `.env` (or defaults to `http://localhost:3000/api/v1`):
```bash
cp .env.example .env
```
Inside `.env`:
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

### 4. Run Development Server
```bash
npm run dev
```
Open your browser to: **`http://localhost:5173`**

### 5. Production Build & Preview
```bash
npm run build
npm run preview
```

---

## 🔌 API Integration Readiness

All data fetching is abstracted into the `src/services/` folder using Axios:
- `src/services/api.js`: Base Axios client with authorization interceptors.
- `src/services/authService.js`
- `src/services/memberService.js`
- `src/services/branchService.js`
- `src/services/bookingService.js`
- `src/services/membershipService.js`
- `src/services/trainerService.js`
- `src/services/classService.js`

> **Backend Hand-off Ready:** Until Member 3's backend REST APIs are connected at `VITE_API_BASE_URL`, each service includes automatic realistic demo data fallback so every button, modal, form, and filter works immediately. No MongoDB or backend code is included.
