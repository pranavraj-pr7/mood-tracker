"use client";

import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getMoodColorClasses } from "@/lib/moodColors";
import { toast } from "sonner";

type MoodDoc = {
  id: string;
  userId: string;
  text: string;
  timestamp: { seconds: number } | null;
  moodInsight: { summary?: string; emoji?: string; tip?: string } | null;
};

function formatDate(timestamp: { seconds: number } | null): string {
  if (!timestamp?.seconds) return "—";
  const d = new Date(timestamp.seconds * 1000);
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function textSnippet(text: string, maxLen = 120): string {
  if (!text) return "";
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trim() + "…";
}

/**
 * Realtime list of past moods from Firestore
 */
export function PastMoodsList() {
  const { user } = useAuth();
  const [moods, setMoods] = useState<MoodDoc[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "moods"),
      where("userId", "==", user.uid),
      orderBy("timestamp", "desc"),
      limit(50)
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        setMoods(
          snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
            timestamp: d.data().timestamp,
            moodInsight: d.data().moodInsight ?? null,
          })) as MoodDoc[]
        );
        setLoading(false);
      },
      (err) => {
        console.error(err);
        toast.error("Could not load past entries");
        setLoading(false);
      }
    );

    return () => unsub();
  }, [user]);

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </CardContent>
      </Card>
    );
  }

  if (moods.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Past entries</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No entries yet. Submit a journal entry above!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Past entries</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {moods.map((m) => (
            <li key={m.id}>
              <Card
                className={`${getMoodColorClasses(m.moodInsight?.emoji)} border`}
              >
                <CardContent className="pt-4">
                  <p className="text-xs text-muted-foreground">
                    {formatDate(m.timestamp)}
                  </p>
                  <p className="mt-1 text-sm">{textSnippet(m.text)}</p>
                  {m.moodInsight && (
                    <div className="mt-2 rounded-md bg-muted/50 p-2 text-sm">
                      {m.moodInsight.emoji && (
                        <span className="mr-1">{m.moodInsight.emoji}</span>
                      )}
                      {m.moodInsight.summary && (
                        <p className="italic">{m.moodInsight.summary}</p>
                      )}
                      {m.moodInsight.tip && (
                        <p className="mt-0.5 text-muted-foreground">
                          Tip: {m.moodInsight.tip}
                        </p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
