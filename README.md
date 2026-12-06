# Madruguinha Front

Web frontend for **Madruguinha**, a platform for finding service providers (plumbers, tow trucks, locksmiths and more) at any hour of the night. Built with Next.js, Tailwind CSS and daisyUI.

> "Sempre de prontidão, a qualquer hora da noite" (Always ready, any time of the night)

This project was bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Overview

Madruguinha connects customers with service providers. This repository holds the user interface. The API lives in a separate repository (see [Related repositories](#related-repositories)).

The UI text is in Brazilian Portuguese.

### Pages

| Route       | File                          | Description |
|-------------|-------------------------------|-------------|
| `/`         | `src/app/page.js`             | Landing page: navbar, hero section, the most-accessed services (Plumber/Encanador, Towing/Reboque, Locksmith/Chaveiro), a call to action for service providers who want to become partners, and a footer with developer credits. |
| `/login`    | `src/app/login/page.js`       | Sign-in form (email and password) with a link to registration. |
| `/cadastro` | `src/app/cadastro/page.js`    | Registration form (name, email, password, password confirmation) with a link back to sign-in. |

### Current status

The project is at an early stage (version `0.1.0`) and so far covers only the UI:

- The login and registration forms are **not yet connected** to the backend. No API calls are made, and submitting does nothing.
- The "Saiba Mais" (Learn more) and "Veja todos os nossos serviços" (See all our services) buttons have no action yet.
- The footer lists `Home`, `Serviços` and `Meu Perfil` sections, but these are not working links yet, and the `/servicos` and `/perfil` routes do not exist.

## Tech stack

- [Next.js](https://nextjs.org) 15.5 (App Router, Turbopack for dev and build)
- [React](https://react.dev) 19.1
- [Tailwind CSS](https://tailwindcss.com) 4 (via `@tailwindcss/postcss`)
- [daisyUI](https://daisyui.com) 5
- [ESLint](https://eslint.org) 9 with `eslint-config-next` (`next/core-web-vitals`)
- [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts), which optimizes and automatically loads [Geist](https://vercel.com/font), a font family from Vercel

Plain JavaScript (no TypeScript). The `@/*` import alias maps to `./src/*` (see `jsconfig.json`).

## Project structure

```
.
├── public/                 # Static images (logos, login background, service illustrations)
├── src/
│   ├── app/
│   │   ├── layout.js       # Root layout (fonts, global CSS, page metadata)
│   │   ├── globals.css     # Tailwind + daisyUI setup and theme colors (e.g. primary-blue)
│   │   ├── page.js         # Landing page (/)
│   │   ├── login/page.js   # /login
│   │   └── cadastro/page.js# /cadastro (registration)
│   └── components/
│       ├── Navbar.js       # Top bar with "Criar Conta" and "Entrar" links
│       ├── Hero.js         # Landing page sections
│       ├── Footer.js       # Footer with developer credits
│       ├── dev-card.js     # Developer avatar card used in the footer
│       ├── login.js        # Login form
│       └── Cadastro.js     # Registration form
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
└── postcss.config.mjs
```

## Prerequisites

- [Node.js](https://nodejs.org) (a version supported by Next.js 15)
- npm (the repository ships a `package-lock.json`). Yarn, pnpm or Bun also work.

## Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/JoaoOLMdev/Madruguinha-Front.git
cd Madruguinha-Front

npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

## Environment variables

None are required right now. The code does not read any environment variables. `.env*` files are git-ignored if you add them later (for example, to point the app at the backend API).

## Running the app

Start the development server (with Turbopack):

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

You can start editing the landing page in `src/app/page.js` and the components in `src/components/`. The page updates automatically as you edit.

### Available scripts

| Script          | Command                   | Description |
|-----------------|---------------------------|-------------|
| `npm run dev`   | `next dev --turbopack`    | Start the development server |
| `npm run build` | `next build --turbopack`  | Create a production build |
| `npm run start` | `next start`              | Serve the production build (run `build` first) |
| `npm run lint`  | `eslint`                  | Lint the project |

## Tests

There is no automated test suite yet.

## Deployment

The easiest way to deploy a Next.js app is the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js. See the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for details.

## Related repositories

- **Backend:** [Madruguinha-Back](https://github.com/JoaoOLMdev/Madruguinha-Back), the REST API for Madruguinha Services (Django and Django REST Framework, PostgreSQL). It manages users, service providers, service types and service requests.

## Authors

A project created by students in the 5th semester of the Systems Analysis and Development program (Análise e Desenvolvimento de Sistemas).

- João Matuszevski ([@JoaoOLMdev](https://github.com/JoaoOLMdev))
- Natan Pederzolli ([@Sasutan](https://github.com/Sasutan))

## Learn more

To learn more about Next.js, see these resources:

- [Next.js Documentation](https://nextjs.org/docs): learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn): an interactive Next.js tutorial.

You can also check out [the Next.js GitHub repository](https://github.com/vercel/next.js). Your feedback and contributions are welcome.
