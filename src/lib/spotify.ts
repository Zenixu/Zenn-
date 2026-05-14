import type {
  SpotifyUser,
  SpotifyPlaylistsResponse,
  RecentlyPlayedResponse,
  TokenData,
} from "@/types/spotify";

// ──────────────────────────────────────────────────────────────
// Constants
// ──────────────────────────────────────────────────────────────
const SPOTIFY_CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID as string;
const SPOTIFY_CLIENT_SECRET = import.meta.env
  .VITE_SPOTIFY_CLIENT_SECRET as string;
const SPOTIFY_REDIRECT_URI = import.meta.env.VITE_SPOTIFY_REDIRECT_URI as string;

export const SPOTIFY_SCOPES = [
  "user-read-private",
  "user-read-email",
  "user-read-recently-played",
  "playlist-read-private",
  "playlist-read-collaborative",
].join(" ");

const TOKEN_KEY = "moonlight_token";
const STATE_KEY = "moonlight_oauth_state";

const BASE_API = "https://api.spotify.com/v1";
const BASE_AUTH = "https://accounts.spotify.com";

// ──────────────────────────────────────────────────────────────
// Token storage (localStorage — no server in this SPA)
// ──────────────────────────────────────────────────────────────
export function saveToken(data: TokenData): void {
  localStorage.setItem(TOKEN_KEY, JSON.stringify(data));
}

export function loadToken(): TokenData | null {
  try {
    const raw = localStorage.getItem(TOKEN_KEY);
    return raw ? (JSON.parse(raw) as TokenData) : null;
  } catch {
    return null;
  }
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function isTokenExpired(token: TokenData): boolean {
  return Date.now() >= token.expires_at - 30_000; // 30s buffer
}

// ──────────────────────────────────────────────────────────────
// OAuth – Authorization URL
// ──────────────────────────────────────────────────────────────
export function buildAuthUrl(): string {
  const state = crypto.randomUUID();
  sessionStorage.setItem(STATE_KEY, state);

  const params = new URLSearchParams({
    response_type: "code",
    client_id: SPOTIFY_CLIENT_ID,
    scope: SPOTIFY_SCOPES,
    redirect_uri: SPOTIFY_REDIRECT_URI,
    state,
    show_dialog: "true",
  });

  return `${BASE_AUTH}/authorize?${params.toString()}`;
}

// ──────────────────────────────────────────────────────────────
// OAuth – Exchange code for token
// ──────────────────────────────────────────────────────────────
export async function exchangeCode(code: string): Promise<TokenData> {
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: SPOTIFY_REDIRECT_URI,
  });

  const res = await fetch(`${BASE_AUTH}/api/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " + btoa(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`),
    },
    body,
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Token exchange failed: ${err}`);
  }

  const data = await res.json();

  const tokenData: TokenData = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Date.now() + data.expires_in * 1000,
  };

  saveToken(tokenData);
  return tokenData;
}

// ──────────────────────────────────────────────────────────────
// OAuth – Refresh token
// ──────────────────────────────────────────────────────────────
export async function refreshAccessToken(
  refreshToken: string
): Promise<TokenData> {
  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
  });

  const res = await fetch(`${BASE_AUTH}/api/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " + btoa(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`),
    },
    body,
  });

  if (!res.ok) {
    clearToken();
    throw new Error("Token refresh failed – please re-authenticate");
  }

  const data = await res.json();

  const tokenData: TokenData = {
    access_token: data.access_token,
    refresh_token: data.refresh_token ?? refreshToken,
    expires_at: Date.now() + data.expires_in * 1000,
  };

  saveToken(tokenData);
  return tokenData;
}

// ──────────────────────────────────────────────────────────────
// Auto-refresh helper – always returns a valid token
// ──────────────────────────────────────────────────────────────
export async function getValidToken(): Promise<string | null> {
  let token = loadToken();
  if (!token) return null;

  if (isTokenExpired(token)) {
    try {
      token = await refreshAccessToken(token.refresh_token);
    } catch {
      return null;
    }
  }

  return token.access_token;
}

// ──────────────────────────────────────────────────────────────
// Validate OAuth state
// ──────────────────────────────────────────────────────────────
export function validateState(returnedState: string): boolean {
  const savedState = sessionStorage.getItem(STATE_KEY);
  sessionStorage.removeItem(STATE_KEY);
  return savedState === returnedState;
}

// ──────────────────────────────────────────────────────────────
// API Fetch wrapper
// ──────────────────────────────────────────────────────────────
async function apiFetch<T>(
  endpoint: string,
  accessToken: string
): Promise<T> {
  const res = await fetch(`${BASE_API}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Spotify API error [${res.status}]: ${err}`);
  }

  return res.json() as Promise<T>;
}

// ──────────────────────────────────────────────────────────────
// Data fetchers
// ──────────────────────────────────────────────────────────────
export async function fetchUserProfile(
  accessToken: string
): Promise<SpotifyUser> {
  return apiFetch<SpotifyUser>("/me", accessToken);
}

export async function fetchUserPlaylists(
  accessToken: string,
  limit = 20,
  offset = 0
): Promise<SpotifyPlaylistsResponse> {
  return apiFetch<SpotifyPlaylistsResponse>(
    `/me/playlists?limit=${limit}&offset=${offset}`,
    accessToken
  );
}

export async function fetchRecentlyPlayed(
  accessToken: string,
  limit = 50
): Promise<RecentlyPlayedResponse> {
  return apiFetch<RecentlyPlayedResponse>(
    `/me/player/recently-played?limit=${limit}`,
    accessToken
  );
}

// ──────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────
export function getImageUrl(
  images: { url: string; width?: number | null; height?: number | null }[],
  preferredSize: "large" | "medium" | "small" = "medium"
): string {
  if (!images || images.length === 0) return "";

  const sorted = [...images].sort(
    (a, b) => (b.width ?? 0) - (a.width ?? 0)
  );

  if (preferredSize === "large") return sorted[0]?.url ?? "";
  if (preferredSize === "small") return sorted[sorted.length - 1]?.url ?? "";
  return sorted[Math.floor(sorted.length / 2)]?.url ?? sorted[0]?.url ?? "";
}

export function formatDuration(ms: number): string {
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor(ms / 1000 / 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function timeAgo(dateString: string): string {
  const now = Date.now();
  const then = new Date(dateString).getTime();
  const diff = Math.floor((now - then) / 1000);

  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
