import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useClient } from "../../state/store";
import { CATEGORIES, type ModCategory } from "../../data/mods";
import { fade, fadeScale, listItem, staggerChildren, transition } from "../../lib/motion";
import { Toggle } from "./Toggle";
import { ModSettings } from "./ModSettings";
import "./ClickGui.css";

export function ClickGui() {
  const open = useClient((s) => s.clickGuiOpen);
  const setClickGui = useClient((s) => s.setClickGui);
  const mods = useClient((s) => s.mods);
  const toggleMod = useClient((s) => s.toggleMod);

  const [category, setCategory] = useState<ModCategory>("Combat");
  const [query, setQuery] = useState("");
  const [selectedMod, setSelectedMod] = useState<string | null>(null);

  const visibleMods = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mods.filter((m) => {
      const matchesCategory = q ? true : m.category === category;
      const matchesQuery =
        !q || m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [mods, category, query]);

  const active = selectedMod
    ? mods.find((m) => m.id === selectedMod) ?? null
    : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="clickgui"
          variants={fade}
          initial="hidden"
          animate="visible"
          exit="exit"
          data-testid="clickgui"
        >
          <div className="clickgui__backdrop" onClick={() => setClickGui(false)} />

          <motion.div
            className="clickgui__window glass"
            variants={fadeScale}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <header className="clickgui__header">
              <div className="clickgui__brand">
                <span className="clickgui__brand-dot" />
                <span className="clickgui__brand-name">
                  GOON<span className="accent-text">CLIENT</span>
                </span>
                <span className="clickgui__brand-sub">ClickGUI</span>
              </div>

              <div className="clickgui__search">
                <span className="clickgui__search-icon">⌕</span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search modules…"
                  className="clickgui__search-input"
                  data-testid="clickgui-search"
                />
              </div>

              <button
                className="clickgui__close"
                onClick={() => setClickGui(false)}
                data-testid="clickgui-close"
                aria-label="Close ClickGUI"
              >
                ✕
              </button>
            </header>

            <div className="clickgui__body">
              {/* Left sidebar */}
              <aside className="clickgui__sidebar">
                {CATEGORIES.map((c) => {
                  const count = mods.filter((m) => m.category === c && m.enabled).length;
                  return (
                    <button
                      key={c}
                      className={`clickgui__cat ${category === c && !query ? "is-active" : ""}`}
                      onClick={() => {
                        setCategory(c);
                        setQuery("");
                      }}
                      data-testid={`cat-${c}`}
                    >
                      <span>{c}</span>
                      {count > 0 && <span className="clickgui__cat-count">{count}</span>}
                    </button>
                  );
                })}
              </aside>

              {/* Center module cards */}
              <motion.section
                className="clickgui__cards"
                variants={staggerChildren}
                initial="hidden"
                animate="visible"
                key={query || category}
              >
                {visibleMods.length === 0 && (
                  <div className="clickgui__empty">No modules found.</div>
                )}
                {visibleMods.map((m) => (
                  <motion.article
                    key={m.id}
                    className={`mod-card ${m.enabled ? "is-on" : ""} ${selectedMod === m.id ? "is-selected" : ""}`}
                    variants={listItem}
                    whileHover={{ y: -3 }}
                    transition={transition.fast}
                    onClick={() => setSelectedMod(m.id)}
                    data-testid={`mod-${m.id}`}
                  >
                    <div className="mod-card__head">
                      <h3 className="mod-card__name">{m.name}</h3>
                      <Toggle
                        checked={m.enabled}
                        onChange={() => toggleMod(m.id)}
                        testId={`toggle-${m.id}`}
                      />
                    </div>
                    <p className="mod-card__desc">{m.description}</p>
                    <div className="mod-card__foot">
                      <span className="mod-card__tag">{m.category}</span>
                      {m.settings && (
                        <span className="mod-card__settings">
                          {m.settings.length} settings ›
                        </span>
                      )}
                    </div>
                  </motion.article>
                ))}
              </motion.section>

              {/* Right settings */}
              <aside className="clickgui__settings">
                <AnimatePresence mode="wait">
                  {active ? (
                    <motion.div
                      key={active.id}
                      variants={fadeScale}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      <ModSettings mod={active} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      className="clickgui__settings-empty"
                      variants={fade}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      <span className="clickgui__settings-icon">⚙</span>
                      <p>Select a module to configure its settings.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </aside>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
