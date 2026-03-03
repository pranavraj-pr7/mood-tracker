"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { LoginForm } from "@/components/auth/LoginForm";
import { SignupForm } from "@/components/auth/SignupForm";
import { MoodDashboard } from "@/components/dashboard/MoodDashboard";

/**
 * Home page - shows Login/Signup or Dashboard based on auth state
 */
export default function Home() {
  const { user, loading, signOut } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
        <Skeleton className="h-12 w-48" />
        <Skeleton className="h-64 w-80" />
      </div>
    );
  }

  if (user) {
    return (
      <div className="min-h-screen">
        <header className="border-b">
          <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
            <h1 className="text-lg font-semibold">Mood Tracker</h1>
            <Button variant="outline" size="sm" onClick={() => signOut()}>
              Sign out
            </Button>
          </div>
        </header>
        <main className="py-6">
          <MoodDashboard />
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Mood Tracker</h1>
        <p className="text-muted-foreground">
          Log your mood. Get AI insights. Feel better.
        </p>
      </div>
      {mode === "login" ? <LoginForm /> : <SignupForm />}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setMode(mode === "login" ? "signup" : "login")}
      >
        {mode === "login"
          ? "Don't have an account? Sign up"
          : "Already have an account? Sign in"}
      </Button>
    </div>
  );
}
