'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { groupByRestaurant, getPosts, nameToSlug } from '@/lib/posts';

export default function RestaurantsPage() {
  const [groups, setGroups] = useState<ReturnType<typeof groupByRestaurant>>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setGroups(groupByRestaurant(getPosts()));
    setHydrated(true);
  }, []);

  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '60px 16px 40px' }}>
        <Link href="/" style={{ fontSize: 14, color: 'var(--ios-blue)', marginBottom: 16, display: 'inline-block' }}>← Back</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', color: '#EBEBF5', marginBottom: 4 }}>Restaurants</h1>
        <p style={{ fontSize: 15, color: 'rgba(235,235,245,0.55)', marginBottom: 24 }}>
          Restaurants from your plate ratings, ranked by rating count.
        </p>

        {groups.length === 0 && hydrated ? (
          <div style={{ textAlign: 'center', padding: '48px 16px', border: '2px dashed rgba(255,255,255,0.12)', borderRadius: 20 }}>
            <div style={{ fontSize: 44, marginBottom: 12 }}>🏪</div>
            <h2 style={{ fontSize: 18, fontWeight: 600, color: '#EBEBF5', marginBottom: 6 }}>No restaurants yet</h2>
            <p style={{ fontSize: 14, color: 'rgba(235,235,245,0.55)', marginBottom: 20 }}>
              Rate a plate and include the restaurant to build this directory.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {groups.map(({ restaurant, posts, avgPlating, avgTaste }) => (
              <Link
                key={restaurant}
                href={`/restaurants/${nameToSlug(restaurant)}`}
                style={{
                  padding: 18, borderRadius: 16, background: '#1C1C1E',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  textDecoration: 'none',
                }}
              >
                <div>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: '#EBEBF5', margin: 0 }}>{restaurant}</h2>
                  <p style={{ fontSize: 12, color: 'rgba(235,235,245,0.55)', marginTop: 4 }}>
                    {posts.length} plate{posts.length === 1 ? '' : 's'} rated
                  </p>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 17, fontWeight: 700, color: '#FFD60A' }}>🎨 {avgPlating.toFixed(1)}</div>
                  <div style={{ fontSize: 11, color: 'rgba(235,235,245,0.45)' }}>avg plating · 👅 {avgTaste.toFixed(1)}</div>
                </div>
              </Link>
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
