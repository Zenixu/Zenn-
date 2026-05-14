import { motion } from "framer-motion";
import { useAccent } from "@/context/AccentContext";

export function LoadingScreen() {
  const { accentHex } = useAccent();

  return (
    <div className="fixed inset-0 bg-[#0A0A0F] flex items-center justify-center z-50">
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative text-center space-y-8">
        {/* Logo mark */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="relative mx-auto w-24 h-24"
        >
          <div className="absolute inset-0 border-4 border-white/10" />
          <motion.div
            className="absolute inset-0 border-4 border-t-transparent"
            style={{
              borderColor: `${accentHex} transparent transparent transparent`,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-4 border-2 border-b-transparent"
            style={{
              borderColor: `transparent transparent transparent ${accentHex}`,
              opacity: 0.5,
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <div
            className="absolute inset-0 flex items-center justify-center font-mono font-black text-lg"
            style={{ color: accentHex }}
          >
            M
          </div>
        </motion.div>

        {/* Text */}
        <div>
          <motion.p
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="font-mono font-black text-xl uppercase tracking-[0.4em]"
            style={{ color: accentHex }}
          >
            MOONLIGHT
          </motion.p>
          <p className="font-mono text-xs text-white/30 uppercase tracking-widest mt-2">
            INITIALIZING...
          </p>
        </div>

        {/* Progress blocks */}
        <div className="flex justify-center gap-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="w-4 h-2 border border-white/10"
              animate={{
                backgroundColor: ["rgba(0,0,0,0)", accentHex, "rgba(0,0,0,0)"],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
