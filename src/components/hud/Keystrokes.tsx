import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { transition } from "../../lib/motion";
import "./Keystrokes.css";

type KeyId = "W" | "A" | "S" | "D" | "SPACE" | "LMB" | "RMB";

const KEY_BINDINGS: Record<string, KeyId> = {
  w: "W",
  a: "A",
  s: "S",
  d: "D",
  " ": "SPACE",
};

export function Keystrokes() {
  const [pressed, setPressed] = useState<Record<KeyId, boolean>>({
    W: false,
    A: false,
    S: false,
    D: false,
    SPACE: false,
    LMB: false,
    RMB: false,
  });

  useEffect(() => {
    const setKey = (id: KeyId, value: boolean) =>
      setPressed((p) => (p[id] === value ? p : { ...p, [id]: value }));

    const onDown = (e: KeyboardEvent) => {
      const id = KEY_BINDINGS[e.key.toLowerCase()];
      if (id) setKey(id, true);
    };
    const onUp = (e: KeyboardEvent) => {
      const id = KEY_BINDINGS[e.key.toLowerCase()];
      if (id) setKey(id, false);
    };
    const onMouseDown = (e: MouseEvent) => {
      if (e.button === 0) setKey("LMB", true);
      if (e.button === 2) setKey("RMB", true);
    };
    const onMouseUp = (e: MouseEvent) => {
      if (e.button === 0) setKey("LMB", false);
      if (e.button === 2) setKey("RMB", false);
    };

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  const Key = ({ id, label, wide }: { id: KeyId; label: string; wide?: boolean }) => (
    <motion.div
      className={`keystroke ${wide ? "keystroke--wide" : ""} ${pressed[id] ? "is-pressed" : ""}`}
      animate={{ scale: pressed[id] ? 0.9 : 1 }}
      transition={transition.fast}
      data-testid={`key-${id}`}
    >
      {label}
    </motion.div>
  );

  return (
    <div className="keystrokes" data-testid="keystrokes">
      <div className="keystrokes__row">
        <Key id="W" label="W" />
      </div>
      <div className="keystrokes__row">
        <Key id="A" label="A" />
        <Key id="S" label="S" />
        <Key id="D" label="D" />
      </div>
      <div className="keystrokes__row">
        <Key id="LMB" label="LMB" wide />
        <Key id="RMB" label="RMB" wide />
      </div>
      <div className="keystrokes__row">
        <Key id="SPACE" label="␣" wide />
      </div>
    </div>
  );
}
