import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useClient } from "../state/store";
import { Logo } from "./Logo";
import { transition } from "../lib/motion";
import "./LoadingScreen.css";

const STATUS_MESSAGES = [
  "Initializing engine",
  "Loading render pipeline",
  "Compiling shaders",
  "Mounting mod ecosystem",
  "Optimizing memory profile",
  "Calibrating HUD modules",
  "Finalizing experience",
];

export function LoadingScreen() {
  const setScreen = useClient((s) => s.setScreen);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState(STATUS_MESSAGES[0]);
  const doneRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const total = 2400; // fast, premium startup

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / total) * 100));
      setProgress(pct);

      const idx = Math.min(
        STATUS_MESSAGES.length - 1,
        Math.floor((pct / 100) * STATUS_MESSAGES.length),
      );
      setStatus(STATUS_MESSAGES[idx]);

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else if (!doneRef.current) {
        doneRef.current = true;
        setStatus("Ready");
        window.setTimeout(() => setScreen("menu"), 450);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [setScreen]);

  return (
    <motion.div
      className="loading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: transition.slow }}
      transition={transition.base}
      data-testid="loading-screen"
    >
      <div className="loading__ambient" aria-hidden />

      <motion.div
        className="loading__center"
        initial={{ opacity: 0, scale: 0.92, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={transition.slow}
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
        >
          <Logo size="lg" tagline />
        </motion.div>

        <div className="loading__bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <motion.div
            className="loading__bar-fill"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.15, ease: "linear" }}
          />
        </div>

        <div className="loading__meta">
          <span className="loading__status">{status}</span>
          <span className="loading__pct mono-num" data-testid="loading-progress">
            {progress}%
          </span>
        </div>
      </motion.div>

      <div className="loading__footer">Goon Client · v0.1.0</div>
    </motion.div>
  );
}
