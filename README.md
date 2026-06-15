# Goon Client

A **premium Minecraft client experience** built to compete with Lunar Client and
Feather Client — engineered for performance, modern design, deep customization,
and a professional, esports-inspired user experience.

> This repository is an interactive **web prototype** of the Goon Client product.
> It implements the full front-end experience (loading screen, main menu, HUD,
> keystrokes, ClickGUI, mod ecosystem and performance profiles) so the design
> system and UX can be developed, reviewed and demonstrated in a browser without
> requiring a full Minecraft mod-loader toolchain.

## Tech stack

- **Vite** + **React 18** + **TypeScript**
- **Framer Motion** for the consistent premium animation system
- **Zustand** for client state (modules, profiles, screens)
- **Vitest** + **Testing Library** for tests, **ESLint** for linting

## Getting started

```bash
pnpm install      # install dependencies
pnpm dev          # start the dev server (http://localhost:5173)
```

## Scripts

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `pnpm dev`      | Start the Vite dev server (hot reload)   |
| `pnpm build`    | Type-check and build for production       |
| `pnpm preview`  | Preview the production build              |
| `pnpm lint`     | Run ESLint                               |
| `pnpm test`     | Run the Vitest suite                     |

## Experience

- **Loading screen** — animated logo, thin progress bar, status messages, fast fade.
- **Main menu** — cinematic parallax panorama, glassmorphism panels, performance
  profile selector, and the familiar Singleplayer / Multiplayer / Mods / Options /
  Quit layout.
- **HUD** — FPS, CPS, Coordinates, Armor Status, Potion Effects, Keystrokes,
  Combo Counter and Reach Display in rounded glass panels.
- **ClickGUI** — left category sidebar, center module cards, right settings panel,
  search bar and blurred backdrop.

### Controls

- **Right Shift** — open / close the ClickGUI (also via the **Mods** menu button)
- **H** — toggle the HUD
- **WASD / Space / Mouse** — drive the live Keystrokes and CPS counters

## Design language

Deep black backgrounds (`#0A0A0A`), dark gray surfaces (`#141414`), crimson
accents (`#E53935`), bright highlight red (`#FF4D4D`) and white typography
(`#F5F5F5`), with glassmorphism, rounded corners and `easeOutQuart` /
`easeOutExpo` animation curves between 120–250ms.
