# Aeroglide

A full-stack car rental and fleet management web application built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, and **Supabase**.

Aeroglide provides a public vehicle catalog and booking experience alongside a customer portal and role-based operational dashboards for Admins, Managers, Clerks, and Technicians.

---

## Features

### Public Storefront
- **Landing Page** (`/`) — Hero section, featured available vehicles, service highlights, and branch locations preview.
- **Fleet Catalog** (`/cars` & `/cars/[id]`) — Filterable vehicle listings by category, branch, and availability, with detailed car specifications and a reservation form.
- **Locations & About** (`/locations`, `/about`) — Branch directory and company overview.
- **Authentication** (`/auth/login`, `/auth/register`, `/auth/complete-profile`) — Email/password authentication and profile completion powered by Supabase Auth.

### Customer Portal (`/portal`)
- **Overview** (`/portal`) — Summary of active rentals and upcoming reservations.
- **Reservations** (`/portal/reservations`) — View and manage vehicle bookings.
- **Rentals** (`/portal/rentals`) — Track active, completed, and overdue rentals.
- **Payments** (`/portal/payments`) — View payment history and statuses.
- **Reviews** (`/portal/reviews`) — Submit and view rental ratings and feedback.
- **Profile** (`/portal/profile`, `/profile`) — Manage customer details and driver license information.

### Staff Dashboards (Role-Based Access)
Protected by server-side layout checks against the `employee` table:
- **Admin** (`/admin`) — Overview dashboard, employee management (`/admin/employees`), and fleet management (`/admin/fleet`).
- **Manager** (`/manager`) — Branch operations overview.
- **Clerk** (`/clerk`) — Front-desk operations overview.
- **Technician** (`/technician`) — Maintenance and vehicle inspection overview.

> **Note:** Several secondary routes under `/admin/*`, `/manager/*`, `/clerk/*`, and `/technician/*` (such as reports, logs, settings, and detailed sub-views) are currently scaffolded as placeholder pages (`Coming Soon`) ready for future implementation.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css)
- **UI Components:** [Radix UI](https://www.radix-ui.com/) / [shadcn/ui](https://ui.shadcn.com/) & [Lucide Icons](https://lucide.dev/)
- **Backend & Auth:** [Supabase](https://supabase.com/) (`@supabase/ssr`, `@supabase/supabase-js`)
- **Forms & Validation:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Charts & Analytics:** [Recharts](https://recharts.org/) & [Vercel Analytics](https://vercel.com/analytics)

---

## Database Schema Overview

TypeScript interfaces in [`lib/types/database.ts`](lib/types/database.ts) map to the following Supabase/PostgreSQL tables:

- `branch` — Rental branch locations (`branch_id`, `branch_name`, `city`, `address`, `phone_number`)
- `car_category` — Vehicle categories and daily rate ranges
- `car` — Fleet inventory (`plate_number`, `brand`, `model`, `manufacturing_year`, `color`, `mileage`, `status`, `daily_rate`, `category_id`, `branch_id`)
- `customer` — Customer profiles linked to Supabase Auth user IDs (`driver_license_number`, contact info)
- `employee` — Staff profiles with roles (`Admin`, `Manager`, `Clerk`, `Technician`) and assigned `branch_id`
- `reservation` & `reservation_item` — Customer bookings and reserved days
- `rental` & `rental_item` — Active/completed/overdue rentals, late fees, and line items
- `payment` — Payment records (`Cash`, `Card`, `Online`; `Paid`, `Unpaid`, `Refunded`)
- `maintenance` — Vehicle service logs and technician assignments
- `inspection` & `damage_report` — Pre/post-rental inspections, fuel levels, and repair costs
- `review` — Customer ratings and comments tied to rentals

---

## Project Structure

```text
├── app/
│   ├── about/               # About page
│   ├── admin/               # Admin dashboard & management pages
│   ├── auth/                # Login, register, callback, signout, profile completion
│   ├── cars/                # Public vehicle catalog & details
│   ├── clerk/               # Clerk dashboard
│   ├── locations/           # Branch locations page
│   ├── manager/             # Manager dashboard
│   ├── portal/              # Customer portal (reservations, rentals, payments, reviews, profile)
│   ├── profile/             # Account profile page
│   ├── technician/          # Technician dashboard
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx             # Landing page
├── components/
│   ├── admin/               # Admin dialogs (employee, vehicle)
│   ├── cars/                # Car grid, filters, details, reservation form
│   ├── dashboard/           # Shared employee sidebar
│   ├── landing/             # Hero, featured cars, why choose us, locations preview
│   ├── portal/              # Customer portal sidebar
│   └── ui/                  # Reusable shadcn/ui primitives
├── hooks/                   # Custom React hooks
├── lib/
│   ├── supabase/            # Browser, server, and middleware Supabase clients
│   ├── types/database.ts    # Database entity TypeScript definitions
│   └── utils.ts
├── public/                  # Static assets & icons
├── middleware.ts            # Session refresh middleware
├── next.config.mjs
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm**
- A **Supabase** project with the corresponding tables and Auth configured

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ammarsabit/Aeroglide.git
   cd Aeroglide
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your Supabase credentials:
   ```bash
   cp .env.example .env.local
   ```

   | Variable | Required | Description |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Yes | Your Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Your Supabase anonymous/public key |
   | `NEXT_PUBLIC_SITE_URL` | No | Base URL used for sign-out redirects (defaults to `http://localhost:3000`) |
   | `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` | No | Overrides the `/auth/callback` redirect URL during development |

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
