import { useState, useEffect } from "react";

const accentColor = "#2dd4bf";

export default function AnimatedCheckbox({ isChecked, onToggle }) {
  const [checked, setChecked] = useState(isChecked);
  const [hovered, setHovered] = useState(false);

  useEffect(() => { setChecked(isChecked); }, [isChecked]);

  const isActive = checked || hovered;

  return (
    <div
      className="relative flex items-center justify-center w-6 h-6 cursor-pointer"
      onClick={() => { setChecked(!checked); onToggle(); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="absolute rounded-full pointer-events-none transition-opacity duration-200"
        style={{ top: -12, left: -12, width: 48, height: 48, background: "rgba(45,212,191,0.07)", opacity: hovered ? 1 : 0 }}
      />
      <svg
        width="22" height="22" viewBox="0 0 18 18"
        className="relative z-10"
        style={{
          fill: "none", strokeLinecap: "round", strokeLinejoin: "round",
          stroke: isActive ? accentColor : "#374151",
          strokeWidth: 1.5, transition: "stroke 0.2s ease",
        }}
      >
        <path
          d="M 1 9 L 1 9 c 0 -5 3 -8 8 -8 L 9 1 C 14 1 17 5 17 9 L 17 9 c 0 4 -4 8 -8 8 L 9 17 C 5 17 1 14 1 9 L 1 9 Z"
          style={{ strokeDasharray: 60, strokeDashoffset: checked ? 60 : 0, transition: checked ? "stroke-dashoffset 0.3s linear" : "none" }}
        />
        <polyline
          points="1 9 7 14 15 4"
          style={{ strokeDasharray: 22, strokeDashoffset: checked ? 42 : 66, transition: checked ? "stroke-dashoffset 0.2s linear 0.15s" : "none" }}
        />
      </svg>
    </div>
  );
}