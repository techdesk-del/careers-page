"use client";

import Link from "next/link";

interface UrbanGaonLogoProps {
  theme?: "light" | "dark"; // "light" = white text for dark hero, "dark" = dark text for footer/navbar
  height?: number;
  className?: string;
}

export default function UrbanGaonLogo({
  theme = "light",
  height = 42,
  className = "",
}: UrbanGaonLogoProps) {
  const isLight = theme === "light";
  const textColor = isLight ? "#ffffff" : "#1e293b";
  const subColor = isLight ? "rgba(255, 255, 255, 0.88)" : "#475569";
  const regColor = isLight ? "rgba(255, 255, 255, 0.8)" : "#64748b";

  return (
    <Link
      href="/"
      className={`ug-brand-logo ${className}`}
      aria-label="UrbanGaon Home"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "12px",
        textDecoration: "none",
        background: "transparent",
        userSelect: "none",
      }}
    >
      {/* Exact Vector Blue Circle + Rounded House Icon */}
      <svg
        width={height}
        height={height}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, overflow: "visible" }}
        aria-hidden="true"
      >
        {/* Blue Circle */}
        <circle cx="50" cy="50" r="50" fill="#3286E6" />

        {/* Rounded House with Arched Doorway */}
        <path
          d="M 50 19
             C 51.5 19 53 19.8 54.2 21
             L 76.5 40.5
             C 78.5 42.2 78.8 45.2 77.1 47.2
             C 75.4 49.2 72.4 49.5 70.4 47.8
             L 69 46.5
             L 69 73
             C 69 77.4 65.4 81 61 81
             L 57 81
             L 57 60
             C 57 56.1 53.9 53 50 53
             C 46.1 53 43 56.1 43 60
             L 43 81
             L 39 81
             C 34.6 81 31 77.4 31 73
             L 31 46.5
             L 29.6 47.8
             C 27.6 49.5 24.6 49.2 22.9 47.2
             C 21.2 45.2 21.5 42.2 23.5 40.5
             L 45.8 21
             C 47 19.8 48.5 19 50 19 Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Typography: UrbanGaon + ® + a perfect balance */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          lineHeight: 1.08,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            fontFamily: "system-ui, -apple-system, 'Inter', 'Segoe UI', Roboto, sans-serif",
            fontWeight: 800,
            fontSize: `${Math.round(height * 0.58)}px`,
            color: textColor,
            letterSpacing: "-0.5px",
          }}
        >
          <span>UrbanGaon</span>
          <sup
            style={{
              fontSize: `${Math.round(height * 0.22)}px`,
              fontWeight: 700,
              marginLeft: "2px",
              marginTop: "2px",
              color: regColor,
            }}
          >
            ®
          </sup>
        </div>
        <span
          style={{
            fontFamily: "system-ui, -apple-system, 'Inter', 'Segoe UI', Roboto, sans-serif",
            fontSize: `${Math.round(height * 0.26)}px`,
            fontWeight: 600,
            color: subColor,
            letterSpacing: "0.2px",
            marginTop: "1px",
          }}
        >
          a perfect balance
        </span>
      </div>
    </Link>
  );
}
