"use client";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ModeToggle";
import { JournalForm } from "@/components/dashboard/JournalForm";
import { PastMoodsList } from "@/components/dashboard/PastMoodsList";
import { MoodDashboard } from "@/components/dashboard/MoodDashboard";

/**
 * Dashboard page - main mood tracker (protected route)
 */
export default function DashboardPage() {
  const { signOut } = useAuth();

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <h1 className="truncate text-lg font-semibold">Mood Tracker</h1>
          <div className="flex shrink-0 items-center gap-2">
            <ModeToggle />
            <Button variant="outline" size="sm" onClick={() => signOut()}>
              Sign out
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-6 sm:px-6">
        <JournalForm />
        <PastMoodsList />
        <MoodDashboard />
      </main>
    </div>
  );
}
