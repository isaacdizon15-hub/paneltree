"use client";

import React from "react";

interface UniversePlanetProps {
  slug: string;
  label: string;
  selected: boolean;
  onClick: () => void;
}

const PLANET_META: Record<
  string,
  { earthCode: string; styleTag: string; ringColor: string }
> = {
  "spider-man-secret-wars": {
    earthCode: "Earth-616 / 1610",
    styleTag: "Comic Halftone",
    ringColor: "#fb7185",
  },
  "dc-batman-multiverse": {
    earthCode: "Prime / Absolute",
    styleTag: "Gotham Noir",
    ringColor: "#60a5fa",
  },
  "jujutsu-kaisen": {
    earthCode: "Cursed Earth",
    styleTag: "Shonen Ink",
    ringColor: "#34d399",
  },
  "chainsaw-man-fujimoto": {
    earthCode: "Devil Earth",
    styleTag: "Pulp Manga",
    ringColor: "#f87171",
  },
};

function PlanetGlobeSvg({ slug }: { slug: string }) {
  if (slug === "spider-man-secret-wars") {
    // Comic Halftone / Spider-Verse Pop-Art Earth
    return (
      <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
        <defs>
          <radialGradient id="sm-ocean" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="70%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
          <pattern id="sm-halftone" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#e11d48" opacity="0.85" />
          </pattern>
          <clipPath id="sm-clip">
            <circle cx="32" cy="32" r="24" />
          </clipPath>
        </defs>
        {/* Chromatic Spider-Verse offset rings */}
        <circle cx="30.5" cy="32" r="24.5" fill="none" stroke="#06b6d4" strokeWidth="1.2" opacity="0.7" />
        <circle cx="33.5" cy="32" r="24.5" fill="none" stroke="#e11d48" strokeWidth="1.2" opacity="0.7" />
        <g clipPath="url(#sm-clip)">
          <circle cx="32" cy="32" r="24" fill="url(#sm-ocean)" />
          {/* Bold ink continents filled with Ben-Day halftone */}
          <path
            d="M14,20 Q22,14 29,21 T27,36 Q20,42 15,34 Z"
            fill="url(#sm-halftone)"
            stroke="#f8fafc"
            strokeWidth="1.4"
          />
          <path
            d="M35,16 Q46,18 50,28 T42,44 Q34,40 36,28 Z"
            fill="url(#sm-halftone)"
            stroke="#f8fafc"
            strokeWidth="1.4"
          />
          <path
            d="M22,46 Q30,43 36,52 L20,54 Z"
            fill="url(#sm-halftone)"
            stroke="#f8fafc"
            strokeWidth="1.2"
          />
          {/* Comic shine highlight */}
          <path d="M18,16 A16,16 0 0,1 32,11" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        </g>
        <circle cx="32" cy="32" r="24" fill="none" stroke="#f8fafc" strokeWidth="1.5" />
      </svg>
    );
  }

  if (slug === "dc-batman-multiverse") {
    // Gotham Noir Chiaroscuro Earth with amber city-lights
    return (
      <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
        <defs>
          <radialGradient id="dc-ocean" cx="28%" cy="28%" r="75%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
          <clipPath id="dc-clip">
            <circle cx="32" cy="32" r="24" />
          </clipPath>
        </defs>
        <g clipPath="url(#dc-clip)">
          <circle cx="32" cy="32" r="24" fill="url(#dc-ocean)" />
          {/* Dark angular noir landmasses */}
          <path d="M12,24 L24,18 L30,27 L24,40 L14,35 Z" fill="#1e293b" stroke="#60a5fa" strokeWidth="0.9" opacity="0.9" />
          <path d="M35,14 L50,20 L48,38 L37,42 L33,28 Z" fill="#0f172a" stroke="#475569" strokeWidth="0.9" />
          {/* Harsh noir shadow terminator */}
          <path d="M34,8 A24,24 0 0,1 34,56 A18,24 0 0,0 34,8 Z" fill="#020617" opacity="0.7" />
          {/* Amber Gotham city lights on the night side */}
          <circle cx="40" cy="26" r="1.4" fill="#fbbf24" />
          <circle cx="44" cy="29" r="1" fill="#f59e0b" />
          <circle cx="38" cy="33" r="1.2" fill="#fbbf24" />
          <circle cx="43" cy="36" r="0.9" fill="#fde68a" />
          <circle cx="22" cy="25" r="1" fill="#60a5fa" opacity="0.7" />
        </g>
        <circle cx="32" cy="32" r="24" fill="none" stroke="#60a5fa" strokeWidth="1.4" opacity="0.75" />
      </svg>
    );
  }

  if (slug === "jujutsu-kaisen") {
    // Shonen Ink-Wash & Screentone Earth with Cursed Energy aura
    return (
      <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
        <defs>
          <radialGradient id="jjk-ocean" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#134e4a" />
            <stop offset="65%" stopColor="#090d12" />
            <stop offset="100%" stopColor="#030712" />
          </radialGradient>
          <pattern id="jjk-tone" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="4" stroke="#f3f1ec" strokeWidth="1.1" opacity="0.75" />
          </pattern>
          <clipPath id="jjk-clip">
            <circle cx="32" cy="32" r="24" />
          </clipPath>
        </defs>
        {/* Cursed energy outer brush ring */}
        <circle cx="32" cy="32" r="26.5" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="10 4 3 4" opacity="0.75" />
        <g clipPath="url(#jjk-clip)">
          <circle cx="32" cy="32" r="24" fill="url(#jjk-ocean)" />
          {/* Screentone manga continents */}
          <path d="M13,22 Q24,12 31,22 T25,39 Q15,40 13,22 Z" fill="url(#jjk-tone)" stroke="#f3f1ec" strokeWidth="1.3" />
          <path d="M34,19 Q46,16 51,29 T39,45 Q33,36 34,19 Z" fill="url(#jjk-tone)" stroke="#f3f1ec" strokeWidth="1.3" />
          {/* Brush-stroke cursed energy slash */}
          <path d="M12,42 Q30,28 52,20" fill="none" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
        </g>
        <circle cx="32" cy="32" r="24" fill="none" stroke="#34d399" strokeWidth="1.4" opacity="0.8" />
      </svg>
    );
  }

  // Chainsaw Man — Raw Pulp Manga / Crimson & Crosshatch Earth
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
      <defs>
        <radialGradient id="csm-ocean" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="65%" stopColor="#450a0a" />
          <stop offset="100%" stopColor="#09090b" />
        </radialGradient>
        <pattern id="csm-hatch" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0,5 L5,0 M-1,1 L1,-1 M4,6 L6,4" stroke="#09090b" strokeWidth="1.1" />
        </pattern>
        <clipPath id="csm-clip">
          <circle cx="32" cy="32" r="24" />
        </clipPath>
      </defs>
      <g clipPath="url(#csm-clip)">
        <circle cx="32" cy="32" r="24" fill="url(#csm-ocean)" />
        {/* High-contrast newsprint continents with raw ink crosshatch */}
        <path d="M14,20 L27,15 L31,28 L23,41 L13,33 Z" fill="#f3f1ec" stroke="#09090b" strokeWidth="1.6" />
        <path d="M14,20 L27,15 L31,28 L23,41 L13,33 Z" fill="url(#csm-hatch)" opacity="0.35" />
        <path d="M36,18 L50,23 L47,42 L35,38 Z" fill="#f3f1ec" stroke="#09090b" strokeWidth="1.6" />
        <path d="M36,18 L50,23 L47,42 L35,38 Z" fill="url(#csm-hatch)" opacity="0.35" />
        {/* Rip-cord / sawtooth equator */}
        <path d="M9,32 L55,32" fill="none" stroke="#f87171" strokeWidth="1.4" strokeDasharray="3 3" />
      </g>
      <circle cx="32" cy="32" r="24" fill="none" stroke="#f87171" strokeWidth="1.5" opacity="0.85" />
    </svg>
  );
}

export function UniversePlanet({
  slug,
  label,
  selected,
  onClick,
}: UniversePlanetProps) {
  const meta = PLANET_META[slug] ?? {
    earthCode: "Custom Earth",
    styleTag: "Custom",
    ringColor: "#94a3b8",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex items-center gap-2.5 rounded-xl border px-2.5 py-1.5 text-left transition-all duration-150 ${
        selected
          ? "border-[#475569] bg-[#161e2e] shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
          : "border-[#1e2638] bg-[#090c14]/70 opacity-75 hover:border-[#334155] hover:opacity-100"
      }`}
    >
      <div
        className={`relative flex items-center justify-center rounded-full transition-transform duration-200 ${
          selected ? "scale-105" : "group-hover:scale-105"
        }`}
      >
        <PlanetGlobeSvg slug={slug} />
      </div>

      <div className="min-w-0 pr-1">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-xs font-bold text-[#f3f1ec]">
            {label}
          </span>
        </div>
        <div className="font-mono text-[10px] text-[#8b91a0]">
          {meta.earthCode}
        </div>
        <div
          className="font-mono text-[9px] uppercase tracking-wider"
          style={{ color: meta.ringColor }}
        >
          {meta.styleTag}
        </div>
      </div>
    </button>
  );
}
