"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MOODS = [
  { id: "great", label: "Great", emoji: "😊" },
  { id: "good", label: "Good", emoji: "🙂" },
  { id: "okay", label: "Okay", emoji: "😐" },
  { id: "low", label: "Low", emoji: "😔" },
  { id: "bad", label: "Bad", emoji: "😢" },
] as const;

type MoodId = (typeof MOODS)[number]["id"];

/**
 * Mood picker - click to select how you feel
 */
export function MoodPicker({
  value,
  onChange,
  disabled,
}: {
  value: MoodId | null;
  onChange: (mood: MoodId) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {MOODS.map((m) => (
        <Button
          key={m.id}
          type="button"
          variant={value === m.id ? "default" : "outline"}
          size="lg"
          onClick={() => onChange(m.id)}
          disabled={disabled}
          className={cn(
            "flex flex-col gap-0.5 h-auto py-3 px-4",
            value === m.id && "ring-2 ring-primary ring-offset-2"
          )}
        >
          <span className="text-2xl">{m.emoji}</span>
          <span className="text-xs font-medium">{m.label}</span>
        </Button>
      ))}
    </div>
  );
}
