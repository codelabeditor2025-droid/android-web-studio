# Droidsim — Android Phone Mockup

An interactive Android phone mockup (lock screen, home screen, app drawer, notification
shade, and mini apps) built as a lightweight, fully client-side single-page app.

## Tech stack

- Vite (SPA)
- React 19
- TypeScript
- Tailwind CSS v4

There is no server/SSR — the app is 100% static, so it runs anywhere a browser and
Node.js are available, including on-device via **Termux**.

## Development

Requires Node.js 18+ and npm.

```sh
git clone <this-repository-url>
cd android-web-studio
npm install
npm run dev
```

Then open the URL printed in the terminal (defaults to `http://localhost:5173`).

## Running on Termux (Android)

```sh
pkg update && pkg upgrade
pkg install nodejs-lts git
git clone <this-repository-url>
cd android-web-studio
npm install
npm run dev
```

The dev server binds to all interfaces (`host: true`), so you can open the printed
Local URL in your Android browser. For a lighter footprint you can build once and
serve the static output instead of running the dev server:

```sh
npm run build
npm run preview
```

## Available scripts

- `npm run dev` — start the Vite dev server (HMR)
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint
- `npm run format` — format with Prettier
