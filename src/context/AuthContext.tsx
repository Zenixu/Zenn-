import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  loadToken,
  clearToken,
  getValidToken,
  buildAuthUrl,
  exchangeCode,
  validateState,
  fetchUserProfile,
} from "@/lib/spotify";
import type { SpotifyUser } from "@/types/spotify";

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: SpotifyUser | null;
  accessToken: string | null;
  error: string | null;
  login: () => void;
  logout: () => void;
  handleCallback: (code: string, state: string) => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<SpotifyUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadUser = useCallback(async (token: string) => {
    try {
      const profile = await fetchUserProfile(token);
      setUser(profile);
      setAccessToken(token);
      setIsAuthenticated(true);
    } catch (err) {
      console.error("Failed to load user:", err);
      clearToken();
      setIsAuthenticated(false);
      setError("Failed to load user profile from Spotify.");
    }
  }, []);

  // On mount: check for existing token
  useEffect(() => {
    async function init() {
      setIsLoading(true);
      const stored = loadToken();
      if (stored) {
        const validToken = await getValidToken();
        if (validToken) {
          await loadUser(validToken);
        } else {
          clearToken();
        }
      }
      setIsLoading(false);
    }
    init();
  }, [loadUser]);

  const login = useCallback(() => {
    const url = buildAuthUrl();
    window.location.href = url;
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setIsAuthenticated(false);
    setUser(null);
    setAccessToken(null);
    setError(null);
  }, []);

  const handleCallback = useCallback(
    async (code: string, state: string) => {
      setIsLoading(true);
      setError(null);

      if (!validateState(state)) {
        setError("OAuth state mismatch — possible CSRF attack.");
        setIsLoading(false);
        return;
      }

      try {
        const tokenData = await exchangeCode(code);
        await loadUser(tokenData.access_token);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Authentication failed";
        setError(msg);
        clearToken();
      } finally {
        setIsLoading(false);
      }
    },
    [loadUser]
  );

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        user,
        accessToken,
        error,
        login,
        logout,
        handleCallback,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
