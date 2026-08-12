'use client';
import Link from 'next/link';

export default function RestaurantsPage() {
  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '60px 16px 40px' }}>
        <Link href="/" style={{ fontSize: 14, color: 'var(--ios-blue)', marginBottom: 16, display: 'inline-block' }}>← Back</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', color: '#EBEBF5', marginBottom: 8 }}>Restaurants</h1>
        <p style={{ fontSize: 15, color: 'rgba(235,235,245,0.55)', marginBottom: 24 }}>
          Restaurant directory coming soon. Share a plate rating to get started!
        </p>
        <Link href="/post" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '12px 28px', borderRadius: 14, fontSize: 15, fontWeight: 600,
          background: '#0A84FF', color: '#fff', textDecoration: 'none',
        }}>⭐ Post a Plate</Link>
      </div>
    </div>
  );
}
