# DreamCraft Events

[![CI](https://github.com/NizamChy/dreamcraft-events/actions/workflows/ci.yml/badge.svg)](https://github.com/NizamChy/dreamcraft-events/actions/workflows/ci.yml)

The website of an event planner: weddings, birthdays, engagements, anniversaries, retirement parties and baby showers. The logo's six petals are the menu, one for each occasion.

**[Live site](https://dreamcraft-events.web.app)**

## Features

- Six occasions with photos and price ranges, opened from the petal wheel or the price list.
- Full service details for signed-in visitors.
- An enquiry form that writes the email for you, ready to send from your own email app.
- Sign up and sign in with email, and reset a forgotten password.
- Works on phones, with a keyboard, and with reduced motion.

## Tech stack

| Area    | Tools                                           |
| ------- | ----------------------------------------------- |
| UI      | React 18, TypeScript, Tailwind CSS              |
| Routing | React Router 7, with each page loaded on demand |
| Forms   | React Hook Form, Zod                            |
| Auth    | Firebase Authentication                         |
| Quality | Vitest, ESLint, Prettier                        |
| Hosting | Firebase Hosting                                |

## Getting started

You need Node.js 22.

```bash
git clone https://github.com/NizamChy/dreamcraft-events.git
cd dreamcraft-events
npm install
npm run dev
```

Open `http://localhost:5173`. No configuration is needed.

To sign in without real accounts, run `firebase emulators:start --only auth` and create `.env.local`:

```bash
VITE_AUTH_EMULATOR=http://127.0.0.1:9099
```

## Scripts

| Command                | Description                          |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start the development server         |
| `npm run build`        | Check types and build for production |
| `npm test`             | Run the tests                        |
| `npm run lint`         | Check code with ESLint               |
| `npm run format:check` | Check formatting with Prettier       |

## Deployment

```bash
npm run build
firebase deploy --only hosting
```

This also publishes `old-site`, which sends visitors of the old address to the new one.
