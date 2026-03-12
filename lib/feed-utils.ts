import { FeedItem, SourceType, TimeFilter } from "./types";

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/&[^;]+;/g, " ").replace(/\s+/g, " ").trim();
}

export function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const diff = Date.now() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "now";
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  return date.toLocaleDateString();
}

export function sourceTypeBadgeClass(type: SourceType): string {
  switch (type) {
    case "news": return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    case "reddit": return "bg-orange-500/10 text-orange-400 border-orange-500/20";
    case "blog": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    case "research": return "bg-pink-500/10 text-pink-400 border-pink-500/20";
    case "defi": return "bg-purple-500/10 text-purple-400 border-purple-500/20";
    case "governance": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  }
}

export function isWithinTime(dateStr: string, filter: TimeFilter): boolean {
  if (filter === "all") return true;
  const hours = (Date.now() - new Date(dateStr).getTime()) / 3_600_000;
  if (filter === "1h") return hours <= 1;
  if (filter === "24h") return hours <= 24;
  return hours <= 24 * 7;
}

export function trendKeywords(items: FeedItem[], keywords: string[]) {
  const dayAgo = Date.now() - 24 * 3_600_000;
  const counts = new Map<string, number>();
  const lowered = keywords.map((k) => [k, k.toLowerCase()] as const);

  for (const item of items) {
    if (new Date(item.pubDate).getTime() < dayAgo) continue;
    const hay = `${item.title} ${item.description || ""}`.toLowerCase();
    for (const [raw, low] of lowered) {
      if (hay.includes(low)) counts.set(raw, (counts.get(raw) || 0) + 1);
    }
  }

  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
}
