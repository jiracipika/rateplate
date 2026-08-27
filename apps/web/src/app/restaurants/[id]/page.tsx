'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getPosts, type PlatePost } from '@/lib/posts';

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(iso));
}

export default function RestaurantPage() {
  const params = useParams<{ id: string }>();
  const slug = params?.id ?? '';

  let posts: PlatePost[] = [];
  try {
    posts = getPosts().filter(
      (post) => post.restaurant.trim() && encodeURIComponent(post.restaurant.trim().toLowerCase().replace(/\s+/g, '-')) === slug,
    );
    posts.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    posts = [];
  }

  if (posts.length === 0) {
    return (
      <div style={{ background: '#000', minHeight: '100vh' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', padding: '60px 16px 40px', textAlign: 'center' }}>
          <Link href="/restaurants" style={{ fontSize: 14, color: 'var(--ios-blue)', display: 'inline-block', marginBottom: 24 }}>← All restaurants</Link>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: '#EBEBF5' }}>Restaurant not found</h1>
          <p style={{ fontSize: 14, color: 'rgba(235,235,245,0.55)', marginTop: 8 }}>
            No plates rated here on this device yet.
          </p>
        </div>
      </div>
    );
  }

  const avgPlating = posts.reduce((sum, p) => sum + p.platingScore, 0) / posts.length;
  const avgTaste = posts.reduce((sum, p) => sum + p.tasteScore, 0) / posts.length;

  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '60px 16px 40px' }}>
        <Link href="/restaurants" style={{ fontSize: 14, color: 'var(--ios-blue)', marginBottom: 16, display: 'inline-block' }}>← All restaurants</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', color: '#EBEBF5', marginBottom: 4 }}>{posts[0].restaurant}</h1>
        <p style={{ fontSize: 15, color: 'rgba(235,235,245,0.55)', marginBottom: 20 }}>
          🎨 avg plating {avgPlating.toFixed(1)}/10 · 👅 avg taste {avgTaste.toFixed(1)}/10 · {posts.length} plate{posts.length === 1 ? '' : 's'}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {posts.map((post) => (
            <article key={post.id} style={{ padding: 16, borderRadius: 16, background: '#1C1C1E', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <strong style={{ fontSize: 15, color: '#EBEBF5' }}>{post.dishName}</strong>
                <span style={{ fontSize: 13, fontWeight: 700, color: post.platingScore >= 8 ? '#32D74B' : post.platingScore >= 6 ? '#FFD60A' : '#FF6B6B' }}>
                  🎨 {post.platingScore}/10
                </span>
              </div>
              {post.comment && (
                <p style={{ fontSize: 13, color: 'rgba(235,235,245,0.75)', marginTop: 6, lineHeight: 1.45 }}>{post.comment}</p>
              )}
              <p style={{ fontSize: 11, color: 'rgba(235,235,245,0.4)', marginTop: 8 }}>👅 taste {post.tasteScore}/10 · {formatDate(post.createdAt)}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
