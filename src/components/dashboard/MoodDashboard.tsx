"use client";

import { useState, useEffect, useCallback } from "react";
import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MoodPicker } from "@/components/mood/MoodPicker";
import { MoodHistory } from "@/components/mood/MoodHistory";
import { InsightCard } from "@/components/mood/InsightCard";
import { toast } from "sonner";
import type { MoodEntry, MoodInsight } from "@/types/mood";

type MoodId = "great" | "good" | "okay" | "low" | "bad";

/**
 * Main dashboard - log mood, get AI insights, view history
 */
export function MoodDashboard() {
  const { user } = useAuth();
  const [mood, setMood] = useState<MoodId | null>(null);
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastInsight, setLastInsight] = useState<MoodInsight | null>(null);
  const [insightLoading, setInsightLoading] = useState(false);

  // Fetch mood history from Firestore (real-time)
  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "users", user.uid, "moods"),
      orderBy("createdAt", "desc"),
      limit(20)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        setEntries(
          snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
            createdAt: d.data().createdAt,
          })) as MoodEntry[]
        );
        setHistoryLoading(false);
      },
      (err) => {
        console.error(err);
        toast.error("Could not load history");
        setHistoryLoading(false);
      }
    );
    return () => unsub();
  }, [user]);

  const handleLog = useCallback(async () => {
    if (!user || !mood) return;
    setError("");
    setLoading(true);
    try {
      // 1. Get AI insights from our API
      setInsightLoading(true);
      const res = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood, note: note || undefined }),
      });
      const insight: MoodInsight | null = res.ok
        ? ((await res.json()) as MoodInsight)
        : null;
      setInsightLoading(false);

      if (insight) setLastInsight(insight);

      // 2. Save to Firestore
      await addDoc(collection(db, "users", user.uid, "moods"), {
        mood,
        note: note || null,
        createdAt: serverTimestamp(),
        insights: insight || null,
      });

      setMood(null);
      setNote("");
    } catch (err) {
      console.error(err);
      toast.error("Failed to save. Try again.");
    } finally {
      setLoading(false);
    }
  }, [user, mood, note]);

  return (
    <div className="w-full space-y-6 sm:p-2">
      <Card>
        <CardHeader>
          <CardTitle>How are you feeling?</CardTitle>
          <CardDescription>Pick a mood and add an optional note</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <MoodPicker
            value={mood}
            onChange={(m) => setMood(m as MoodId)}
            disabled={loading}
          />
          <div>
            <label
              htmlFor="note"
              className="text-sm font-medium text-muted-foreground"
            >
              Note (optional)
            </label>
            <Textarea
              id="note"
              placeholder="What's on your mind?"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              disabled={loading}
              className="mt-1"
              rows={2}
            />
          </div>
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
          <Button
            onClick={handleLog}
            disabled={!mood || loading}
            className="w-full"
          >
            {loading ? "Saving..." : "Log mood"}
          </Button>
        </CardContent>
      </Card>

      <InsightCard insight={lastInsight} loading={insightLoading} />

      <MoodHistory entries={entries} loading={historyLoading} />
    </div>
  );
}
