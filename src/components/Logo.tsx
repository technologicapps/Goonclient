import "./Logo.css";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  tagline?: boolean;
}

export function Logo({ size = "md", tagline = false }: LogoProps) {
  return (
    <div className={`gc-logo gc-logo--${size}`}>
      <div className="gc-logo__mark" aria-hidden>
        <span className="gc-logo__mark-g">G</span>
      </div>
      <div className="gc-logo__words">
        <div className="gc-logo__title">
          GOON<span className="gc-logo__accent">CLIENT</span>
        </div>
        {tagline && <div className="gc-logo__tagline">PERFORMANCE · POLISH · PLAY</div>}
      </div>
    </div>
  );
}
