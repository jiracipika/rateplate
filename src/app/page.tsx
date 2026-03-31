'use client';
import Link from 'next/link';

const FEATURES = [
  { label: 'Feed', href: '/feed', icon: '✨', desc: 'Feed feature coming soon' },
  { label: 'Dish Detail', href: '/dishes', icon: '✨', desc: 'Dish Detail feature coming soon' },
  { label: 'Restaurants', href: '/restaurants', icon: '✨', desc: 'Restaurants feature coming soon' },
  { label: 'Restaurant', href: '/restaurants', icon: '✨', desc: 'Restaurant feature coming soon' }
];

export default function Landing() {
  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      <div style={{
        background: 'linear-gradient(135deg, #1C1C1E 0%, #2C2C2E 100%)',
        padding: '100px 24px 60px',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 60%)' }} />
        <div style={{ fontSize: 56, marginBottom: 16, position: 'relative' }}>🍽️</div>
        <h1 style={{ fontSize: 36, fontWeight: 700, color: '#EBEBF5', letterSpacing: '-1px', position: 'relative', marginBottom: 8 }}>
          Rateplate
        </h1>
        <p style={{ fontSize: 16, color: 'rgba(235,235,245,0.6)', position: 'relative', maxWidth: 400, margin: '0 auto 28px', lineHeight: 1.5 }}>
          Rate plating, not just taste
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', position: 'relative' }}>
          <Link href="/feed" style={{
            height: 48, borderRadius: 14, padding: '0 28px',
            background: '#fff', color: '#333', fontSize: 16, fontWeight: 600,
            display: 'inline-flex', alignItems: 'center', textDecoration: 'none',
            boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
          }}>
            Get Started
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '40px 16px' }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.4px', marginBottom: 20, color: '#EBEBF5' }}>Features</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
          {FEATURES.map(f => (
            <Link key={f.href} href={f.href} style={{
              padding: 20, borderRadius: 16, background: '#1C1C1E',
              boxShadow: '0 1px 3px rgba(255,255,255,0.05)',
              textDecoration: 'none',
              transition: 'transform var(--ios-transition, 0.25s cubic-bezier(0.25,0.1,0.25,1)), box-shadow var(--ios-transition, 0.25s cubic-bezier(0.25,0.1,0.25,1))',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--ios-shadow-hover)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 1px 3px rgba(255,255,255,0.05)'; }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#EBEBF5', marginBottom: 4 }}>{f.label}</div>
              <div style={{ fontSize: 13, color: 'rgba(235,235,245,0.55)', lineHeight: 1.4 }}>{f.desc}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}