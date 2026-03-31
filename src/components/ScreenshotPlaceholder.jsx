import { useEffect, useRef, useState } from 'react';

function ScreenshotPlaceholder({ label, height = 220 }) {
  return (
    <div className="screenshot-placeholder" style={{ minHeight: height }}>
      <div className="screenshot-shimmer" />
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" style={{ zIndex: 1 }}>
        <rect x="2" y="6" width="36" height="26" rx="3" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="4 2" fill="none"/>
        <circle cx="20" cy="19" r="6" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="3 2" fill="none"/>
        <line x1="9" y1="30" x2="31" y2="30" stroke="#D4AF37" strokeWidth="1" opacity="0.4"/>
      </svg>
      <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.05em', zIndex: 1, textAlign: 'center', padding: '0 1rem' }}>
        {label}
      </span>
    </div>
  );
}

export default ScreenshotPlaceholder;
