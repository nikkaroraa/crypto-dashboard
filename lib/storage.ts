"use client";

import { defaultKeywords, defaultSources } from "./default-sources";
import { Source } from "./types";

const SOURCES_KEY = "crypto-dashboard-sources";
const KEYWORDS_KEY = "crypto-dashboard-keywords";

export function getSources(): Source[] {
  if (typeof window === "undefined") return defaultSources;
  const raw = localStorage.getItem(SOURCES_KEY);
  if (!raw) {
    localStorage.setItem(SOURCES_KEY, JSON.stringify(defaultSources));
    return defaultSources;
  }
  return JSON.parse(raw);
}

export function saveSources(sources: Source[]) {
  localStorage.setItem(SOURCES_KEY, JSON.stringify(sources));
}

export function getKeywords(): string[] {
  if (typeof window === "undefined") return defaultKeywords;
  const raw = localStorage.getItem(KEYWORDS_KEY);
  if (!raw) {
    localStorage.setItem(KEYWORDS_KEY, JSON.stringify(defaultKeywords));
    return defaultKeywords;
  }
  return JSON.parse(raw);
}

export function saveKeywords(keywords: string[]) {
  localStorage.setItem(KEYWORDS_KEY, JSON.stringify(keywords));
}
