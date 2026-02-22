# Unified Implementation Plan: Maisarah v2 (Financial Platform)

## 1. Visual Identity & UI/UX
- **Primary Color**: `#84122c` (Deep Burgundy)
- **Secondary Color**: `White`
- **Accents**: Soft Gold, Light Grey
- **Fonts**: Cairo (Arabic/Latin), Amiri (Serif for titles)

## 2. Updated Infrastructure
### A. Content (Sanity CMS)
- Used for: Blogs, News, Services, Team Profiles, Global Settings.
- Studio URL: `/admin/content` (Moved from `/admin`).

### B. Data & Auth (Supabase)
- Used for: Client Auth, Document Storage (Invoices, Reports), Work Progress, Payments.
- Tables: `profiles`, `invoices`, `vat_reports`, `projects`.

## 3. Unified Admin Panel (`/admin`)
- **Dashboard**: Overview of business stats.
- **Content Management**: Embedded Sanity Studio at `/admin/content`.
- **Client Management**: Custom React UI at `/admin/clients`.
- **Project Tracking**: Manage real-time status for clients.

## 4. Client Portal (`/[locale]/portal`)
- **Protected Area**: Secure login via Supabase.
- **Workflow**:
  - Dashboard (Stats & Recent Activity).
  - Document Vault (Upload Invoices / Download VAT Reports).
  - Work Tracker (Visual progress bar).
  - Payment Center (Thawani/Tap Integration).

## 5. High-Performance Features
- **Budget Planner**: Interactive React-based financial tool.
- **News Feed**: Real-time updates from Sanity.
- **Multi-language**: Standard `next-intl`/[locale] structure.

## 6. Development Progress
1. ✅ **Visual Update**: Tailwind 4 tokens switched to Burgundy palette.
2. ✅ **Admin Restructure**: Unified Dashboard at `/admin` and Sanity at `/admin/content`.
3. ✅ **Portal Scaffold**: Auth/Login and Dashboard layouts created.
4. ✅ **Client Management**: Interactive status tracker and payment link UI built.
5. ⏳ **Supabase Live Data**: Integration of schema and real-time fetching.
6. ⏳ **Payments & PDF**: Thawani API and automated PDF generation.

---
## 🚀 Supabase Setup Instructions
To activate the database, follow these steps:
1. Go to your [Supabase Dashboard](https://supabase.com/dashboard).
2. Open the **SQL Editor** in your project.
3. Paste the contents of `supabase_schema.sql` (created in your project root).
4. Click **Run**.
5. Go to **Authentication -> Settings** and ensure "Email Auth" is enabled.
6. Add your keys to `.env.local`.
