"use client";

import { User, UserRole } from "@/lib/types";
import { usePathname, useRouter } from "next/navigation";
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

type AuthContextType = {
  user: User | null;
  login: (userData: User, token: string) => void;
  updateUser: (userData: User) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

const USER_STORAGE_KEY = "marketplace_auth_user";
const TOKEN_STORAGE_KEY = "marketplace_auth_token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isReady, setIsReady] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const rawUser = window.localStorage.getItem(USER_STORAGE_KEY);
    if (rawUser) setUser(JSON.parse(rawUser) as User);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const inDashboard = pathname.startsWith("/dashboard");
    const inAdmin = pathname.startsWith("/admin");
    const inLogin = pathname.startsWith("/login");

    const isDealer = user && ["DEALER_OWNER", "DEALER_MANAGER", "DEALER_SALES", "DEALER_VIEWER"].includes(user.role);
    const isAdmin = user && user.role === "ADMIN";

    // Redirect already authenticated users away from the login page
    if (inLogin && user) {
      if (isAdmin) router.replace("/admin");
      else if (isDealer) router.replace("/dashboard/inventory");
      else router.replace("/");
      return;
    }

    // Redirect unauthenticated users away from protected routes
    if (!user && (inDashboard || inAdmin)) {
      router.replace(`/login?next=${pathname}`);
      return;
    }

    // Handle unauthorized access to specific dashboard/admin sections
    if (inDashboard && !isDealer && !isAdmin) {
      router.replace("/");
    }
    if (inAdmin && !isAdmin) {
      router.replace(isDealer ? "/dashboard/inventory" : "/");
    }
  }, [isReady, pathname, router, user]);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      login: (userData, token) => {
        setUser(userData);
        window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
        window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
      },
      updateUser: (userData) => {
        setUser(userData);
        window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
      },
      logout: () => {
        setUser(null);
        window.localStorage.removeItem(USER_STORAGE_KEY);
        window.localStorage.removeItem(TOKEN_STORAGE_KEY);
        router.push("/");
      }
    }),
    [router, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
