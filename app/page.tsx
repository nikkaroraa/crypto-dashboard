"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bell, Flame, Menu, Plus, RefreshCw, Search, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { defaultSources } from "@/lib/default-sources";
import { isWithinTime, sourceTypeBadgeClass, stripHtml, timeAgo, trendKeywords } from "@/lib/feed-utils";
import { getKeywords, getSources, saveKeywords, saveSources } from "@/lib/storage";
import { FeedItem, Source, SourceType, TimeFilter } from "@/lib/types";

const sourceTypeOrder: SourceType[] = ["news", "reddit", "blog", "research", "defi", "governance"];

export default function Page() {
  const [sources, setSources] = useState<Source[]>([]);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorCount, setErrorCount] = useState(0);
  const [search, setSearch] = useState("");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("24h");
  const [activeTypes, setActiveTypes] = useState<Set<SourceType>>(new Set(sourceTypeOrder));
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);
  const [newKeyword, setNewKeyword] = useState("");
  const [newSource, setNewSource] = useState({ name: "", url: "", type: "news" as SourceType });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setSources(getSources());
    setKeywords(getKeywords());
  }, []);

  const fetchFeeds = useCallback(async () => {
    const enabled = sources.filter((s) => s.enabled);
    if (!enabled.length) {
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    let errors = 0;
    const merged: FeedItem[] = [];

    const results = await Promise.allSettled(
      enabled.map(async (source) => {
        try {
          const res = await fetch(`/api/fetch-feed?url=${encodeURIComponent(source.url)}`);
          const data = await res.json();
          if (!res.ok || data.error) throw new Error(data.error || "Fetch failed");

          return (data.items || []).map((item: { title: string; link: string; description?: string; pubDate: string; guid: string }) => {
            const title = stripHtml(item.title);
            const description = stripHtml(item.description || "");
            const hay = `${title} ${description}`.toLowerCase();
            const matched = keywords.filter((k) => hay.includes(k.toLowerCase()));
            return {
              id: `${source.id}-${item.guid || item.link || item.title}`,
              title,
              link: item.link,
              description,
              pubDate: item.pubDate,
              source: { id: source.id, name: source.name, type: source.type },
              matchedKeywords: matched,
            } as FeedItem;
          });
        } catch {
          errors++;
          return [];
        }
      })
    );

    results.forEach((r) => r.status === "fulfilled" && merged.push(...r.value));
    merged.sort((a, b) => +new Date(b.pubDate) - +new Date(a.pubDate));

    const seen = new Set<string>();
    const deduped = merged.filter((item) => {
      const key = item.title.toLowerCase().slice(0, 80);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    setItems(deduped);
    setErrorCount(errors);
    setLastRefresh(new Date());
    setLoading(false);
  }, [sources, keywords]);

  useEffect(() => {
    if (sources.length) fetchFeeds();
    intervalRef.current = setInterval(fetchFeeds, 5 * 60 * 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [sources.length, fetchFeeds]);

  const filteredItems = useMemo(() => items.filter((item) => {
    if (!activeTypes.has(item.source.type)) return false;
    if (!isWithinTime(item.pubDate, timeFilter)) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return item.title.toLowerCase().includes(q) || (item.description || "").toLowerCase().includes(q);
  }), [items, activeTypes, timeFilter, search]);

  const stats = useMemo(() => {
    const hourAgo = Date.now() - 3600000;
    const lastHour = items.filter((i) => +new Date(i.pubDate) >= hourAgo).length;
    const map = new Map<string, number>();
    items.forEach((i) => map.set(i.source.name, (map.get(i.source.name) || 0) + 1));
    const top = [...map.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
    return { total: items.length, lastHour, topSource: top };
  }, [items]);

  const trends = useMemo(() => trendKeywords(items, keywords), [items, keywords]);

  const toggleSource = (id: string) => {
    const next = sources.map((s) => s.id === id ? { ...s, enabled: !s.enabled } : s);
    setSources(next); saveSources(next);
  };

  const removeSource = (id: string) => {
    const next = sources.filter((s) => s.id !== id);
    setSources(next); saveSources(next);
  };

  const toggleType = (type: SourceType) => {
    const next = new Set(activeTypes);
    next.has(type) ? next.delete(type) : next.add(type);
    setActiveTypes(next);
  };

  const addKeyword = () => {
    const kw = newKeyword.trim();
    if (!kw || keywords.includes(kw)) return;
    const next = [...keywords, kw];
    setKeywords(next); saveKeywords(next); setNewKeyword("");
  };

  const removeKeyword = (kw: string) => {
    const next = keywords.filter((k) => k !== kw);
    setKeywords(next); saveKeywords(next);
  };

  const addSource = () => {
    if (!newSource.name.trim() || !newSource.url.trim()) return;
    const source: Source = {
      id: `custom-${Date.now()}`,
      name: newSource.name.trim(),
      url: newSource.url.trim(),
      type: newSource.type,
      enabled: true,
    };
    const next = [...sources, source];
    setSources(next); saveSources(next);
    setNewSource({ name: "", url: "", type: "news" });
  };

  const Sidebar = (
    <div className="space-y-4">
      <Card className="bg-zinc-900 border-zinc-800 rounded-lg shadow-sm">
        <CardHeader className="p-4 pb-2"><CardTitle className="text-sm">Filters</CardTitle></CardHeader>
        <CardContent className="p-4 pt-2 space-y-3">
          <div className="relative">
            <Search className="size-4 absolute left-2 top-2.5 text-zinc-500" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" className="pl-8 bg-zinc-950 border-zinc-800" />
          </div>
          <Select value={timeFilter} onValueChange={(v) => setTimeFilter(v as TimeFilter)}>
            <SelectTrigger className="bg-zinc-950 border-zinc-800"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">Last hour</SelectItem>
              <SelectItem value="24h">Last 24 hours</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
          <Separator className="bg-zinc-800" />
          <div className="grid grid-cols-2 gap-2">
            {sourceTypeOrder.map((type) => (
              <Button key={type} variant="outline" size="sm" onClick={() => toggleType(type)} className={`justify-start border-zinc-800 ${activeTypes.has(type) ? "bg-zinc-800" : "bg-zinc-950"}`}>
                {type}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-zinc-900 border-zinc-800 rounded-lg shadow-sm">
        <CardHeader className="p-4 pb-2"><CardTitle className="text-sm">Keywords</CardTitle></CardHeader>
        <CardContent className="p-4 pt-2 space-y-3">
          <div className="flex gap-2">
            <Input value={newKeyword} onChange={(e) => setNewKeyword(e.target.value)} placeholder="Add keyword" className="bg-zinc-950 border-zinc-800" />
            <Button size="icon" onClick={addKeyword}><Plus className="size-4" /></Button>
          </div>
          <div className="flex flex-wrap gap-1">
            {keywords.map((kw) => <Badge key={kw} onClick={() => removeKeyword(kw)} className="cursor-pointer bg-zinc-800 hover:bg-zinc-700">{kw}</Badge>)}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-zinc-900 border-zinc-800 rounded-lg shadow-sm">
        <CardHeader className="p-4 pb-2"><CardTitle className="text-sm">Sources ({sources.length})</CardTitle></CardHeader>
        <CardContent className="p-4 pt-2 space-y-2">
          <Dialog>
            <DialogTrigger render={<Button className="w-full" variant="outline" />}><Plus className="size-4 mr-1" />Add Source</DialogTrigger>
            <DialogContent className="bg-zinc-900 border-zinc-800">
              <DialogHeader><DialogTitle>Add Source</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <Input placeholder="Name" value={newSource.name} onChange={(e) => setNewSource((p) => ({ ...p, name: e.target.value }))} className="bg-zinc-950 border-zinc-800" />
                <Input placeholder="RSS URL" value={newSource.url} onChange={(e) => setNewSource((p) => ({ ...p, url: e.target.value }))} className="bg-zinc-950 border-zinc-800" />
                <Select value={newSource.type} onValueChange={(v) => setNewSource((p) => ({ ...p, type: v as SourceType }))}>
                  <SelectTrigger className="bg-zinc-950 border-zinc-800"><SelectValue /></SelectTrigger>
                  <SelectContent>{sourceTypeOrder.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
                <Button onClick={addSource} className="w-full">Save source</Button>
              </div>
            </DialogContent>
          </Dialog>
          <ScrollArea className="h-72 pr-2">
            <div className="space-y-2">
              {sources.map((source) => (
                <div key={source.id} className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-950 p-2">
                  <Checkbox checked={source.enabled} onCheckedChange={() => toggleSource(source.id)} />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs truncate">{source.name}</p>
                    <p className="text-[10px] text-zinc-500 uppercase">{source.type}</p>
                  </div>
                  {!defaultSources.find((s) => s.id === source.id) && <Button size="sm" variant="ghost" onClick={() => removeSource(source.id)}>x</Button>}
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-[1400px] p-4 md:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Crypto & DeFi Intelligence</h1>
            <p className="text-sm text-zinc-400">Realtime aggregation across news, Reddit, blogs, governance, and research</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-zinc-700 text-zinc-400">{lastRefresh ? `Updated ${lastRefresh.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : "Waiting"}</Badge>
            {errorCount > 0 && <Badge className="bg-red-500/10 text-red-400 border border-red-500/20"><Bell className="size-3 mr-1" />{errorCount} feed errors</Badge>}
            <Button onClick={fetchFeeds} disabled={loading}><RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} /></Button>
            <Sheet>
              <SheetTrigger render={<Button variant="outline" className="md:hidden border-zinc-800" />}><Menu className="size-4" /></SheetTrigger>
              <SheetContent side="left" className="w-[90vw] bg-zinc-950 border-zinc-800">
                <SheetHeader><SheetTitle>Controls</SheetTitle></SheetHeader>
                <div className="mt-4">{Sidebar}</div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Card className="bg-zinc-900 border-zinc-800 rounded-lg"><CardContent className="p-4"><p className="text-xs text-zinc-400">Total items</p><p className="text-xl font-bold tracking-tight">{stats.total}</p></CardContent></Card>
          <Card className="bg-zinc-900 border-zinc-800 rounded-lg"><CardContent className="p-4"><p className="text-xs text-zinc-400">Items last hour</p><p className="text-xl font-bold tracking-tight">{stats.lastHour}</p></CardContent></Card>
          <Card className="bg-zinc-900 border-zinc-800 rounded-lg"><CardContent className="p-4"><p className="text-xs text-zinc-400">Most active source</p><p className="text-base font-bold tracking-tight truncate">{stats.topSource}</p></CardContent></Card>
        </div>

        <Card className="mb-4 bg-zinc-900 border-zinc-800 rounded-lg">
          <CardContent className="p-4 flex items-center gap-2 flex-wrap">
            <TrendingUp className="size-4 text-zinc-400" />
            <span className="text-sm text-zinc-400">Trending (24h):</span>
            {trends.length ? trends.map(([kw, count]) => (
              <Badge key={kw} className="bg-zinc-800 border border-zinc-700 text-zinc-200"><Flame className="size-3 mr-1 text-amber-400" />{kw} ({count})</Badge>
            )) : <span className="text-sm text-zinc-500">No trends yet</span>}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-4">
          <aside className="hidden md:block">{Sidebar}</aside>
          <section className="space-y-3">
            {loading && !items.length ? Array.from({ length: 8 }).map((_, i) => (
              <Card key={i} className="bg-zinc-900 border-zinc-800 rounded-lg"><CardContent className="p-4 space-y-2"><Skeleton className="h-4 w-24 bg-zinc-800" /><Skeleton className="h-5 w-full bg-zinc-800" /><Skeleton className="h-4 w-5/6 bg-zinc-800" /></CardContent></Card>
            )) : filteredItems.map((item) => (
              <a href={item.link} target="_blank" rel="noreferrer" key={item.id}>
                <Card className="bg-zinc-900 border-zinc-800 hover:bg-zinc-900/80 transition-colors rounded-lg">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge className={`${sourceTypeBadgeClass(item.source.type)} border`}>{item.source.type}</Badge>
                      <span className="text-xs text-zinc-500">{item.source.name}</span>
                      <span className="ml-auto text-xs text-zinc-500">{timeAgo(item.pubDate)}</span>
                    </div>
                    <h3 className="font-semibold tracking-tight line-clamp-2">{item.title}</h3>
                    {item.description && <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">{item.description}</p>}
                    {!!item.matchedKeywords.length && (
                      <div className="flex flex-wrap gap-1">
                        {item.matchedKeywords.map((kw) => <Badge key={`${item.id}-${kw}`} className="bg-red-500/10 text-red-400 border border-red-500/20">{kw}</Badge>)}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </a>
            ))}
            {!loading && filteredItems.length === 0 && (
              <Card className="bg-zinc-900 border-zinc-800 rounded-lg"><CardContent className="p-8 text-center text-zinc-400">No items found. Adjust filters or enable more sources.</CardContent></Card>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
