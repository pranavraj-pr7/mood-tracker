/**
 * Mood entry stored in Firestore
 */
export type MoodEntry = {
  id: string;
  mood: string; // "great" | "good" | "okay" | "low" | "bad"
  note?: string;
  createdAt: { seconds: number; nanoseconds: number };
  insights?: MoodInsight;
};

/**
 * AI-generated insight from Groq
 */
export type MoodInsight = {
  summary: string;
  emoji: string;
  tip: string;
};
