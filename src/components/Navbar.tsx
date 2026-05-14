import { motion } from "framer-motion";
import { LogOut, Zap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useAccent } from "@/context/AccentContext";
import type { AccentColor } from "@/types/spotify";
import { cn } from "@/utils/cn";

const ACCENT_OPTIONS: { color: AccentColor; hex: string; label: string }[] = [
  { color: "neon", hex: "#4D7CFE", label: "BLUE" },
  { color: "purple", hex: "#A855F7", label: "PURPLE" },
  { color: "acid", hex: "#FACC15", label: "ACID" },
];

export function Navbar({ isPortfolio = false }: { isPortfolio?: boolean }) {
  const { logout, isAuthenticated } = useAuth();
  const { accent, setAccent, accentHex } = useAccent();

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b-3 border-white bg-[#0A0A0F]/80 backdrop-blur-md"
      style={{ boxShadow: `0 3px 0px ${accentHex}` }}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="border-2 border-white p-1.5"
            style={{ boxShadow: `2px 2px 0px ${accentHex}` }}
          >
            <Zap
              className="w-5 h-5"
              style={{ color: accentHex }}
              fill={accentHex}
            />
          </div>
          <div className="flex items-baseline gap-2">
            <span
              className="font-mono font-black text-lg uppercase tracking-tight"
              style={{ color: accentHex }}
            >
              ZENNRCH
            </span>
            <span className="hidden sm:inline font-mono text-white/30 text-[10px] font-black uppercase tracking-widest">
              // {isPortfolio ? "PORTFOLIO" : "DASHBOARD"}
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        {isPortfolio && (
          <nav className="hidden md:flex items-center gap-8">
            <NavLink label="ABOUT" href="#" />
            <NavLink label="WORKS" href="#" />
            <NavLink label="CONNECT" href="#" />
            {isAuthenticated && (
              <a 
                href="/dashboard" 
                className="font-mono text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors"
              >
                [SPOTIFY]
              </a>
            )}
          </nav>
        )}

        <div className="flex items-center gap-4">
          {/* Accent Color Toggle */}
          <div className="flex items-center gap-1 border-2 border-white/20 p-1 bg-void">
            {ACCENT_OPTIONS.map(({ color, hex, label }) => (
              <button
                key={color}
                onClick={() => setAccent(color)}
                title={label}
                className={cn(
                  "w-5 h-5 border-2 transition-all duration-150",
                  accent === color
                    ? "border-white scale-110"
                    : "border-transparent opacity-50 hover:opacity-80"
                )}
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>

          {/* Conditional Buttons */}
          {isAuthenticated ? (
            <motion.button
              onClick={logout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 border-2 border-white font-mono text-[10px] font-black uppercase tracking-widest px-3 py-1.5 text-white hover:bg-white hover:text-black transition-all duration-150"
              style={{ boxShadow: `2px 2px 0px ${accentHex}` }}
            >
              <LogOut className="w-3 h-3" />
              <span className="hidden sm:inline">LOGOUT</span>
            </motion.button>
          ) : !isPortfolio ? (
            <button 
              className="font-mono text-[10px] font-black uppercase tracking-widest border-2 border-white px-3 py-1.5"
              onClick={() => window.location.href = '/'}
            >
              BACK →
            </button>
          ) : null}
        </div>
      </div>
    </motion.header>
  );
}

function NavLink({ label, href }: { label: string; href: string }) {
  return (
    <a 
      href={href} 
      className="font-mono text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors relative group"
    >
      {label}
      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300" />
    </a>
  );
}
