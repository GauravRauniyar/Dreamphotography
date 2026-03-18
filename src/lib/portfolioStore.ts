"use client";

export interface PortfolioItem {
  id: string;
  category: string;
  imageUrl: string;
  title: string;
  height: string;
  createdAt: string;
}

export const CATEGORIES = [
  "Wedding",
  "Engagement",
  "Haldi",
  "Mehendi",
  "Couple Portraits",
  "Candid Moments",
  "Pre-Wedding",
  "Reception",
] as const;

export type Category = (typeof CATEGORIES)[number];

const STORAGE_KEY = "dream_portfolio_items";

// Default portfolio items (seed data)
const DEFAULT_ITEMS: PortfolioItem[] = [
  { id: "default-1", category: "Wedding", imageUrl: "/uploads/portfolio-1773510920015.jpeg", title: "Bride Khushi Gupta", height: "h-[400px]", createdAt: new Date().toISOString() },
  { id: "default-2", category: "Haldi", imageUrl: "/uploads/portfolio-1773559059130.jpeg", title: "Haldi Ceremony", height: "h-[300px]", createdAt: new Date().toISOString() },
  { id: "default-3", category: "Wedding", imageUrl: "/uploads/portfolio-1773510955279.jpeg", title: "Elegant Bride", height: "h-[500px]", createdAt: new Date().toISOString() },
  { id: "default-4", category: "Engagement", imageUrl: "/uploads/portfolio-1773509421516.jpeg", title: "Engaged - Uday & Preety", height: "h-[250px]", createdAt: new Date().toISOString() },
  { id: "default-5", category: "Couple Portraits", imageUrl: "/uploads/portfolio-1773510011698.jpeg", title: "Couple Portrait", height: "h-[450px]", createdAt: new Date().toISOString() },
  { id: "default-6", category: "Wedding", imageUrl: "/uploads/portfolio-1773511082209.jpeg", title: "Groom Getting Ready", height: "h-[350px]", createdAt: new Date().toISOString() },
  { id: "default-7", category: "Haldi", imageUrl: "/uploads/portfolio-1773559088284.jpeg", title: "Haldi Memories", height: "h-[300px]", createdAt: new Date().toISOString() },
  { id: "default-8", category: "Wedding", imageUrl: "/uploads/portfolio-1773511119814.jpeg", title: "The Groom Aura", height: "h-[450px]", createdAt: new Date().toISOString() },
  { id: "default-9", category: "Haldi", imageUrl: "/uploads/portfolio-1773559123373.jpeg", title: "Haldi Fun", height: "h-[400px]", createdAt: new Date().toISOString() },
  { id: "default-10", category: "Wedding", imageUrl: "/uploads/portfolio-1773510989591.jpeg", title: "Bridal Portrait", height: "h-[350px]", createdAt: new Date().toISOString() },
  { id: "default-11", category: "Haldi", imageUrl: "/uploads/portfolio-1773559166753.jpeg", title: "Haldi Tradition", height: "h-[450px]", createdAt: new Date().toISOString() },
  { id: "default-12", category: "Wedding", imageUrl: "/uploads/portfolio-1773559304612.jpeg", title: "Bride Nisha", height: "h-[500px]", createdAt: new Date().toISOString() },
  { id: "default-13", category: "Wedding", imageUrl: "/uploads/portfolio-1773566074201.jpeg", title: "Anushka Bride", height: "h-[400px]", createdAt: new Date().toISOString() },
  { id: "default-14", category: "Wedding", imageUrl: "/uploads/portfolio-1773565853900.jpeg", title: "Bridal Preparation", height: "h-[350px]", createdAt: new Date().toISOString() },
];

const HEIGHTS = ["h-[250px]", "h-[300px]", "h-[350px]", "h-[400px]", "h-[450px]", "h-[500px]"];

export function getRandomHeight(): string {
  return HEIGHTS[Math.floor(Math.random() * HEIGHTS.length)];
}

export function getPortfolioItems(): PortfolioItem[] {
  if (typeof window === "undefined") return DEFAULT_ITEMS;
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ITEMS));
    return DEFAULT_ITEMS;
  }
  
  try {
    const items = JSON.parse(stored) as PortfolioItem[];
    
    // Check if we need to migrate from old defaults (sonuabout placeholders)
    // or if the list is empty (which the user might consider "deleted")
    const isOldDefaults = items.length > 0 && items.every(item => item.id.startsWith('default-') && item.imageUrl.includes('sonuabout'));
    const isEmpty = items.length === 0;

    if (isOldDefaults || isEmpty) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ITEMS));
      return DEFAULT_ITEMS;
    }

    return items;
  } catch {
    return DEFAULT_ITEMS;
  }
}

export function addPortfolioItem(item: Omit<PortfolioItem, "id" | "createdAt">): PortfolioItem {
  const items = getPortfolioItems();
  const newItem: PortfolioItem = {
    ...item,
    id: `portfolio-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  };
  items.unshift(newItem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  return newItem;
}

export function deletePortfolioItem(id: string): void {
  const items = getPortfolioItems().filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function updatePortfolioItem(id: string, updates: Partial<PortfolioItem>): void {
  const items = getPortfolioItems().map((item) =>
    item.id === id ? { ...item, ...updates } : item
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function getItemsByCategory(category: string): PortfolioItem[] {
  const items = getPortfolioItems();
  if (category === "All") return items;
  return items.filter((item) => item.category === category);
}

export function getCategoryStats(): Record<string, number> {
  const items = getPortfolioItems();
  const stats: Record<string, number> = {};
  CATEGORIES.forEach((cat) => {
    stats[cat] = items.filter((item) => item.category === cat).length;
  });
  return stats;
}
