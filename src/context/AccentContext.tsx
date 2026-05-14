import React, { createContext, useContext, useState } from "react";
import type { AccentColor } from "@/types/spotify";

interface AccentState {
  accent: AccentColor;
  setAccent: (color: AccentColor) => void;
  accentClass: string;
  accentHex: string;
  shadowClass: string;
  borderClass: string;
  textClass: string;
  bgClass: string;
}

const AccentContext = createContext<AccentState | null>(null);

const accentMap: Record<
  AccentColor,
  {
    hex: string;
    shadow: string;
    border: string;
    text: string;
    bg: string;
  }
> = {
  neon: {
    hex: "#4D7CFE",
    shadow: "shadow-brutal-neon",
    border: "border-[#4D7CFE]",
    text: "text-[#4D7CFE]",
    bg: "bg-[#4D7CFE]",
  },
  purple: {
    hex: "#A855F7",
    shadow: "shadow-brutal-purple",
    border: "border-[#A855F7]",
    text: "text-[#A855F7]",
    bg: "bg-[#A855F7]",
  },
  acid: {
    hex: "#FACC15",
    shadow: "shadow-brutal-acid",
    border: "border-[#FACC15]",
    text: "text-[#FACC15]",
    bg: "bg-[#FACC15]",
  },
};

export function AccentProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = useState<AccentColor>("neon");

  const setAccent = (color: AccentColor) => setAccentState(color);
  const map = accentMap[accent];

  return (
    <AccentContext.Provider
      value={{
        accent,
        setAccent,
        accentClass: map.text,
        accentHex: map.hex,
        shadowClass: map.shadow,
        borderClass: map.border,
        textClass: map.text,
        bgClass: map.bg,
      }}
    >
      {children}
    </AccentContext.Provider>
  );
}

export function useAccent(): AccentState {
  const ctx = useContext(AccentContext);
  if (!ctx) throw new Error("useAccent must be used within AccentProvider");
  return ctx;
}
