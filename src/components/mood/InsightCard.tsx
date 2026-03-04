"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getMoodColorClasses } from "@/lib/moodColors";
import type { MoodInsight } from "@/types/mood";

/**
 * Shows AI-generated insight (emoji, summary, tip)
 */
export function InsightCard({
  insight,
  loading,
}: {
  insight: MoodInsight | null;
  loading: boolean;
}) {
  if (!insight && !loading) return null;

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-24" />
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </CardContent>
      </Card>
    );
  }

  if (!insight) return null;

  const colorClasses = getMoodColorClasses(insight.emoji);

  return (
    <Card className={colorClasses}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <span>{insight.emoji}</span>
          Your insight
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm">{insight.summary}</p>
        <p className="text-sm text-muted-foreground">
          <strong>Tip:</strong> {insight.tip}
        </p>
      </CardContent>
    </Card>
  );
}
