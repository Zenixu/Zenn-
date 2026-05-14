import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, ExternalLink, Pause, Play } from "lucide-react";
import type { RecentlyPlayedItem } from "@/types/spotify";
import { getImageUrl, timeAgo, formatDuration } from "@/lib/spotify";
import { useAccent } from "@/context/AccentContext";
import { RecentTrackSkeleton } from "@/components/ui/SkeletonBlock";
import { ErrorBox } from "@/components/ui/ErrorBox";
import { cn } from "@/utils/cn";

interface RecentlyPlayedProps {
  items: RecentlyPlayedItem[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function RecentlyPlayed({
  items,
  isLoading,
  error,
  onRetry,
}: RecentlyPlayedProps) {
  const { accentHex, textClass } = useAccent();
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Deduplicate by track ID
  const uniqueItems = items.reduce<RecentlyPlayedItem[]>((acc, item) => {
    if (!acc.find((i) => i.track.id === item.track.id)) acc.push(item);
    return acc;
  }, []);

  // Double the array so marquee loops seamlessly
  const doubled = [...uniqueItems, ...uniqueItems];

  return (
    <section className="w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "font-mono text-xs font-bold uppercase tracking-[0.3em]",
              textClass
            )}
          >
            // RECENTLY.PLAYED
          </span>
          <div className="h-[2px] bg-white/10 w-16" />
        </div>

        <div className="flex items-center gap-3">
          {!isLoading && !error && (
            <span
              className="font-mono text-xs font-bold border-2 border-white/30 px-2 py-1"
              style={{ color: accentHex }}
            >
              {uniqueItems.length} TRACKS
            </span>
          )}
          <button
            onClick={() => setIsPaused((p) => !p)}
            className="border-2 border-white/40 p-1.5 hover:border-white transition-colors"
            title={isPaused ? "Resume scroll" : "Pause scroll"}
          >
            {isPaused ? (
              <Play className="w-3 h-3 text-white" />
            ) : (
              <Pause className="w-3 h-3 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Marquee timestamps header row */}
      {!isLoading && !error && uniqueItems.length > 0 && (
        <div
          className="border-2 border-white/10 bg-[#111120] px-4 py-2 mb-0 flex items-center gap-2"
        >
          <Clock className="w-3 h-3" style={{ color: accentHex }} />
          <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
            PLAYBACK HISTORY — AUTO SCROLL
          </span>
          <div
            className="ml-auto w-2 h-2 rounded-full animate-blink"
            style={{ backgroundColor: accentHex }}
          />
        </div>
      )}

      {/* Error */}
      {error && !isLoading && (
        <ErrorBox
          title="HISTORY LOAD FAILED"
          message={error}
          onRetry={onRetry}
        />
      )}

      {/* Loading */}
      {isLoading && (
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <RecentTrackSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Marquee */}
      {!isLoading && !error && uniqueItems.length > 0 && (
        <div
          className="border-3 border-white/40 overflow-hidden relative"
          style={{
            boxShadow: `4px 4px 0px ${accentHex}`,
          }}
        >
          {/* Fade edges */}
          <div
            className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, #0A0A0F, transparent)",
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to left, #0A0A0F, transparent)",
            }}
          />

          <div
            ref={marqueeRef}
            className="flex gap-0"
            style={{
              animation: isPaused
                ? "none"
                : `marquee ${uniqueItems.length * 3}s linear infinite`,
              width: "max-content",
            }}
          >
            {doubled.map((item, index) => (
              <TrackCard
                key={`${item.track.id}-${index}`}
                item={item}
                isHovered={hoveredId === `${item.track.id}-${index}`}
                onHover={(id) => setHoveredId(id)}
                accentHex={accentHex}
                cardId={`${item.track.id}-${index}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !error && uniqueItems.length === 0 && (
        <div
          className="border-3 border-white/30 bg-[#0D0D1A] p-12 text-center"
        >
          <Clock className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="font-mono text-white/40 uppercase tracking-widest text-sm">
            NO HISTORY AVAILABLE
          </p>
          <p className="font-mono text-white/20 text-xs mt-2">
            Start listening on Spotify to see your history here
          </p>
        </div>
      )}

      {/* Track list below (full list, non-scrolling) */}
      {!isLoading && !error && uniqueItems.length > 0 && (
        <RecentTrackList items={uniqueItems} accentHex={accentHex} />
      )}
    </section>
  );
}

function TrackCard({
  item,
  isHovered,
  onHover,
  accentHex,
  cardId,
}: {
  item: RecentlyPlayedItem;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  accentHex: string;
  cardId: string;
}) {
  const imageUrl = getImageUrl(item.track.album.images, "small");

  return (
    <a
      href={item.track.external_urls.spotify}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-shrink-0 block"
      onMouseEnter={() => onHover(cardId)}
      onMouseLeave={() => onHover(null)}
    >
      <div
        className="w-44 border-r-2 border-white/20 bg-[#0D0D1A] overflow-hidden"
        style={{
          borderRightColor: isHovered ? accentHex : "rgba(255,255,255,0.1)",
          transition: "border-color 0.15s ease",
        }}
      >
        {/* Cover */}
        <div className="relative w-full aspect-square overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={item.track.name}
              className="w-full h-full object-cover"
              style={{
                filter: isHovered
                  ? `brightness(1.15) saturate(1.2)`
                  : "brightness(0.8)",
                transition: "filter 0.2s ease",
              }}
            />
          ) : (
            <div className="w-full h-full bg-[#16162A] flex items-center justify-center">
              <span className="text-3xl">🎵</span>
            </div>
          )}

          {isHovered && (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
            >
              <ExternalLink className="w-6 h-6 text-white" />
            </div>
          )}

          {/* Scanlines */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
            }}
          />
        </div>

        {/* Info */}
        <div className="p-2.5 border-t border-white/10">
          <p
            className="font-mono font-bold text-xs uppercase leading-tight truncate"
            style={{
              color: isHovered ? accentHex : "#fff",
              transition: "color 0.15s ease",
            }}
          >
            {item.track.name}
          </p>
          <p className="font-mono text-[10px] text-white/40 truncate mt-0.5">
            {item.track.artists.map((a) => a.name).join(", ")}
          </p>
          <p
            className="font-mono text-[9px] mt-1.5 uppercase tracking-wide"
            style={{ color: accentHex, opacity: 0.7 }}
          >
            {timeAgo(item.played_at)}
          </p>
        </div>
      </div>
    </a>
  );
}

function RecentTrackList({
  items,
  accentHex,
}: {
  items: RecentlyPlayedItem[];
  accentHex: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, 5);

  return (
    <div className="mt-4">
      <div className="border-2 border-white/10 divide-y divide-white/5">
        {visible.map((item, index) => (
          <motion.div
            key={`list-${item.track.id}-${index}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.03 }}
          >
            <a
              href={item.track.external_urls.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 px-4 py-3 hover:bg-white/5 transition-colors group"
            >
              {/* Index */}
              <span
                className="font-mono text-xs font-bold w-6 text-right flex-shrink-0 text-white/20 group-hover:text-white/60"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Cover */}
              <div className="w-10 h-10 flex-shrink-0 overflow-hidden border border-white/10">
                {getImageUrl(item.track.album.images, "small") ? (
                  <img
                    src={getImageUrl(item.track.album.images, "small")}
                    alt={item.track.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#16162A]" />
                )}
              </div>

              {/* Track info */}
              <div className="flex-1 min-w-0">
                <p
                  className="font-mono font-bold text-sm text-white truncate group-hover:text-[var(--accent)]"
                  style={{ "--accent": accentHex } as React.CSSProperties}
                >
                  {item.track.name}
                </p>
                <p className="font-mono text-[11px] text-white/40 truncate">
                  {item.track.artists.map((a) => a.name).join(", ")} — {item.track.album.name}
                </p>
              </div>

              {/* Duration */}
              <span className="font-mono text-xs text-white/30 flex-shrink-0">
                {formatDuration(item.track.duration_ms)}
              </span>

              {/* Time ago */}
              <span
                className="font-mono text-[10px] flex-shrink-0 uppercase"
                style={{ color: accentHex }}
              >
                {timeAgo(item.played_at)}
              </span>

              {/* External link */}
              <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-white/60 flex-shrink-0" />
            </a>
          </motion.div>
        ))}
      </div>

      {items.length > 5 && (
        <button
          onClick={() => setExpanded((e) => !e)}
          className="w-full font-mono text-xs font-bold uppercase tracking-widest border-t-0 border-2 border-white/20 py-3 text-white/40 hover:text-white hover:border-white/60 transition-all"
          style={{ borderTopWidth: 0 }}
        >
          {expanded ? "SHOW LESS ↑" : `SHOW ALL ${items.length} TRACKS ↓`}
        </button>
      )}
    </div>
  );
}

// Refresh interval hook
export function useAutoRefresh(callback: () => void, intervalMs = 30_000) {
  useEffect(() => {
    const interval = setInterval(callback, intervalMs);
    return () => clearInterval(interval);
  }, [callback, intervalMs]);
}
