# ISO Lookup

React app for finding ISO 3166 country codes and ISO 639 language codes.

## Features

- Search by code, English name, or native language name
- Filter results by type: all, country, or language
- Prioritized ranking for exact and prefix matches
- One-click copy to clipboard for code values
- Fast client-side lookup with memoized data and capped result set

## Tech Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS 4
- `country-list` for country data
- `iso-639-1` for language data
- `lucide-react` for icons

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run in development

```bash
npm run dev
```

The dev server runs on port `3000` and binds to `0.0.0.0`.

### Type-check

```bash
npm run lint
```

Note: this script runs TypeScript checking (`tsc --noEmit`), not ESLint.

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Clean build output

```bash
npm run clean
```

## Project Structure

```text
.
├── index.html
├── metadata.json
├── package.json
├── src/
│   ├── App.tsx       # Search/filter/sort UI and interaction logic
│   ├── index.css     # Tailwind import
│   └── main.tsx      # React entry point
├── tsconfig.json
└── vite.config.ts
```

## Search Behavior

When you type a query, results are ranked in this order:

1. Exact code match
2. Code starts with query
3. Exact name match
4. Name starts with query
5. Alphabetical by name

For performance, results are capped at 50 items.

## Configuration Notes

- Path alias `@` maps to the workspace root (configured in `vite.config.ts`).
- HMR can be disabled by setting `DISABLE_HMR=true` in environments that require it.

## Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vite --port=3000 --host=0.0.0.0` | Start development server |
| `build` | `vite build` | Build production assets |
| `preview` | `vite preview` | Preview built assets locally |
| `clean` | `rm -rf dist` | Remove build artifacts |
| `lint` | `tsc --noEmit` | Type-check TypeScript |

## Current Gaps

- No automated tests are currently configured.
- No ESLint/Prettier scripts are configured.
