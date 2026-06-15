import { motion } from "framer-motion";
import { useClient } from "../state/store";
import { PERFORMANCE_PROFILES } from "../data/mods";
import { Panorama } from "./Panorama";
import { Logo } from "./Logo";
import { fadeScale, listItem, staggerChildren, transition } from "../lib/motion";
import "./MainMenu.css";

const MENU_ITEMS = [
  { id: "singleplayer", label: "Singleplayer", hint: "Play your saved worlds" },
  { id: "multiplayer", label: "Multiplayer", hint: "Join servers & friends" },
  { id: "mods", label: "Mods", hint: "Open the ClickGUI" },
  { id: "options", label: "Options", hint: "Tune your experience" },
  { id: "quit", label: "Quit", hint: "Close Goon Client" },
] as const;

export function MainMenu() {
  const setClickGui = useClient((s) => s.setClickGui);
  const profile = useClient((s) => s.profile);
  const setProfile = useClient((s) => s.setProfile);
  const mods = useClient((s) => s.mods);
  const activeCount = mods.filter((m) => m.enabled).length;

  const onSelect = (id: string) => {
    if (id === "mods") setClickGui(true);
  };

  return (
    <motion.div
      className="menu"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={fadeScale}
      data-testid="main-menu"
    >
      <Panorama />

      <header className="menu__topbar glass">
        <Logo size="sm" />
        <div className="menu__status">
          <span className="menu__status-dot" />
          <span>{activeCount} mods active</span>
          <span className="menu__sep">·</span>
          <span className="accent-text">Right-Shift</span>
          <span>ClickGUI</span>
        </div>
      </header>

      <div className="menu__body">
        <motion.div
          className="menu__hero"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={transition.slow}
        >
          <Logo size="lg" />
          <p className="menu__hero-sub">
            A premium Minecraft experience engineered for{" "}
            <span className="accent-text">speed</span>, built for the modern player.
          </p>

          <div className="menu__profiles">
            <span className="menu__profiles-label">Performance Profile</span>
            <div className="menu__profiles-row">
              {PERFORMANCE_PROFILES.map((p) => (
                <button
                  key={p.id}
                  className={`menu__profile ${profile === p.id ? "is-active" : ""}`}
                  onClick={() => setProfile(p.id)}
                  data-testid={`profile-${p.id}`}
                >
                  {p.id}
                </button>
              ))}
            </div>
            <p className="menu__profile-blurb">
              {PERFORMANCE_PROFILES.find((p) => p.id === profile)?.blurb}
            </p>
          </div>
        </motion.div>

        <motion.nav
          className="menu__panel glass"
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
        >
          {MENU_ITEMS.map((item) => (
            <motion.button
              key={item.id}
              className={`menu__item ${item.id === "quit" ? "menu__item--quit" : ""}`}
              variants={listItem}
              whileHover={{ x: 6 }}
              whileTap={{ scale: 0.98 }}
              transition={transition.fast}
              onClick={() => onSelect(item.id)}
              data-testid={`menu-${item.id}`}
            >
              <span className="menu__item-label">{item.label}</span>
              <span className="menu__item-hint">{item.hint}</span>
              <span className="menu__item-arrow">›</span>
            </motion.button>
          ))}
        </motion.nav>
      </div>

      <footer className="menu__footer">
        <span>Goon Client</span>
        <span className="menu__sep">·</span>
        <span>Press <b>H</b> to toggle HUD</span>
      </footer>
    </motion.div>
  );
}
