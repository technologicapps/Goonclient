# AGENTS.md

## Project

**Goon Client** is an interactive **web prototype** (Vite + React + TypeScript)
of a premium Minecraft-client UX. There is a single front-end app at the repo
root; there is no backend, database, or Minecraft mod-loader toolchain involved.

Standard commands live in `package.json` and `README.md` (`pnpm dev`,
`pnpm build`, `pnpm lint`, `pnpm test`). Prefer those instead of duplicating them.

## Cursor Cloud specific instructions

- **Package manager is `pnpm`** (see `pnpm-lock.yaml`). Use `pnpm`, not npm/yarn.
- **esbuild build script must be allowed.** It is whitelisted via
  `pnpm.onlyBuiltDependencies` in `package.json`, so a plain `pnpm install`
  runs its postinstall non-interactively. If Vite ever fails to start with an
  esbuild binary/version error, run `pnpm rebuild esbuild`. Never run the
  interactive `pnpm approve-builds`.
- **Run the app with `pnpm dev`** (Vite dev server on port `5173`, configured
  with `host: true` so it is reachable from the VM). It is the only service.
- **This is a UI project** — verify changes by loading `http://localhost:5173/`
  in a browser, not just by building. Key interactions: the menu's **Mods**
  button (or **Right-Shift**) opens the ClickGUI; **H** toggles the HUD; **WASD /
  Space / mouse** drive the live Keystrokes and CPS counters.
- The loading screen auto-advances to the main menu after ~2.4s; if you need to
  inspect the menu/HUD, just wait for the transition.
- Live HUD values (coords, combo, reach, potions, armor) are intentionally
  simulated in `src/components/hud/useStats.ts`; **FPS and CPS are measured from
  real browser frames/clicks**, so FPS will read low under screen recording.
