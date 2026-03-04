"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { MoodEntry } from "@/types/mood";

const MOOD_EMOJI: Record<string, string> = {
  great: "😊",
  good: "🙂",
  okay: "😐",
  low: "😔",
  bad: "😢",
};

function formatDate(createdAt: { seconds: number } | { toMillis: () => number }) {
  const seconds =
    "seconds" in createdAt
      ? createdAt.seconds
      : Math.floor(createdAt.toMillis() / 1000);
  const d = new Date(seconds * 1000);
  const now = new Date();
  const today =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();
  if (today) {
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return d.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * List of past mood entries
 */
export function MoodHistory({
  entries,
  loading,
}: {
  entries: MoodEntry[];
  loading: boolean;
}) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </CardContent>
      </Card>
    );
  }

  if (entries.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>History</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No entries yet. Log your first mood above!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>History</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {entries.map((e) => (
            <li
              key={e.id}
              className="flex items-start gap-3 rounded-lg border p-3"
            >
              <span className="text-2xl">
                {e.insights?.emoji ?? MOOD_EMOJI[e.mood] ?? "😐"}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium capitalize">{e.mood}</p>
                {e.note && (
                  <p className="text-sm text-muted-foreground">{e.note}</p>
                )}
                {e.insights?.summary && (
                  <p className="mt-1 text-sm text-muted-foreground italic">
                    {e.insights.summary}
                  </p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatDate(e.createdAt)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
