# FindBabyNames

Premium digital product platform helping Indian parents discover the perfect baby name through personalized assessments, Vedic traditions, astrology, and numerology.

**Live:** [findbabynames.online](https://findbabynames.online)

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Next.js API Routes
- **Database:** MySQL
- **Auth:** JWT (jose)
- **Payments:** Razorpay
- **Email:** Resend
- **WhatsApp:** Meta WhatsApp Cloud API
- **State:** Zustand
- **Forms:** React Hook Form + Zod
- **Charts:** Recharts

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8.0+

### Setup

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy environment variables:

```bash
cp .env.example .env.local
```

4. Set up the database:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

5. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── admin/             # Admin panel
│   ├── dashboard/         # Customer dashboard
│   ├── assessment/        # Assessment flow
│   ├── checkout/          # Payment checkout
│   └── thank-you/         # Order confirmation
├── components/
│   ├── ui/                # Design system components
│   ├── landing/           # Landing page sections
│   ├── assessment/        # Assessment components
│   └── layout/            # Navbar, Footer, etc.
├── lib/                   # Utilities (db, auth, payments, etc.)
├── store/                 # Zustand stores
└── types/                 # TypeScript types
database/
├── schema.sql             # MySQL schema
└── seed.sql               # Seed data
```

## User Flow

Landing Page → Assessment (4 questions) → Recommendation → Add-ons → Order Summary → Checkout (Razorpay) → Thank You

## Packages

| Package | Price | Features |
|---------|-------|----------|
| Discover | ₹599 | 2000+ names, meanings, 24hr delivery |
| Personalize | ₹1,499 | 40 curated names, numerology, rashi |
| Complete | ₹2,999 | Full kundali, consultation, revisions |

## Environment Variables

See `.env.example` for all required variables including database, JWT, Razorpay, Resend, and WhatsApp API credentials.

## Deployment

Designed for Hostinger VPS deployment with local file storage (future-ready for AWS S3).

```bash
npm run build
npm start
```

## License

Private — All rights reserved.
