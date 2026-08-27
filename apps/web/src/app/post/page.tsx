'use client';
import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { savePost } from '@/lib/posts';

const CATEGORIES = ['Appetizer', 'Main', 'Dessert', 'Drink', 'Side', 'Other'];

export default function PostaPlatePage() {
  const [dishName, setDishName] = useState('');
  const [restaurant, setRestaurant] = useState('');
  const [category, setCategory] = useState('Main');
  const [platingScore, setPlatingScore] = useState(5);
  const [tasteScore, setTasteScore] = useState(5);
  const [comment, setComment] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    setImageUrl(URL.createObjectURL(file));
  }, []);

  const handleSubmit = () => {
    if (!dishName.trim()) return;
    const ok = savePost({
      id: Date.now().toString(36),
      dishName: dishName.trim(),
      restaurant: restaurant.trim(),
      category,
      platingScore,
      tasteScore,
      comment: comment.trim(),
      image: imageUrl,
      createdAt: new Date().toISOString(),
    });
    setSaveFailed(!ok);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ background: '#000', minHeight: '100vh' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', padding: '60px 16px 40px', textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: '#EBEBF5', marginBottom: 8 }}>Posted!</h1>
          <p style={{ fontSize: 15, color: 'rgba(235,235,245,0.55)', marginBottom: 8 }}>
            Your plate rating for {dishName} has been saved.
          </p>
          {saveFailed && (
            <p role="alert" style={{ fontSize: 13, color: '#FF6B6B', marginBottom: 16 }}>
              Note: browser storage blocked the save. The post is shown for this session only.
            </p>
          )}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button onClick={() => {
              setSubmitted(false); setDishName(''); setRestaurant(''); setComment('');
              setPlatingScore(5); setTasteScore(5); setImageUrl(null);
            }} style={{
              padding: '12px 28px', borderRadius: 14, fontSize: 15, fontWeight: 600,
              background: '#fff', color: '#333', border: 'none', cursor: 'pointer',
            }}>Rate Another</button>
            <Link href="/feed" style={{
              padding: '12px 28px', borderRadius: 14, fontSize: 15, fontWeight: 600,
              background: '#1C1C1E', color: '#EBEBF5', textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.1)',
            }}>View Feed</Link>
          </div>
        </div>
      </div>
    );
  }

  const labelStyle: React.CSSProperties = {
    fontSize: 14, fontWeight: 600, color: 'rgba(235,235,245,0.85)', marginBottom: 6, display: 'block',
  };
  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 16px', borderRadius: 12, fontSize: 15,
    border: '1px solid rgba(255,255,255,0.1)', background: '#1C1C1E', color: '#EBEBF5',
    outline: 'none',
  };

  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '60px 16px 40px' }}>
        <Link href="/" style={{ fontSize: 14, color: 'var(--ios-blue)', marginBottom: 16, display: 'inline-block' }}>← Back</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', color: '#EBEBF5', marginBottom: 8 }}>Post a Plate</h1>
        <p style={{ fontSize: 15, color: 'rgba(235,235,245,0.55)', marginBottom: 24 }}>
          Rate the plating and taste of a dish.
        </p>

        {/* Image upload */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Plate Photo</label>
          {imageUrl ? (
            <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt="Plate" style={{ width: '100%', maxHeight: 300, objectFit: 'cover' }} />
              <button onClick={() => setImageUrl(null)} style={{
                position: 'absolute', top: 8, right: 8, padding: '6px 14px', borderRadius: 10,
                background: 'rgba(0,0,0,0.6)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: 13,
              }}>Remove</button>
            </div>
          ) : (
            <div
              onClick={() => inputRef.current?.click()}
              style={{
                padding: 40, borderRadius: 16, textAlign: 'center', cursor: 'pointer',
                background: '#1C1C1E', border: '2px dashed rgba(255,255,255,0.15)',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 8 }}>📸</div>
              <div style={{ fontSize: 14, color: 'rgba(235,235,245,0.55)' }}>Click to add a photo</div>
            </div>
          )}
          <input ref={inputRef} type="file" accept="image/*" style={{ display: 'none' }}
            onChange={e => handleFile(e.target.files?.[0])} />
        </div>

        {/* Dish name */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Dish Name *</label>
          <input type="text" value={dishName} onChange={e => setDishName(e.target.value)}
            placeholder="e.g. Truffle Risotto" style={inputStyle} aria-label="Dish name" />
        </div>

        {/* Restaurant */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Restaurant</label>
          <input type="text" value={restaurant} onChange={e => setRestaurant(e.target.value)}
            placeholder="e.g. Bella Cucina" style={inputStyle} aria-label="Restaurant name" />
        </div>

        {/* Category */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Category</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCategory(c)} style={{
                padding: '8px 16px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                border: category === c ? '2px solid #0A84FF' : '1px solid rgba(255,255,255,0.1)',
                background: category === c ? 'rgba(10,132,255,0.15)' : '#1C1C1E',
                color: category === c ? '#0A84FF' : 'rgba(235,235,245,0.55)',
              }}>{c}</button>
            ))}
          </div>
        </div>

        {/* Scores */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
          <div>
            <label style={labelStyle}>Plating Score: {platingScore}/10</label>
            <input type="range" min={1} max={10} value={platingScore}
              onChange={e => setPlatingScore(+e.target.value)}
              style={{ width: '100%', accentColor: '#0A84FF' }} aria-label="Plating score" />
          </div>
          <div>
            <label style={labelStyle}>Taste Score: {tasteScore}/10</label>
            <input type="range" min={1} max={10} value={tasteScore}
              onChange={e => setTasteScore(+e.target.value)}
              style={{ width: '100%', accentColor: '#34C759' }} aria-label="Taste score" />
          </div>
        </div>

        {/* Comment */}
        <div style={{ marginBottom: 24 }}>
          <label style={labelStyle}>Comment</label>
          <textarea value={comment} onChange={e => setComment(e.target.value)}
            placeholder="How was the presentation? The taste?" rows={3}
            style={{ ...inputStyle, resize: 'vertical' }} aria-label="Comment" />
        </div>

        <button onClick={handleSubmit} disabled={!dishName.trim()} style={{
          width: '100%', padding: '14px', borderRadius: 14, fontSize: 16, fontWeight: 600,
          border: 'none', cursor: dishName.trim() ? 'pointer' : 'not-allowed',
          background: dishName.trim() ? '#0A84FF' : '#1C1C1E',
          color: dishName.trim() ? '#fff' : 'rgba(235,235,245,0.3)',
        }}>Post Rating</button>
      </div>
    </div>
  );
}
