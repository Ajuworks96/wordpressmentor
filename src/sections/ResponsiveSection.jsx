import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const deviceFeatures = [
  {
    device: 'Desktop',
    icon: '',
    size: '≥1024px',
    features: ['Full layout with multi-column grids', 'Hover effects and large font sizes', 'Full-width hero sections & sidebars', 'Complex navigation menus', 'Larger images and richer layouts'],
  },
  {
    device: 'Tablet',
    icon: '',
    size: '768px – 1023px',
    features: ['2-column → 1-column layout shift', 'Font sizes slightly reduced', 'Expanded hamburger menus', 'Touch-optimized buttons & links', 'Adjusted padding and spacing'],
  },
  {
    device: 'Mobile',
    icon: '',
    size: '≤767px',
    features: ['Single column full-width layout', 'Minimum 16px body font for readability', 'Bottom or top hamburger navigation', 'Larger tap targets (min 44×44px)', 'Collapsed accordions for content'],
  },
];

const tips = [
  { icon: '', tip: 'Use the device switcher in the Elementor toolbar to switch between desktop, tablet, and mobile views.' },
  { icon: '', tip: 'Use "Hide on Desktop / Tablet / Mobile" to show or hide specific elements per device.' },
  { icon: '', tip: 'Set columns to 100% width on mobile by setting column min-width to 100%.' },
  { icon: '', tip: 'Override typography per breakpoint — set a smaller font size only for mobile without affecting desktop.' },
];

export default function ResponsiveSection() {
  return (
    <SectionContainer id="responsive">
      <FadeUp>
        <div className="slide-badge"><span>Slide 39</span></div>
        <span className="section-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
          </svg>
          Section 17 — Responsive Design
        </span>
        <h2 className="section-title">Desktop, Tablet & <span className="white-text">Mobile Editing</span></h2>
        <p className="section-subtitle">
          Elementor provides a built-in responsive editing mode. You can switch between device views and customize layouts, fonts, spacing, and visibility per breakpoint — all without writing CSS.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginBottom: '2.5rem' }}>
          {deviceFeatures.map(d => (
            <div key={d.device} className="glass-card">
              <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{d.icon}</div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1.1rem' }}>{d.device}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--white)', fontFamily: 'monospace', background: 'rgba(255,255,255,0.08)', padding: '0.2rem 0.6rem', borderRadius: 50, display: 'inline-block', marginTop: '0.35rem', border: '1px solid rgba(255,255,255,0.16)' }}>{d.size}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {d.features.map(f => (
                  <div key={f} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--white)', fontSize: '0.75rem', marginTop: '0.2rem', flexShrink: 0 }}>▸</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--gray-400)', lineHeight: 1.5 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.1}>
        <ModuleImage src="/images/elementor_responsive.png" alt="Elementor Responsive Device Switcher" label="Elementor Responsive Mode" height={220} />
      </FadeUp>

      <div className="gold-divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Responsive <span className="white-text">Tips</span>
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {tips.map((t, i) => (
            <div key={i} className="step-item">
              <span style={{ fontSize: '1.5rem' }}>{t.icon}</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--gray-400)', lineHeight: 1.6 }}>{t.tip}</span>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
