/**
 * Map emoji to mood color classes (happy=green, sad=red, etc.)
 */
const EMOJI_TO_COLOR: Record<string, string> = {
  "😊": "border-green-500/30 bg-green-500/10 dark:bg-green-500/20",
  "😄": "border-green-500/30 bg-green-500/10 dark:bg-green-500/20",
  "🙂": "border-green-500/30 bg-green-500/10 dark:bg-green-500/20",
  "🤗": "border-green-500/30 bg-green-500/10 dark:bg-green-500/20",
  "😁": "border-green-500/30 bg-green-500/10 dark:bg-green-500/20",
  "🥰": "border-green-500/30 bg-green-500/10 dark:bg-green-500/20",
  "💙": "border-blue-500/30 bg-blue-500/10 dark:bg-blue-500/20",
  "💚": "border-green-500/30 bg-green-500/10 dark:bg-green-500/20",
  "❤️": "border-rose-500/30 bg-rose-500/10 dark:bg-rose-500/20",
  "😢": "border-red-500/30 bg-red-500/10 dark:bg-red-500/20",
  "😔": "border-red-500/30 bg-red-500/10 dark:bg-red-500/20",
  "😞": "border-red-500/30 bg-red-500/10 dark:bg-red-500/20",
  "😭": "border-red-500/30 bg-red-500/10 dark:bg-red-500/20",
  "😰": "border-amber-500/30 bg-amber-500/10 dark:bg-amber-500/20",
  "😓": "border-amber-500/30 bg-amber-500/10 dark:bg-amber-500/20",
  "😐": "border-muted bg-muted/50",
  "😶": "border-muted bg-muted/50",
};

const DEFAULT_COLOR = "border-primary/20 bg-primary/5 dark:bg-primary/10";

export function getMoodColorClasses(emoji: string | undefined | null): string {
  if (!emoji) return DEFAULT_COLOR;
  return EMOJI_TO_COLOR[emoji] ?? DEFAULT_COLOR;
}
