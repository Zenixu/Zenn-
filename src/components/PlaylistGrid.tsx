import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, ExternalLink, Lock, Globe, ChevronDown } from "lucide-react";
import type { SpotifyPlaylist } from "@/types/spotify";
import { getImageUrl } from "@/lib/spotify";
import { useAccent } from "@/context/AccentContext";
import { PlaylistCardSkeleton } from "@/components/ui/SkeletonBlock";
import { ErrorBox } from "@/components/ui/ErrorBox";
import { cn } from "@/utils/cn";

interface PlaylistGridProps {
  playlists: SpotifyPlaylist[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

const INITIAL_VISIBLE = 8;

export function PlaylistGrid({
  playlists,
  isLoading,
  error,
  onRetry,
}: PlaylistGridProps) {
  const { accentHex, textClass, borderClass } = useAccent();
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: "easeOut" as const } },
  };

  return (
    <section className="w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className={cn("font-mono text-xs font-bold uppercase tracking-[0.3em]", textClass)}>
            // PLAYLISTS.COLLECTION
          </span>
          <div className="flex-1 h-[2px] bg-white/10 w-24" />
        </div>
        {!isLoading && !error && (
          <span
            className="font-mono text-xs font-bold border-2 border-white/30 px-2 py-1"
            style={{ color: accentHex }}
          >
            {playlists.length} TOTAL
          </span>
        )}
      </div>

      {/* Error state */}
      {error && !isLoading && (
        <ErrorBox
          title="PLAYLIST LOAD FAILED"
          message={error}
          onRetry={onRetry}
        />
      )}

      {/* Loading skeletons */}
      {isLoading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <PlaylistCardSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Playlist grid */}
      {!isLoading && !error && playlists.length > 0 && (
        <>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            <AnimatePresence>
              {playlists.slice(0, visibleCount).map((playlist, index) => (
                <motion.div
                  key={playlist.id}
                  variants={itemVariants}
                  layout
                  whileHover={{
                    scale: 1.05,
                    rotate: index % 2 === 0 ? -1 : 1,
                    transition: { type: "spring", stiffness: 500, damping: 20 },
                  }}
                  whileTap={{ scale: 0.97 }}
                  onHoverStart={() => setHoveredId(playlist.id)}
                  onHoverEnd={() => setHoveredId(null)}
                >
                  <PlaylistCard
                    playlist={playlist}
                    isHovered={hoveredId === playlist.id}
                    accentHex={accentHex}
                    textClass={textClass}
                    borderClass={borderClass}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Load More */}
          {visibleCount < playlists.length && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center mt-8"
            >
              <button
                onClick={() => setVisibleCount((v) => v + 8)}
                className={cn(
                  "flex items-center gap-2 font-mono font-bold uppercase tracking-widest border-3 border-white px-8 py-3 text-white hover:text-black transition-all duration-150 text-sm",
                  "shadow-brutal"
                )}
                style={{ boxShadow: `4px 4px 0px ${accentHex}` }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = accentHex;
                  (e.currentTarget as HTMLElement).style.color = "#000";
                  (e.currentTarget as HTMLElement).style.borderColor = accentHex;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "#fff";
                  (e.currentTarget as HTMLElement).style.borderColor = "#fff";
                }}
              >
                <ChevronDown className="w-4 h-4" />
                LOAD MORE ({playlists.length - visibleCount} remaining)
              </button>
            </motion.div>
          )}
        </>
      )}

      {/* Empty state */}
      {!isLoading && !error && playlists.length === 0 && (
        <div
          className="border-3 border-white/30 bg-[#0D0D1A] p-12 text-center"
        >
          <Music className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="font-mono text-white/40 uppercase tracking-widest text-sm">
            NO PLAYLISTS FOUND
          </p>
        </div>
      )}
    </section>
  );
}

function PlaylistCard({
  playlist,
  isHovered,
  accentHex,
}: {
  playlist: SpotifyPlaylist;
  isHovered: boolean;
  accentHex: string;
  textClass: string;
  borderClass: string;
}) {
  const imageUrl = getImageUrl(playlist.images, "medium");
  const isPublic = playlist.public;

  return (
    <a
      href={playlist.external_urls.spotify}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div
        className="border-3 border-white bg-[#0D0D1A] overflow-hidden h-full"
        style={{
          boxShadow: isHovered
            ? `6px 6px 0px ${accentHex}`
            : "4px 4px 0px #fff",
          transition: "box-shadow 0.15s ease",
          borderColor: isHovered ? accentHex : "#fff",
        }}
      >
        {/* Cover art */}
        <div className="relative aspect-square bg-[#16162A] overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={playlist.name}
              className="w-full h-full object-cover"
              style={{
                filter: isHovered ? "brightness(1.1)" : "brightness(0.9)",
                transition: "filter 0.2s ease",
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Music className="w-12 h-12 text-white/20" />
            </div>
          )}

          {/* Overlay badges */}
          <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
            <span
              className="font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 flex items-center gap-1 border border-current"
              style={{
                backgroundColor: "#0A0A0F",
                color: isPublic ? "#4D7CFE" : "#6B7280",
              }}
            >
              {isPublic ? (
                <Globe className="w-2.5 h-2.5" />
              ) : (
                <Lock className="w-2.5 h-2.5" />
              )}
              {isPublic ? "PUBLIC" : "PRIVATE"}
            </span>
          </div>

          {/* Scanlines */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.07) 3px, rgba(0,0,0,0.07) 4px)",
            }}
          />
        </div>

        {/* Info */}
        <div className="p-3 border-t-2 border-white/20">
          <h3
            className="font-mono font-bold text-white uppercase leading-tight text-sm"
            style={{
              wordBreak: "break-word",
              color: isHovered ? accentHex : "#fff",
              transition: "color 0.15s ease",
            }}
          >
            {playlist.name}
          </h3>
          <div className="flex items-center justify-between mt-2">
            <span className="font-mono text-[10px] text-white/40 uppercase">
              {playlist.tracks.total} TRACKS
            </span>
            {isHovered && (
              <ExternalLink
                className="w-3 h-3"
                style={{ color: accentHex }}
              />
            )}
          </div>
          {playlist.description && (
            <p
              className="font-mono text-[10px] text-white/30 mt-1 line-clamp-1"
              dangerouslySetInnerHTML={{
                __html: playlist.description,
              }}
            />
          )}
        </div>
      </div>
    </a>
  );
}
