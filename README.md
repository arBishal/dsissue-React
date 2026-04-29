# dsissue-react

A minimal React + TypeScript + Vite starter, preconfigured with Tailwind CSS v4, the React Compiler, ESLint, and Prettier.

## Stack

- **React 19** with [React Compiler](https://react.dev/learn/react-compiler) enabled via `babel-plugin-react-compiler`
- **TypeScript**
- **Vite** for dev server and build
- **Tailwind CSS v4** via the official `@tailwindcss/vite` plugin
- **ESLint** (flat config) with `typescript-eslint`, `react-hooks`, and `react-refresh`
- **Prettier** with format-on-save (semicolons + single quotes)

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint

## Project layout

```
src/
  App.tsx       # root component
  main.tsx      # entry, mounts <App /> into #root
  index.css     # Tailwind entry (@import "tailwindcss")
public/
  favicon.svg
```

## Tailwind

Tailwind v4 is loaded via `@import "tailwindcss"` in `src/index.css` and the `tailwindcss()` plugin in `vite.config.ts`. Use utility classes directly in JSX — no `tailwind.config.js` is required.

## Formatting

Prettier is configured in `.prettierrc.json` (`semi: true`, `singleQuote: true`). VS Code is set to format on save via `.vscode/settings.json` — install the **Prettier - Code formatter** (`esbenp.prettier-vscode`) extension to enable it.
