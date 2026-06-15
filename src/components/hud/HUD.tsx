import { AnimatePresence, motion } from "framer-motion";
import { useClient, isModEnabled } from "../../state/store";
import { fadeScale, transition } from "../../lib/motion";
import { Keystrokes } from "./Keystrokes";
import { useCps, useFps, useGameTelemetry } from "./useStats";
import "./HUD.css";

function HudPanel({
  title,
  children,
  className = "",
  testId,
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
  testId?: string;
}) {
  return (
    <motion.div
      className={`hud-panel ${className}`}
      variants={fadeScale}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
      data-testid={testId}
    >
      {title && <div className="hud-panel__title">{title}</div>}
      {children}
    </motion.div>
  );
}

export function HUD() {
  const hudVisible = useClient((s) => s.hudVisible);
  const mods = useClient((s) => s.mods);

  const fps = useFps();
  const cps = useCps();
  const { coords, combo, reach, potions, armor } = useGameTelemetry();

  const on = (id: string) => isModEnabled(mods, id);

  return (
    <AnimatePresence>
      {hudVisible && (
        <div className="hud" data-testid="hud">
          {/* Top-left cluster */}
          <div className="hud__corner hud__tl">
            {on("fps") && (
              <HudPanel className="hud-stat" testId="hud-fps">
                <span className="hud-stat__value mono-num">{fps}</span>
                <span className="hud-stat__label">FPS</span>
              </HudPanel>
            )}
            {on("cps") && (
              <HudPanel className="hud-stat" testId="hud-cps">
                <span className="hud-stat__value mono-num">{cps.left}</span>
                <span className="hud-stat__label">CPS</span>
              </HudPanel>
            )}
            {on("combo") && combo > 0 && (
              <HudPanel className="hud-stat hud-stat--accent" testId="hud-combo">
                <span className="hud-stat__value mono-num">{combo}</span>
                <span className="hud-stat__label">Combo</span>
              </HudPanel>
            )}
            {on("reach") && reach > 0 && (
              <HudPanel className="hud-stat" testId="hud-reach">
                <span className="hud-stat__value mono-num">{reach.toFixed(2)}</span>
                <span className="hud-stat__label">Blocks</span>
              </HudPanel>
            )}
          </div>

          {/* Top-right potions */}
          <div className="hud__corner hud__tr">
            {on("potions") && (
              <HudPanel title="Effects" className="hud-potions" testId="hud-potions">
                {potions.map((p) => (
                  <div className="hud-potion" key={p.id}>
                    <span className="hud-potion__dot" style={{ background: p.color }} />
                    <span className="hud-potion__name">{p.name}</span>
                    <span className="hud-potion__time mono-num">
                      {Math.floor(p.seconds / 60)}:{String(p.seconds % 60).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </HudPanel>
            )}
          </div>

          {/* Bottom-left coordinates */}
          <div className="hud__corner hud__bl">
            {on("coords") && (
              <HudPanel title="Location" className="hud-coords" testId="hud-coords">
                <div className="hud-coords__row">
                  <span>X</span>
                  <span className="mono-num">{coords.x.toFixed(2)}</span>
                </div>
                <div className="hud-coords__row">
                  <span>Y</span>
                  <span className="mono-num">{coords.y.toFixed(2)}</span>
                </div>
                <div className="hud-coords__row">
                  <span>Z</span>
                  <span className="mono-num">{coords.z.toFixed(2)}</span>
                </div>
                <div className="hud-coords__meta">
                  {coords.facing} · {coords.biome}
                </div>
              </HudPanel>
            )}
          </div>

          {/* Bottom-center keystrokes */}
          <div className="hud__corner hud__bc">
            {on("keystrokes") && (
              <motion.div variants={fadeScale} initial="hidden" animate="visible" exit="exit" transition={transition.base}>
                <Keystrokes />
              </motion.div>
            )}
          </div>

          {/* Bottom-right armor */}
          <div className="hud__corner hud__br">
            {on("armor") && (
              <HudPanel title="Armor" className="hud-armor" testId="hud-armor">
                {armor.map((a) => (
                  <div className="hud-armor__piece" key={a.id}>
                    <span className="hud-armor__icon">{a.icon}</span>
                    <div className="hud-armor__bar">
                      <span
                        className="hud-armor__fill"
                        style={{
                          width: `${a.durability}%`,
                          background:
                            a.durability > 40 ? "var(--crimson)" : "#ff7043",
                        }}
                      />
                    </div>
                    <span className="hud-armor__pct mono-num">{a.durability}%</span>
                  </div>
                ))}
              </HudPanel>
            )}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
