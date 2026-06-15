import { useClient } from "../../state/store";
import type { ModDefinition } from "../../data/mods";
import { Toggle } from "./Toggle";
import "./ModSettings.css";

export function ModSettings({ mod }: { mod: ModDefinition }) {
  const setModSetting = useClient((s) => s.setModSetting);
  const toggleMod = useClient((s) => s.toggleMod);

  return (
    <div className="mod-settings" data-testid="mod-settings">
      <div className="mod-settings__head">
        <div>
          <h3 className="mod-settings__name">{mod.name}</h3>
          <span className="mod-settings__cat">{mod.category}</span>
        </div>
        <Toggle checked={mod.enabled} onChange={() => toggleMod(mod.id)} />
      </div>
      <p className="mod-settings__desc">{mod.description}</p>

      <div className="mod-settings__divider" />

      {mod.settings && mod.settings.length > 0 ? (
        <div className="mod-settings__list">
          {mod.settings.map((s) => (
            <div className="mod-setting" key={s.id}>
              <div className="mod-setting__top">
                <span className="mod-setting__label">{s.label}</span>
                {s.type === "slider" && (
                  <span className="mod-setting__value mono-num">
                    {s.value}
                    {s.unit ?? ""}
                  </span>
                )}
              </div>

              {s.type === "toggle" && (
                <Toggle
                  checked={Boolean(s.value)}
                  onChange={() => setModSetting(mod.id, s.id, !s.value)}
                />
              )}

              {s.type === "slider" && (
                <input
                  type="range"
                  className="mod-setting__slider"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={Number(s.value)}
                  onChange={(e) =>
                    setModSetting(mod.id, s.id, Number(e.target.value))
                  }
                  data-testid={`setting-${mod.id}-${s.id}`}
                />
              )}

              {s.type === "select" && (
                <div className="mod-setting__options">
                  {s.options?.map((opt) => (
                    <button
                      key={opt}
                      className={`mod-setting__opt ${s.value === opt ? "is-active" : ""}`}
                      onClick={() => setModSetting(mod.id, s.id, opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="mod-settings__none">
          This module has no additional settings.
        </p>
      )}
    </div>
  );
}
