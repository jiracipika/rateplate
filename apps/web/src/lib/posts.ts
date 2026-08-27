'use client';

export interface PlatePost {
  id: string;
  dishName: string;
  restaurant: string;
  category: string;
  platingScore: number;
  tasteScore: number;
  comment: string;
  image?: string | null;
  createdAt: string;
}

const KEY = 'rateplate_posts';

export function getPosts(): PlatePost[] {
  if (typeof window === 'undefined') return [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is PlatePost =>
        !!item &&
        typeof item === 'object' &&
        typeof (item as PlatePost).id === 'string' &&
        typeof (item as PlatePost).dishName === 'string' &&
        typeof (item as PlatePost).platingScore === 'number' &&
        typeof (item as PlatePost).tasteScore === 'number',
    );
  } catch {
    return [];
  }
}

export function savePost(post: PlatePost): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const posts = getPosts();
    localStorage.setItem(KEY, JSON.stringify([post, ...posts]));
    return true;
  } catch {
    return false;
  }
}

/** Group posts by normalized restaurant name. */
export function groupByRestaurant(posts: PlatePost[]): {
  restaurant: string;
  posts: PlatePost[];
  avgPlating: number;
  avgTaste: number;
}[] {
  const map = new Map<string, PlatePost[]>();
  for (const post of posts) {
    const name = post.restaurant.trim();
    if (!name) continue;
    const key = name.toLowerCase();
    const bucket = map.get(key) ?? [];
    bucket.push(post);
    map.set(key, bucket);
  }
  return Array.from(map.entries())
    .map(([, bucket]) => {
      const latestName = bucket[0]?.restaurant.trim() ?? '';
      return {
        restaurant: latestName,
        posts: bucket,
        avgPlating: bucket.reduce((sum, p) => sum + p.platingScore, 0) / bucket.length,
        avgTaste: bucket.reduce((sum, p) => sum + p.tasteScore, 0) / bucket.length,
      };
    })
    .sort((a, b) => b.posts.length - a.posts.length);
}

/** Stable slug for a dish or restaurant name used in dynamic route ids. */
export function nameToSlug(name: string): string {
  return encodeURIComponent(name.trim().toLowerCase().replace(/\s+/g, '-'));
}
