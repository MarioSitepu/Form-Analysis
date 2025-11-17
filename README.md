# Form Analysis - Next.js

Aplikasi Form Builder yang telah dimigrasikan ke Next.js dengan App Router.

## Fitur

- 🎨 Modern UI dengan Tailwind CSS
- 📊 Dashboard dengan analytics dan charts
- 📝 Form Builder untuk membuat form kustom
- 📈 Visualisasi data dengan Recharts
- 🎯 Type-safe dengan TypeScript

## Teknologi

- **Next.js 14** - React framework dengan App Router
- **Turbopack** - Fast bundler untuk development
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons

## Instalasi

1. Install dependencies:
```bash
npm install
# atau
pnpm install
# atau
yarn install
```

2. Jalankan development server:
```bash
npm run dev
# atau
pnpm dev
# atau
yarn dev
```

3. Buka [http://localhost:3000](http://localhost:3000) di browser

## Struktur Proyek

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page (Landing)
│   ├── form/[id]/         # Dynamic route untuk form viewer
│   └── admin/             # Admin routes
│       ├── page.tsx       # Dashboard
│       ├── create/        # Form builder
│       └── forms/[id]/    # Form responses
├── components/            # React components
├── context/              # React Context (FormContext)
├── types/                # TypeScript types
└── utils/                # Utility functions
```

## Scripts

- `npm run dev` - Jalankan development server
- `npm run build` - Build untuk production
- `npm run start` - Jalankan production server
- `npm run lint` - Lint code

## Perubahan dari React ke Next.js

- ✅ Migrasi dari React Router ke Next.js App Router
- ✅ File-based routing dengan folder `app/`
- ✅ Server Components dan Client Components
- ✅ Next.js Link dan navigation hooks
- ✅ Optimized build dengan Next.js

