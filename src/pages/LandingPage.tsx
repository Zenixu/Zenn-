import { useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Zap, Music2, Radio, BarChart2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useAccent } from "@/context/AccentContext";
import type { AccentColor } from "@/types/spotify";
import { cn } from "@/utils/cn";

const ACCENT_OPTIONS: { color: AccentColor; hex: string; label: string }[] = [
  { color: "neon", hex: "#4D7CFE", label: "NEON BLUE" },
  { color: "purple", hex: "#A855F7", label: "ELECTRIC PURPLE" },
  { color: "acid", hex: "#FACC15", label: "ACID YELLOW" },
];

const FEATURE_ITEMS = [
  { icon: <Music2 className="w-5 h-5" />, text: "YOUR PLAYLISTS" },
  { icon: <Radio className="w-5 h-5" />, text: "RECENT TRACKS" },
  { icon: <BarChart2 className="w-5 h-5" />, text: "USER PROFILE" },
];

export function LandingPage() {
  const { login, isLoading, error } = useAuth();
  const { accentHex, setAccent, accent } = useAccent();
  const [isGlitching, setIsGlitching] = useState(false);
  const controls = useAnimation();

  const handleLogin = async () => {
    setIsGlitching(true);
    await controls.start({
      x: [0, -8, 8, -4, 4, 0],
      transition: { duration: 0.3, ease: "easeInOut" },
    });
    setIsGlitching(false);
    login();
  };

  return (
    <div
      className="min-h-screen bg-[#0A0A0F] flex flex-col relative overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Accent blob */}
      <div
        className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none opacity-10 blur-[120px]"
        style={{ backgroundColor: accentHex }}
      />
      <div
        className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full pointer-events-none opacity-8 blur-[100px]"
        style={{ backgroundColor: accentHex }}
      />

      {/* Scanlines */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)",
        }}
      />

      {/* Nav bar */}
      <nav className="relative z-20 border-b-3 border-white px-6 py-4 flex items-center justify-between"
        style={{ boxShadow: `0 3px 0px ${accentHex}` }}>
        <div className="flex items-center gap-3">
          <div
            className="border-2 border-white p-1.5"
            style={{ boxShadow: `2px 2px 0px ${accentHex}` }}
          >
            <Zap className="w-5 h-5" style={{ color: accentHex }} fill={accentHex} />
          </div>
          <span
            className="font-mono font-black text-xl uppercase tracking-tight"
            style={{ color: accentHex }}
          >
            MOONLIGHT
          </span>
        </div>

        {/* Accent switcher */}
        <div className="flex items-center gap-1 border-2 border-white/20 p-1">
          {ACCENT_OPTIONS.map(({ color, hex }) => (
            <button
              key={color}
              onClick={() => setAccent(color)}
              className={cn(
                "w-5 h-5 border-2 transition-all duration-150",
                accent === color
                  ? "border-white scale-110"
                  : "border-transparent opacity-40 hover:opacity-70"
              )}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </nav>

      {/* Main content */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
        {/* Pre-headline */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="mb-6"
        >
          <span
            className="font-mono text-xs font-bold uppercase tracking-[0.4em] border-2 border-white/30 px-4 py-2"
            style={{ color: accentHex }}
          >
            ◆ NEUBRUTALISM MUSIC DASHBOARD ◆
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-4 relative"
        >
          <motion.h1
            animate={controls}
            className="font-mono font-black uppercase text-white leading-none"
            style={{
              fontSize: "clamp(3.5rem, 12vw, 9rem)",
              lineHeight: 0.9,
              textShadow: `4px 4px 0px ${accentHex}`,
            }}
          >
            YOUR
          </motion.h1>
          <motion.h1
            animate={controls}
            className="font-mono font-black uppercase leading-none"
            style={{
              fontSize: "clamp(3.5rem, 12vw, 9rem)",
              lineHeight: 0.9,
              color: accentHex,
              textShadow: "4px 4px 0px rgba(255,255,255,0.2)",
            }}
          >
            MUSIC.
          </motion.h1>
          <motion.h1
            animate={controls}
            className="font-mono font-black uppercase text-white leading-none"
            style={{
              fontSize: "clamp(3.5rem, 12vw, 9rem)",
              lineHeight: 0.9,
              textShadow: `4px 4px 0px ${accentHex}`,
            }}
          >
            RAW.
          </motion.h1>

          {/* Decorative underline */}
          <div
            className="absolute -bottom-4 left-0 right-0 h-2"
            style={{ backgroundColor: accentHex }}
          />
        </motion.div>

        {/* Sub headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="mt-10 font-mono text-white/50 text-sm md:text-base uppercase tracking-[0.25em] max-w-xl"
        >
          A brutal dashboard for your Spotify data.
          <br />
          No fluff. No glassmorphism. Pure signal.
        </motion.p>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          {FEATURE_ITEMS.map(({ icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 border-2 border-white/30 px-3 py-2 font-mono text-xs font-bold uppercase tracking-widest text-white/60"
            >
              <span style={{ color: accentHex }}>{icon}</span>
              {text}
            </div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="mt-12"
        >
          {error && (
            <div
              className="mb-4 border-2 border-[#EF4444] px-4 py-2 font-mono text-xs text-[#EF4444] uppercase"
              style={{ boxShadow: "2px 2px 0px #EF4444" }}
            >
              ⚠ {error}
            </div>
          )}

          <motion.button
            onClick={handleLogin}
            disabled={isLoading}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97, rotate: 1 }}
            className={cn(
              "relative font-mono font-black uppercase tracking-widest text-black border-4 border-white px-10 py-5 text-xl md:text-2xl",
              isGlitching && "animate-glitch",
              isLoading && "opacity-60 cursor-not-allowed"
            )}
            style={{
              backgroundColor: accentHex,
              boxShadow: `6px 6px 0px #ffffff`,
              transition: "box-shadow 0.1s ease",
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "8px 8px 0px #ffffff";
                (e.currentTarget as HTMLElement).style.transform =
                  "translate(-2px, -2px)";
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow =
                "6px 6px 0px #ffffff";
              (e.currentTarget as HTMLElement).style.transform = "translate(0, 0)";
            }}
          >
            {isLoading ? (
              <span className="flex items-center gap-3">
                <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                CONNECTING...
              </span>
            ) : (
              "CONNECT SPOTIFY →"
            )}
          </motion.button>

          <p className="mt-4 font-mono text-[11px] text-white/25 uppercase tracking-widest">
            Uses Spotify OAuth 2.0 · No data stored
          </p>
        </motion.div>
      </main>

      {/* Bottom tape */}
      <div
        className="relative z-20 border-t-3 border-white overflow-hidden"
        style={{ borderTopColor: accentHex }}
      >
        <div
          className="flex items-center gap-0 animate-marquee whitespace-nowrap py-2"
          style={{ width: "max-content" }}
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="font-mono text-xs font-bold uppercase px-6"
              style={{ color: i % 2 === 0 ? accentHex : "rgba(255,255,255,0.3)" }}
            >
              MOONLIGHT MUSIC DASHBOARD ◆
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
