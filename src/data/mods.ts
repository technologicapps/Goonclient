export type ModCategory =
  | "Combat"
  | "Movement"
  | "Render"
  | "Player"
  | "Misc"
  | "HUD";

export interface ModSetting {
  id: string;
  label: string;
  type: "toggle" | "slider" | "select";
  value: number | boolean | string;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
  unit?: string;
}

export interface ModDefinition {
  id: string;
  name: string;
  category: ModCategory;
  description: string;
  enabled: boolean;
  settings?: ModSetting[];
}

export const CATEGORIES: ModCategory[] = [
  "Combat",
  "Movement",
  "Render",
  "Player",
  "Misc",
  "HUD",
];

export const MODS: ModDefinition[] = [
  {
    id: "keystrokes",
    name: "Keystrokes",
    category: "HUD",
    description: "Premium glass keystroke display with press animations.",
    enabled: true,
    settings: [
      { id: "showSpace", label: "Show Spacebar", type: "toggle", value: true },
      { id: "showMouse", label: "Show Mouse Buttons", type: "toggle", value: true },
      { id: "scale", label: "Scale", type: "slider", value: 100, min: 60, max: 160, step: 5, unit: "%" },
    ],
  },
  {
    id: "cps",
    name: "CPS",
    category: "HUD",
    description: "Real-time clicks-per-second counter for both mouse buttons.",
    enabled: true,
    settings: [
      { id: "average", label: "Show Average", type: "toggle", value: true },
    ],
  },
  {
    id: "combo",
    name: "Combo Counter",
    category: "Combat",
    description: "Tracks consecutive hits landed on a target.",
    enabled: true,
  },
  {
    id: "reach",
    name: "Reach Display",
    category: "Combat",
    description: "Shows the distance of your last successful attack.",
    enabled: true,
  },
  {
    id: "hitcolor",
    name: "Hit Color",
    category: "Combat",
    description: "Recolor the entity hurt flash for cleaner visibility.",
    enabled: false,
    settings: [
      { id: "color", label: "Color", type: "select", value: "Crimson", options: ["Crimson", "White", "Cyan", "Purple"] },
    ],
  },
  {
    id: "armor",
    name: "Armor Status",
    category: "HUD",
    description: "Displays equipped armor and durability with item icons.",
    enabled: true,
  },
  {
    id: "fullbright",
    name: "Fullbright",
    category: "Render",
    description: "Maximum brightness without touching your gamma settings.",
    enabled: false,
  },
  {
    id: "freelook",
    name: "Freelook",
    category: "Render",
    description: "Detach the camera to look around without turning.",
    enabled: false,
  },
  {
    id: "zoom",
    name: "Zoom",
    category: "Render",
    description: "Smooth, configurable scope-style zoom on a hotkey.",
    enabled: true,
    settings: [
      { id: "smooth", label: "Smooth Zoom", type: "toggle", value: true },
      { id: "level", label: "Zoom Level", type: "slider", value: 4, min: 2, max: 10, step: 1, unit: "x" },
    ],
  },
  {
    id: "waypoints",
    name: "Waypoints",
    category: "Render",
    description: "Place and navigate to custom world markers.",
    enabled: false,
  },
  {
    id: "motionblur",
    name: "Motion Blur",
    category: "Render",
    description: "Subtle frame blending for a cinematic feel.",
    enabled: false,
    settings: [
      { id: "amount", label: "Amount", type: "slider", value: 35, min: 0, max: 100, step: 5, unit: "%" },
    ],
  },
  {
    id: "bettersky",
    name: "Better Sky",
    category: "Render",
    description: "Enhanced sky gradients, stars and horizon blending.",
    enabled: false,
  },
  {
    id: "crosshair",
    name: "Custom Crosshair",
    category: "HUD",
    description: "Fully customizable crosshair shapes and colors.",
    enabled: false,
  },
  {
    id: "itemphysics",
    name: "Item Physics",
    category: "Render",
    description: "Dropped items rest and tumble with real physics.",
    enabled: false,
  },
  {
    id: "coords",
    name: "Coordinates",
    category: "HUD",
    description: "Live XYZ position with biome and facing direction.",
    enabled: true,
  },
  {
    id: "potions",
    name: "Potion Effects",
    category: "HUD",
    description: "Clean potion effect tray with remaining duration.",
    enabled: true,
  },
  {
    id: "fps",
    name: "FPS",
    category: "HUD",
    description: "High-precision frame rate counter.",
    enabled: true,
  },
  {
    id: "richpresence",
    name: "Rich Presence",
    category: "Misc",
    description: "Show your session status on Discord.",
    enabled: true,
  },
  {
    id: "friends",
    name: "Friends System",
    category: "Misc",
    description: "Add friends, see who's online and join their games.",
    enabled: false,
  },
  {
    id: "togglesprint",
    name: "Toggle Sprint",
    category: "Movement",
    description: "Keep sprinting without holding the key.",
    enabled: true,
  },
  {
    id: "sprintfov",
    name: "Sprint FOV",
    category: "Movement",
    description: "Control the FOV change when sprinting.",
    enabled: false,
    settings: [
      { id: "intensity", label: "Intensity", type: "slider", value: 50, min: 0, max: 100, step: 5, unit: "%" },
    ],
  },
];

export type PerformanceProfile = "Maximum FPS" | "Balanced" | "High Quality";

export interface ProfileSpec {
  id: PerformanceProfile;
  blurb: string;
  features: string[];
}

export const PERFORMANCE_PROFILES: ProfileSpec[] = [
  {
    id: "Maximum FPS",
    blurb: "Strip everything non-essential for the highest possible frame rate.",
    features: [
      "Aggressive entity & particle culling",
      "Reduced render distance",
      "Disabled motion blur & fancy sky",
      "Lean memory footprint",
    ],
  },
  {
    id: "Balanced",
    blurb: "The sweet spot between visual quality and performance.",
    features: [
      "Smart entity culling",
      "Optimized chunk rendering",
      "Selective particles",
      "Adaptive memory tuning",
    ],
  },
  {
    id: "High Quality",
    blurb: "Maximum fidelity for cinematic screenshots and content.",
    features: [
      "Full render distance",
      "Motion blur & better sky on",
      "All particles enabled",
      "Higher memory allocation",
    ],
  },
];
