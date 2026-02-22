# Implementation Plan: Maisarah Auditing & Financial Consultancy

This document outlines the architectural and strategic roadmap for building the **Maisarah Auditing & Financial Consultancy** digital platform.

## 1. Core Technology Stack
- **Framework**: Next.js 16 (App Router)
- **Internationalization**: `next-intl` with standard `/[locale]` routing.
- **CMS**: Sanity.io (Document-level translation for RTL/LTR management).
- **Styling**: Tailwind CSS + `tailwindcss-rtl` plugin.
- **Design Theme**: Financial Premium (Navy: #0A192F, Gold: #C5A059).
- **Animations**: Framer Motion.
- **Icons**: Lucide React + Hugeicons.
- **PDF Generation**: `@react-pdf/renderer`.

---

## 2. Folder Structure (`[locale]` based)
```text
/src
  /app
    /[locale]
      /layout.tsx         # Root layout with <html dir=rtl/ltr>
      /page.tsx           # Home page
      /services
        /[slug]           # Localized service slugs
        /page.tsx         # Services listing
      /blog
        /[slug]           # Localized blog slugs
        /page.tsx         # Blog listing
      /calculator         # VAT Calculator page
    /api                  # Route handlers (PDF generation, webhooks)
  /components
    /ui                   # Shared UI components (Gold/Navy buttons)
    /sections             # Hero, Services, Testimonials
    /interactive          # VAT Calc, E-Invoicing Quiz
    /aeo                  # KeyTakeaways (JSON-LD)
  /sanity                 # Sanity Studio config & schemas
  /messages               # i18n translation JSONs (ar.json, en.json)
  /lib                    # Sanity Client, Utils, PDF logic
  /middleware.ts          # Language detection & redirection
```

---

## 3. Sanity Schema Design (Document-Level Translation)
We will use document-level translation to ensure perfect RTL metadata and Portable Text handling.

### `service` schema:
- `title`: String (Localized)
- `slug`: Slug (Localized - e.g., `/ar/خدمات/تدقيق`)
- `description`: Portable Text (Localized)
- `icon`: Image/Icon Selector
- `seo`: Object (Meta title, description, OpenGraph)

### `blog` schema:
- `title`: String
- `slug`: Slug
- `content`: Portable Text
- `keyTakeaways`: Array of Q&A (For AEO JSON-LD)
- `category`: Reference to Category
- `featuredImage`: Image

---

## 4. 2026 AEO & SEO Strategy (Oman Market)
- **JSON-LD**: Every blog/service page will inject `Schema.org/Question` and `Schema.org/Answer` into the head to target Google AI Overviews.
- **Localized Slugs**: Middleware will handle mapping `/en/services/external-audit` to the same document as `/ar/services/تدقيق-خارجي`.
- **Keywords**: 
  - EN: `Auditing services in Oman`, `VAT consultancy Muscat`.
  - AR: `تدقيق حسابات سلطنة عمان`, `استشارات ضريبة القيمة المضافة`.

---

## 5. Interactive Features logic
### Oman VAT Calculator:
- **Logic**: `Input * 0.05` for VAT, `Input * 1.05` for Total.
- **Result UI**: Modern card with "Breakdown" (Subtotal, VAT, Total).
- **PDF**: Generate a professional quote with Maisarah branding.

### E-Invoicing Readiness Quiz:
- A 5-step interactive quiz based on Oman's TAJ Tax requirements for August 2026.
- Outcome: "Ready", "Partially Ready", or "Urgent Action Required".

---

## 6. Execution Timeline
1. **Phase 1**: Initialize Next.js 16 + `next-intl` + Tailwind RTL.
2. **Phase 2**: Setup Sanity Studio & local schemas.
3. **Phase 3**: Build Core Layout (Navigation, Footer, WhatsApp Widget).
4. **Phase 4**: Implement VAT Calculator & E-Invoicing Quiz.
5. **Phase 5**: Content integration & AEO validation.
6. **Phase 6**: Vercel Deployment & ISR configuration.

---

**STOP AND WAIT**: Please review this plan. Once approved, I will proceed with **STEP 2: SCAFFOLDING**.
