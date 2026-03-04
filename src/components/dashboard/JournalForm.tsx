"use client";

import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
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
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

/**
 * Journal entry form - saves to Firestore 'moods' collection
 */
export function JournalForm() {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !text.trim()) return;
    setLoading(true);
    try {
      const trimmed = text.trim();
      let moodInsight: { summary: string; emoji: string; tip: string } | null =
        null;

      const res = await fetch("/api/insight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          summary?: string;
          emoji?: string;
          tip?: string;
        };
        moodInsight = {
          summary: data.summary ?? "",
          emoji: data.emoji ?? "💙",
          tip: data.tip ?? "",
        };
      }

      await addDoc(collection(db, "moods"), {
        userId: user.uid,
        text: trimmed,
        timestamp: serverTimestamp(),
        moodInsight,
      });
      setText("");
    } catch (err) {
      console.error(err);
      toast.error("Failed to save entry. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Journal entry</CardTitle>
        <CardDescription>Write how you&apos;re feeling</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="What's on your mind?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={loading}
            rows={4}
            className="resize-none"
          />
          <Button type="submit" disabled={!text.trim() || loading}>
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Submit"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
