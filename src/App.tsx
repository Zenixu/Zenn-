import { useEffect, useState } from "react";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { AccentProvider } from "@/context/AccentContext";
import { DashboardPage } from "@/pages/DashboardPage";
import { PortfolioPage } from "@/pages/PortfolioPage";
import { CallbackPage } from "@/pages/CallbackPage";
import { LoadingScreen } from "@/components/LoadingScreen";

function AppRouter() {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentPath, setCurrentPath] = useState(window.location.pathname + window.location.search);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname + window.location.search);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  // Handle OAuth callback
  const path = window.location.pathname;
  const isCallback = path === "/callback" || currentPath.startsWith("/callback");

  if (isCallback || currentPath.includes("code=")) {
    return <CallbackPage />;
  }

  if (isAuthenticated) {
    return <DashboardPage />;
  }

  return <PortfolioPage />;
}

export default function App() {
  return (
    <AccentProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </AccentProvider>
  );
}
