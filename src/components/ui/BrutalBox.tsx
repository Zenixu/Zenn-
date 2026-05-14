import React from "react";
import { cn } from "@/utils/cn";

interface BrutalBoxProps {
  children: React.ReactNode;
  className?: string;
  shadowColor?: "white" | "neon" | "purple" | "acid" | "danger" | "none";
  borderColor?: "white" | "neon" | "purple" | "acid" | "danger";
  borderWidth?: "2" | "3" | "4" | "5";
  onClick?: () => void;
  style?: React.CSSProperties;
}

const shadowMap = {
  white: "shadow-brutal",
  neon: "shadow-brutal-neon",
  purple: "shadow-brutal-purple",
  acid: "shadow-brutal-acid",
  danger: "shadow-brutal-danger",
  none: "",
};

const borderColorMap = {
  white: "border-white",
  neon: "border-[#4D7CFE]",
  purple: "border-[#A855F7]",
  acid: "border-[#FACC15]",
  danger: "border-[#EF4444]",
};

export function BrutalBox({
  children,
  className,
  shadowColor = "white",
  borderColor = "white",
  borderWidth = "3",
  onClick,
  style,
}: BrutalBoxProps) {
  return (
    <div
      className={cn(
        "relative bg-[#0D0D1A]",
        `border-${borderWidth}`,
        borderColorMap[borderColor],
        shadowMap[shadowColor],
        className
      )}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
}
