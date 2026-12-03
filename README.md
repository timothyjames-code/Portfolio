# Portfolio

Personal site for Timothy James (Tim Corwin), a pharmacist (PharmD) and software engineer. It is a one-page portfolio (about, education, experience, projects, skills, contact) plus a project detail page.

Live site: [https://timothyjames.vercel.app](https://timothyjames.vercel.app)

## Stack

From `package.json` and the app code:

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui-style components in `components/ui` (button and card), built with Radix Slot, class-variance-authority, clsx, and tailwind-merge
- [lucide-react](https://lucide.dev) for icons
- [next-themes](https://github.com/pacocoursey/next-themes) for light and dark mode
- TanStack React Query is installed and wraps the app in `providers/query-provider.tsx`. No page calls `useQuery` or `useMutation`.

## Run locally

Requires Node.js 20.9 or newer (this repo has no `engines` field; Next.js 16 requires `>=20.9.0`).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `npm run dev` starts Next with webpack (`next dev --webpack`). `npm run dev:turbo` starts the Turbopack dev server instead.

```bash
npm run build
npm start
npm run lint
```

`NEXT_PUBLIC_SITE_URL` sets the metadata base URL, sitemap, and robots file. When it is unset, those fall back to `http://localhost:3000`.

The hero Resume button links to `/resume.pdf` (`public/resume.pdf`).
