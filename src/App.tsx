import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useClient } from "./state/store";
import { LoadingScreen } from "./components/LoadingScreen";
import { MainMenu } from "./components/MainMenu";
import { HUD } from "./components/hud/HUD";
import { ClickGui } from "./components/clickgui/ClickGui";
import "./App.css";

export function App() {
  const screen = useClient((s) => s.screen);
  const toggleClickGui = useClient((s) => s.toggleClickGui);
  const toggleHud = useClient((s) => s.toggleHud);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (screen !== "menu") return;
      // Right Shift opens the ClickGUI, just like the in-game binding.
      if (e.key === "Shift" && e.location === KeyboardEvent.DOM_KEY_LOCATION_RIGHT) {
        toggleClickGui();
      }
      if (e.key.toLowerCase() === "h" && !e.repeat) {
        toggleHud();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screen, toggleClickGui, toggleHud]);

  return (
    <div className="app-root">
      <AnimatePresence mode="wait">
        {screen === "loading" ? (
          <LoadingScreen key="loading" />
        ) : (
          <MainMenu key="menu" />
        )}
      </AnimatePresence>

      {screen === "menu" && <HUD />}
      <ClickGui />
    </div>
  );
}
