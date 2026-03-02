import { useState } from "react";

const accentColor = "#a3e583";

export default function AnimatedCheckbox({ isChecked, onToggle }) {
  const [checked, setChecked] = useState(isChecked);
  const [hovered, setHovered] = useState(false);

  const isActive = checked || hovered;

  return (
    <div
      className="relative flex items-center justify-center w-[25px] h-[25px] cursor-pointer"
      onClick={() => {
        setChecked(!checked);
        onToggle();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Ripple pseudo-element replacement */}
      <div
        className="absolute rounded-full pointer-events-none transition-opacity duration-200"
        style={{
          top: -15,
          left: -15,
          width: 48,
          height: 48,
          background: "rgba(34, 50, 84, 0.08)",
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* SVG Checkbox */}
      <svg
        width="25"
        height="25"
        viewBox="0 0 18 18"
        className="relative z-10"
        style={{
          fill: "none",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          stroke: isActive ? accentColor : "#c8ccd4",
          strokeWidth: 1.5,
          transform: "translate3d(0,0,0)",
          transition: "stroke 0.2s ease",
        }}
      >
        <path
          d="M 1 9 L 1 9 c 0 -5 3 -8 8 -8 L 9 1 C 14 1 17 5 17 9 L 17 9 c 0 4 -4 8 -8 8 L 9 17 C 5 17 1 14 1 9 L 1 9 Z"
          style={{
            strokeDasharray: 60,
            strokeDashoffset: checked ? 60 : 0,
            transition: checked ? "stroke-dashoffset 0.3s linear" : "none",
          }}
        />
        <polyline
          points="1 9 7 14 15 4"
          style={{
            strokeDasharray: 22,
            strokeDashoffset: checked ? 42 : 66,
            transition: checked
              ? "stroke-dashoffset 0.2s linear 0.15s"
              : "none",
          }}
        />
      </svg>
    </div>
  );
}
