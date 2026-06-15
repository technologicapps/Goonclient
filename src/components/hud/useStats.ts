import { useEffect, useRef, useState } from "react";

export interface Coords {
  x: number;
  y: number;
  z: number;
  facing: string;
  biome: string;
}

export interface PotionEffect {
  id: string;
  name: string;
  level: number;
  seconds: number;
  color: string;
}

export interface ArmorPiece {
  id: string;
  name: string;
  durability: number;
  icon: string;
}

const FACINGS = ["North", "East", "South", "West"];

/** Measures the real browser frame rate via requestAnimationFrame. */
export function useFps(): number {
  const [fps, setFps] = useState(0);
  useEffect(() => {
    let raf = 0;
    let frames = 0;
    let last = performance.now();
    const loop = (now: number) => {
      frames++;
      if (now - last >= 500) {
        setFps(Math.round((frames * 1000) / (now - last)));
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return fps;
}

/** Tracks real left/right clicks per second from genuine pointer input. */
export function useCps() {
  const [cps, setCps] = useState({ left: 0, right: 0 });
  const left = useRef<number[]>([]);
  const right = useRef<number[]>([]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const now = performance.now();
      if (e.button === 0) left.current.push(now);
      if (e.button === 2) right.current.push(now);
    };
    const onCtx = (e: Event) => e.preventDefault();
    window.addEventListener("mousedown", onDown);
    window.addEventListener("contextmenu", onCtx);

    const interval = window.setInterval(() => {
      const cutoff = performance.now() - 1000;
      left.current = left.current.filter((t) => t > cutoff);
      right.current = right.current.filter((t) => t > cutoff);
      setCps({ left: left.current.length, right: right.current.length });
    }, 100);

    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("contextmenu", onCtx);
      window.clearInterval(interval);
    };
  }, []);

  return cps;
}

/**
 * Simulated gameplay telemetry (coords, combat, effects). In the real client
 * these are fed by the game; here they animate to make the HUD feel alive.
 */
export function useGameTelemetry() {
  const [coords, setCoords] = useState<Coords>({
    x: 184.32,
    y: 71,
    z: -512.08,
    facing: "North",
    biome: "Crimson Forest",
  });
  const [combo, setCombo] = useState(0);
  const [reach, setReach] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCoords((c) => ({
        ...c,
        x: +(c.x + (Math.random() - 0.5) * 0.8).toFixed(2),
        z: +(c.z + (Math.random() - 0.5) * 0.8).toFixed(2),
        facing: FACINGS[Math.floor(Math.random() * FACINGS.length)],
      }));
    }, 1200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onAttack = (e: MouseEvent) => {
      if (e.button !== 0) return;
      setCombo((c) => c + 1);
      setReach(+(2.6 + Math.random() * 0.5).toFixed(2));
    };
    window.addEventListener("mousedown", onAttack);

    let timeout = 0;
    const resetWatcher = window.setInterval(() => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => setCombo(0), 0);
    }, 3000);

    return () => {
      window.removeEventListener("mousedown", onAttack);
      window.clearInterval(resetWatcher);
      window.clearTimeout(timeout);
    };
  }, []);

  const potions: PotionEffect[] = [
    { id: "speed", name: "Speed II", level: 2, seconds: 184, color: "#7ec8ff" },
    { id: "strength", name: "Strength", level: 1, seconds: 92, color: "#e53935" },
    { id: "regen", name: "Regeneration", level: 2, seconds: 41, color: "#ff7ad1" },
  ];

  const armor: ArmorPiece[] = [
    { id: "helm", name: "Diamond Helmet", durability: 86, icon: "🪖" },
    { id: "chest", name: "Diamond Chestplate", durability: 72, icon: "🦺" },
    { id: "legs", name: "Diamond Leggings", durability: 64, icon: "👖" },
    { id: "boots", name: "Diamond Boots", durability: 91, icon: "🥾" },
  ];

  return { coords, combo, reach, potions, armor };
}
