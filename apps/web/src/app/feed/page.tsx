'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getPosts, nameToSlug, type PlatePost } from '@/lib/posts';

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(iso));
}

function scoreColor(score: number): string {
  if (score >= 8) return '#32D74B';
  if (score >= 6) return '#FFD60A';
  return '#FF6B6B';
}

export default function FeedPage() {
  const [posts, setPosts] = useState<PlatePost[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setPosts(getPosts());
    setHydrated(true);
  }, []);

  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '60px 16px 40px' }}>
        <Link href="/" style={{ fontSize: 14, color: 'var(--ios-blue)', marginBottom: 16, display: 'inline-block' }}>← Back</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', color: '#EBEBF5', marginBottom: 4 }}>Feed</h1>
        <p style={{ fontSize: 15, color: 'rgba(235,235,245,0.55)', marginBottom: 24 }}>
          {hydrated && posts.length > 0
            ? `${posts.length} plate rating${posts.length === 1 ? '' : 's'}, newest first.`
            : 'Plate ratings from your device, newest first.'}
        </p>

        {posts.length === 0 && hydrated ? (
          <div style={{ textAlign: 'center', padding: '48px 16px', border: '2px dashed rgba(255,255,255,0.12)', borderRadius: 20 }}>
            <div style={{ fontSize: 44, marginBottom: 12 }}>🍽️</div>
            <h2 style={{ fontSize: 18, fontWeight: 600, color: '#EBEBF5', marginBottom: 6 }}>No plates rated yet</h2>
            <p style={{ fontSize: 14, color: 'rgba(235,235,245,0.55)', marginBottom: 20 }}>
              Post the first plate and it will show up right here.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {posts.map((post) => (
              <article key={post.id} style={{
                padding: 16, borderRadius: 16, background: '#1C1C1E',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex', gap: 14,
              }}>
                {post.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.image} alt={post.dishName} style={{
                    width: 72, height: 72, borderRadius: 12, objectFit: 'cover', flexShrink: 0,
                  }} />
                ) : (
                  <div aria-hidden="true" style={{
                    width: 72, height: 72, borderRadius: 12, background: '#2C2C2E',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 28, flexShrink: 0,
                  }}>🍽️</div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <h2 style={{ fontSize: 16, fontWeight: 600, color: '#EBEBF5' }}>
                      <Link href={`/dishes/${nameToSlug(post.dishName)}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {post.dishName}
                      </Link>
                    </h2>
                    <span style={{ fontSize: 13, fontWeight: 700, color: scoreColor(post.platingScore), whiteSpace: 'nowrap' }}>
                      🎨 {post.platingScore}/10
                    </span>
                  </div>
                  {post.restaurant && (
                    <p style={{ fontSize: 12, color: 'rgba(235,235,245,0.55)', marginTop: 2 }}>
                      at{' '}
                      <Link href={`/restaurants/${nameToSlug(post.restaurant)}`} style={{ color: 'var(--ios-blue)', textDecoration: 'none' }}>
                        {post.restaurant}
                      </Link>
                      {' · '}{post.category}
                    </p>
                  )}
                  {post.comment && (
                    <p style={{ fontSize: 13, color: 'rgba(235,235,245,0.75)', marginTop: 6, lineHeight: 1.45 }}>
                      {post.comment}
                    </p>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, color: 'rgba(235,235,245,0.4)' }}>
                    <span>👅 Taste {post.tasteScore}/10</span>
                    <span>{formatDate(post.createdAt)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: 28 }}>
          <Link href="/post" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '12px 28px', borderRadius: 14, fontSize: 15, fontWeight: 600,
            background: '#0A84FF', color: '#fff', textDecoration: 'none',
          }}>⭐ Post a Plate</Link>
        </div>
      </div>
    </div>
  );
}
