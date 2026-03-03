"use client";

import { AuthProvider } from "@/context/AuthContext";

/**
 * Wraps the app with providers (Auth, etc.)
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
