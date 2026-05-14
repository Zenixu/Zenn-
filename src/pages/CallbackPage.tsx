import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useAccent } from "@/context/AccentContext";

export function CallbackPage() {
  const { handleCallback, error, isLoading } = useAuth();
  const { accentHex } = useAccent();
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const state = params.get("state");
    const errorParam = params.get("error");

    if (errorParam) {
      console.error("Spotify denied access:", errorParam);
      return;
    }

    if (code && state) {
      handleCallback(code, state).then(() => {
        // Redirect to dashboard after success
        window.history.replaceState({}, "", "/");
      });
    }
  }, [handleCallback]);

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-4">
      <div className="text-center">
        {error ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border-4 border-[#EF4444] bg-[#0D0D1A] p-8 max-w-md"
            style={{ boxShadow: "6px 6px 0px #EF4444" }}
          >
            <h2 className="font-mono font-black text-2xl text-[#EF4444] uppercase mb-4">
              AUTH FAILED
            </h2>
            <p className="font-mono text-sm text-white/60 mb-6">{error}</p>
            <button
              onClick={() => (window.location.href = "/")}
              className="border-2 border-[#EF4444] text-[#EF4444] font-mono font-bold uppercase px-6 py-2 hover:bg-[#EF4444] hover:text-black transition-all"
            >
              GO BACK
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Animated loader */}
            <div className="relative mx-auto w-20 h-20">
              <div
                className="absolute inset-0 border-4 border-white/10"
              />
              <motion.div
                className="absolute inset-0 border-4 border-t-transparent"
                style={{ borderColor: `${accentHex} transparent transparent transparent` }}
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              />
              <div
                className="absolute inset-3 border-2"
                style={{ borderColor: accentHex, opacity: 0.3 }}
              />
            </div>

            <div>
              <p
                className="font-mono font-black text-2xl uppercase tracking-widest"
                style={{ color: accentHex }}
              >
                {isLoading ? "AUTHENTICATING..." : "PROCESSING..."}
              </p>
              <p className="font-mono text-xs text-white/30 uppercase tracking-widest mt-2">
                Connecting to Spotify
              </p>
            </div>

            {/* Loading blocks */}
            <div className="flex justify-center gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  className="w-3 h-8 border border-white/20"
                  animate={{
                    backgroundColor: [
                      "rgba(255,255,255,0.05)",
                      accentHex,
                      "rgba(255,255,255,0.05)",
                    ],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
