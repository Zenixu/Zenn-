import { motion } from "framer-motion";
import { User, Mail, Users, Star, ExternalLink } from "lucide-react";
import type { SpotifyUser } from "@/types/spotify";
import { getImageUrl } from "@/lib/spotify";
import { useAccent } from "@/context/AccentContext";
import { cn } from "@/utils/cn";

interface UserProfileProps {
  user: SpotifyUser;
}

export function UserProfile({ user }: UserProfileProps) {
  const { accentHex, borderClass, textClass } = useAccent();
  const imageUrl = getImageUrl(user.images, "large");

  const isPremium = user.product === "premium";

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}
      className="w-full"
    >
      {/* Section Label */}
      <div className="flex items-center gap-3 mb-4">
        <span
          className={cn("font-mono text-xs font-bold uppercase tracking-[0.3em]", textClass)}
        >
          // USER.PROFILE
        </span>
        <div className={cn("flex-1 h-[2px]", "bg-white/10")} />
      </div>

      <div
        className="border-4 border-white bg-[#0D0D1A] relative overflow-hidden"
        style={{ boxShadow: `6px 6px 0px ${accentHex}` }}
      >
        {/* Top accent stripe */}
        <div
          className="h-2 w-full"
          style={{ backgroundColor: accentHex }}
        />

        <div className="p-6 md:p-8">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {/* Avatar */}
            <motion.div
              whileHover={{ scale: 1.03, rotate: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="relative flex-shrink-0"
            >
              <div
                className={cn("border-4 overflow-hidden", borderClass)}
                style={{
                  boxShadow: `4px 4px 0px ${accentHex}`,
                  width: 128,
                  height: 128,
                }}
              >
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={user.display_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#16162A]">
                    <User className="w-16 h-16 text-white/30" />
                  </div>
                )}
              </div>
              {/* Status indicator */}
              <div
                className="absolute -bottom-2 -right-2 border-2 border-white px-2 py-0.5 font-mono text-[10px] font-bold"
                style={{ backgroundColor: accentHex, color: "#000" }}
              >
                ACTIVE
              </div>
            </motion.div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {/* Name — can overflow */}
              <h1
                className="font-mono font-black uppercase leading-none text-white"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  wordBreak: "break-word",
                  lineHeight: 0.95,
                }}
              >
                {user.display_name || "UNKNOWN"}
              </h1>

              {/* Meta tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                <span
                  className="border-2 border-white font-mono text-xs font-bold uppercase px-2 py-1"
                  style={{ backgroundColor: "#111120" }}
                >
                  @{user.id}
                </span>
                {isPremium && (
                  <span
                    className="font-mono text-xs font-bold uppercase px-2 py-1 border-2 flex items-center gap-1"
                    style={{
                      borderColor: accentHex,
                      color: accentHex,
                    }}
                  >
                    <Star className="w-3 h-3" />
                    PREMIUM
                  </span>
                )}
                <span className="border-2 border-white/30 font-mono text-xs font-bold uppercase px-2 py-1 text-white/50">
                  {user.country}
                </span>
              </div>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-6 mt-5">
                <StatItem
                  icon={<Mail className="w-4 h-4" />}
                  label="EMAIL"
                  value={user.email}
                  accentHex={accentHex}
                />
                <StatItem
                  icon={<Users className="w-4 h-4" />}
                  label="FOLLOWERS"
                  value={user.followers.total.toLocaleString()}
                  accentHex={accentHex}
                />
              </div>

              {/* Open Spotify link */}
              <a
                href={user.external_urls.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest border-2 px-4 py-2 transition-all duration-150",
                  borderClass,
                  textClass,
                  "hover:text-black"
                )}
                style={
                  {
                    "--hover-bg": accentHex,
                  } as React.CSSProperties
                }
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    accentHex;
                  (e.currentTarget as HTMLElement).style.color = "#000";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "transparent";
                  (e.currentTarget as HTMLElement).style.color = accentHex;
                }}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                OPEN SPOTIFY
              </a>
            </div>
          </div>
        </div>

        {/* Scanlines overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)",
          }}
        />
      </div>
    </motion.section>
  );
}

function StatItem({
  icon,
  label,
  value,
  accentHex,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accentHex: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span
        className="font-mono text-[10px] font-bold uppercase tracking-widest flex items-center gap-1"
        style={{ color: accentHex }}
      >
        {icon}
        {label}
      </span>
      <span className="font-mono text-sm text-white/80 truncate max-w-[200px]">
        {value}
      </span>
    </div>
  );
}
