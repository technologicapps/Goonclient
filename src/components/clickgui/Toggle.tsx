import { motion } from "framer-motion";
import { transition } from "../../lib/motion";
import "./Toggle.css";

interface ToggleProps {
  checked: boolean;
  onChange: () => void;
  testId?: string;
}

export function Toggle({ checked, onChange, testId }: ToggleProps) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      className={`toggle ${checked ? "is-on" : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        onChange();
      }}
      data-testid={testId}
    >
      <motion.span
        className="toggle__knob"
        layout
        transition={transition.base}
      />
    </button>
  );
}
