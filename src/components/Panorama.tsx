import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import "./Panorama.css";

/**
 * A cinematic, shader-styled voxel landscape rendered entirely with layered
 * SVG + CSS. Layers drift slowly on their own and parallax with the cursor,
 * then everything is softened with blur and a dark gradient for readability.
 */
export function Panorama() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 40, damping: 18, mass: 0.6 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mx.set(nx);
      my.set(ny);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const farX = useTransform(sx, [-0.5, 0.5], [16, -16]);
  const farY = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const midX = useTransform(sx, [-0.5, 0.5], [34, -34]);
  const midY = useTransform(sy, [-0.5, 0.5], [18, -18]);
  const nearX = useTransform(sx, [-0.5, 0.5], [60, -60]);
  const nearY = useTransform(sy, [-0.5, 0.5], [30, -30]);

  return (
    <div className="panorama" aria-hidden>
      <div className="panorama__sky" />
      <motion.div className="panorama__sun" animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />

      <motion.div className="panorama__layer panorama__far" style={{ x: farX, y: farY }}>
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" width="100%" height="100%">
          <polygon points="0,500 0,320 120,300 260,340 420,250 600,300 760,220 940,290 1140,240 1320,300 1440,270 1440,500" fill="#1a1416" />
        </svg>
      </motion.div>

      <motion.div className="panorama__layer panorama__mid" style={{ x: midX, y: midY }}>
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" width="100%" height="100%">
          <polygon points="0,500 0,380 160,330 320,400 480,320 680,390 880,310 1080,380 1280,330 1440,380 1440,500" fill="#241719" />
        </svg>
      </motion.div>

      <motion.div
        className="panorama__layer panorama__near"
        style={{ x: nearX, y: nearY }}
        animate={{ scale: [1.04, 1.08, 1.04] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" width="100%" height="100%">
          <polygon points="0,500 0,430 200,400 360,455 540,400 760,450 980,405 1200,450 1440,420 1440,500" fill="#0f0b0c" />
        </svg>
      </motion.div>

      <div className="panorama__fog" />
      <div className="panorama__overlay" />
      <div className="panorama__vignette" />
    </div>
  );
}
