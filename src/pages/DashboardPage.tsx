import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useAccent } from "@/context/AccentContext";
import {
  fetchUserPlaylists,
  fetchRecentlyPlayed,
  getValidToken,
} from "@/lib/spotify";
import type { SpotifyPlaylist, RecentlyPlayedItem } from "@/types/spotify";
import { Navbar } from "@/components/Navbar";
import { UserProfile } from "@/components/UserProfile";
import { PlaylistGrid } from "@/components/PlaylistGrid";
import { RecentlyPlayed } from "@/components/RecentlyPlayed";
import { ErrorBox } from "@/components/ui/ErrorBox";

type DataStatus = "idle" | "loading" | "success" | "error";

interface DataState<T> {
  data: T | null;
  status: DataStatus;
  error: string | null;
}

export function DashboardPage() {
  const { user, logout } = useAuth();
  const { accentHex } = useAccent();

  const [playlists, setPlaylists] = useState<DataState<SpotifyPlaylist[]>>({
    data: null,
    status: "idle",
    error: null,
  });

  const [recentTracks, setRecentTracks] = useState<
    DataState<RecentlyPlayedItem[]>
  >({
    data: null,
    status: "idle",
    error: null,
  });

  const loadPlaylists = useCallback(async () => {
    setPlaylists((s) => ({ ...s, status: "loading", error: null }));
    try {
      const token = await getValidToken();
      if (!token) throw new Error("No valid token");
      const res = await fetchUserPlaylists(token, 50);
      setPlaylists({ data: res.items, status: "success", error: null });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to load playlists";
      setPlaylists({ data: null, status: "error", error: msg });
    }
  }, []);

  const loadRecentTracks = useCallback(async () => {
    setRecentTracks((s) => ({ ...s, status: "loading", error: null }));
    try {
      const token = await getValidToken();
      if (!token) throw new Error("No valid token");
      const res = await fetchRecentlyPlayed(token, 50);
      setRecentTracks({ data: res.items, status: "success", error: null });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to load recent tracks";
      setRecentTracks({ data: null, status: "error", error: msg });
    }
  }, []);

  useEffect(() => {
    loadPlaylists();
    loadRecentTracks();
  }, [loadPlaylists, loadRecentTracks]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0A0F]">
        <ErrorBox
          title="SESSION EXPIRED"
          message="Your session has expired. Please reconnect."
          onRetry={logout}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      {/* Navbar */}
      <Navbar />

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* ── USER PROFILE ── */}
        <UserProfile user={user} />

        {/* ── DIVIDER ── */}
        <DividerLine accentHex={accentHex} />

        {/* ── PLAYLIST GRID ── */}
        <PlaylistGrid
          playlists={playlists.data ?? []}
          isLoading={playlists.status === "loading"}
          error={playlists.error}
          onRetry={loadPlaylists}
        />

        {/* ── DIVIDER ── */}
        <DividerLine accentHex={accentHex} />

        {/* ── RECENTLY PLAYED ── */}
        <RecentlyPlayed
          items={recentTracks.data ?? []}
          isLoading={recentTracks.status === "loading"}
          error={recentTracks.error}
          onRetry={loadRecentTracks}
        />

        {/* Footer padding */}
        <div className="h-12" />
      </main>

      {/* Footer */}
      <footer
        className="border-t-3 border-white"
        style={{ borderTopColor: accentHex }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="font-mono text-xs text-white/30 uppercase tracking-widest">
            MOONLIGHT // MUSIC DASHBOARD
          </span>
          <span className="font-mono text-xs text-white/20 uppercase">
            Powered by Spotify API
          </span>
        </div>
      </footer>
    </div>
  );
}

function DividerLine({ accentHex }: { accentHex: string }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex items-center gap-4 origin-left"
    >
      <div className="w-3 h-3 border-2 border-white" style={{ backgroundColor: accentHex }} />
      <div className="flex-1 h-[2px] bg-white/10" />
      <div className="font-mono text-[10px] text-white/20 uppercase tracking-widest">
        ◆
      </div>
      <div className="flex-1 h-[2px] bg-white/10" />
      <div className="w-3 h-3 border-2 border-white" style={{ backgroundColor: accentHex }} />
    </motion.div>
  );
}
