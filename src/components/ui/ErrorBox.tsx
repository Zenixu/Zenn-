import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorBoxProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorBox({
  title = "SPOTIFY CONNECTION FAILED",
  message = "Unable to connect to Spotify. Check your credentials and try again.",
  onRetry,
}: ErrorBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="border-4 border-[#EF4444] bg-[#0A0A0F] p-6 relative overflow-hidden"
      style={{ boxShadow: "6px 6px 0px #EF4444" }}
    >
      {/* Stripe pattern */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #EF4444 0px, #EF4444 2px, transparent 2px, transparent 12px)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center gap-4">
        <motion.div
          animate={{ rotate: [0, -5, 5, -5, 0] }}
          transition={{ duration: 0.5, repeat: 3 }}
        >
          <AlertTriangle className="w-12 h-12 text-[#EF4444]" strokeWidth={2.5} />
        </motion.div>

        <div>
          <h2 className="font-mono font-bold text-2xl md:text-3xl text-[#EF4444] uppercase tracking-widest leading-tight">
            {title}
          </h2>
          <p className="mt-2 text-white/70 font-mono text-sm max-w-md">
            {message}
          </p>
        </div>

        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-2 flex items-center gap-2 border-2 border-[#EF4444] text-[#EF4444] font-mono font-bold uppercase tracking-widest px-6 py-3 hover:bg-[#EF4444] hover:text-black transition-colors"
            style={{ boxShadow: "3px 3px 0px #EF4444" }}
          >
            <RefreshCw className="w-4 h-4" />
            RETRY
          </button>
        )}
      </div>
    </motion.div>
  );
}

export function InlineError({ message }: { message: string }) {
  return (
    <div
      className="border-2 border-[#EF4444] bg-[#0A0A0F] px-4 py-3 font-mono text-sm text-[#EF4444] flex items-center gap-2"
      style={{ boxShadow: "2px 2px 0px #EF4444" }}
    >
      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}
