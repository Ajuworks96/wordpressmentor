import { useState } from 'react';

/**
 * ModuleImage — shows full screenshot, NO cropping, full natural height.
 * Falls back to a shimmer placeholder if image fails to load.
 */
export default function ModuleImage({ src, alt, label }) {
  const [err, setErr] = useState(false);

  if (!src || err) {
    return (
      <div style={{
        width: '100%',
        minHeight: 200,
        background: 'var(--bg-3)',
        border: '1px dashed rgba(255,255,255,0.18)',
        borderRadius: 'var(--border-radius)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        position: 'relative',
        overflow: 'hidden',
        marginBottom: '1.75rem',
        padding: '3rem 2rem',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.025), transparent)',
          animation: 'shimmer 2.5s infinite',
        }} />
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21 15 16 10 5 21"/>
        </svg>
        <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,255,255,0.25)', textAlign: 'center' }}>
          [Screenshot] {label || alt}
        </div>
        <div style={{ fontFamily: 'Open Sans, sans-serif', fontSize: '0.68rem', color: 'rgba(255,255,255,0.12)', textAlign: 'center' }}>
          Image will appear here
        </div>
      </div>
    );
  }

  return (
    <div style={{
      width: '100%',
      borderRadius: 'var(--border-radius)',
      overflow: 'hidden',
      border: '1px solid var(--glass-border)',
      marginBottom: '1.75rem',
      background: '#fff',        /* white bg so light WP UI images look authentic */
      display: 'block',
    }}>
      <img
        src={src}
        alt={alt}
        onError={() => setErr(true)}
        style={{
          width: '100%',
          maxHeight: '480px',       /* limited height for better UX */
          display: 'block',
          objectFit: 'contain',     /* uncropped but scaled down if needed */
          background: '#0F0F14'     /* match dark bg if letterboxing occurs */
        }}
      />
      {label && (
        <div style={{
          padding: '0.5rem 0.85rem',
          background: 'rgba(0,0,0,0.75)',
          borderTop: '1px solid var(--glass-border)',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.7rem',
          color: 'rgba(255,255,255,0.55)',
          letterSpacing: '0.02em',
        }}>
          {label}
        </div>
      )}
    </div>
  );
}
