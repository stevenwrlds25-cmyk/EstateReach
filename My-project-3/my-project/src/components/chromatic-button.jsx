
import React from "react";
import "./chromatic-button.css";

export function ChromaticButton({
  children = "Get started",
  color = "#b126ff",
  colorMode = "spectrum",
  speed = 0.7,
  paused = false,
  phase = 0,
  feather = 100,
  projectionScale = 174.7,
  intensity = 1.4,
  grain = 0.105,
  seed = 7,
  borderRadius = 50,
  hoverEffect = "brighten",
  entrance = "blur-up",
  entranceSpeed = 1,
  entranceBlur = 10,
  entranceDistance = 20,
  entranceScale = 0.65,
  onClick,
  ...props
}) {
  return (
    <button
      className={`chromatic-button ${paused ? "paused" : ""}`}
      onClick={onClick}
      style={{
        "--color": color,
        "--speed": `${speed}s`,
        "--radius": `${borderRadius}px`,
        "--entrance-speed": `${entranceSpeed}s`,
        "--entrance-blur": `${entranceBlur}px`,
        "--entrance-distance": `${entranceDistance}px`,
        "--entrance-scale": entranceScale,
        "--phase": `${phase}deg`,
        "--feather": `${feather}%`,
        "--projection": `${projectionScale}%`,
        "--intensity": intensity,
        "--grain": grain,
        "--seed": seed,
        "--color-mode": colorMode,
      }}
      data-hover={hoverEffect}
      data-entrance={entrance}
      {...props}
    >
      <span className="chromatic-button-content">
        {children}
      </span>
    </button>
  );
}

export default ChromaticButton;
