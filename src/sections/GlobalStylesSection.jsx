import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const brandingTips = [
  { icon: '', tip: 'Consistent brand = instant recognition. Stick to 2–3 brand colors maximum.' },
  { icon: '', tip: 'Use one heading font and one body font. Mixing too many fonts looks unprofessional.' },
  { icon: '', tip: 'Make sure text has enough contrast against its background. Aim for 4.5:1 ratio.' },
  { icon: '', tip: 'Apply global settings site-wide instead of styling each element individually.' },
];

const colorRoles = [
  { name: 'Primary', usage: 'Main CTA buttons, links, headings', example: '#D4AF37' },
  { name: 'Secondary', usage: 'Accents, icon backgrounds, badges', example: '#A88C1C' },
  { name: 'Text', usage: 'Body copy, paragraphs, descriptions', example: '#FFFFFF' },
  { name: 'Background', usage: 'Page background, section backgrounds', example: '#0F0F14' },
];

const fontRoles = [
  { role: 'Primary Font', usage: 'Headings, Titles, Section Titles', example: 'Poppins — Bold/SemiBold' },
  { role: 'Secondary Font', usage: 'Body Text, Paragraphs, Descriptions', example: 'Open Sans — Regular/Medium' },
  { role: 'Accent Font', usage: 'Pull-quotes, Decorative Labels (optional)', example: 'Playfair Display — Italic' },
];

export default function GlobalStylesSection() {
  return (
    <SectionContainer id="global-styles">
      <FadeUp>
        <div className="slide-badge"><span>Slides 32 – 34</span></div>
        <span className="section-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
          </svg>
          Section 15 — Global Styles
        </span>
        <h2 className="section-title">Global Colors, Fonts & <span className="white-text">Branding</span></h2>
        <p className="section-subtitle">
          Elementor's Global Settings let you define site-wide design tokens — colors and fonts — that auto-apply everywhere. Change one global color and it updates instantly across ALL your pages.
        </p>
      </FadeUp>

      {/* Slide 32 - Colors */}
      <FadeUp delay={0.08}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Global <span className="white-text">Colors</span>
          <span style={{ fontSize: '0.65rem', marginLeft: '0.75rem', color: 'var(--gray-500)', fontFamily: 'Poppins', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Slide 32</span>
        </h3>
        <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
          Access via: <code style={{ background: 'rgba(255,255,255,0.08)', padding: '0.1rem 0.4rem', borderRadius: 4, color: 'var(--white)' }}>Elementor Editor → Hamburger Menu (☰) → Global Colors</code>
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {colorRoles.map(c => (
            <div key={c.name} className="glass-card" style={{ flex: '1 1 200px', padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: c.example, border: '2px solid rgba(255,255,255,0.15)', flexShrink: 0 }} />
                <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.9rem' }}>{c.name}</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--gray-400)', lineHeight: 1.5 }}>{c.usage}</div>
              <code style={{ fontSize: '0.72rem', color: 'var(--gray-500)', marginTop: '0.5rem', display: 'block' }}>{c.example}</code>
            </div>
          ))}
        </div>
        <ModuleImage src="/images/elementor_global_styles.png" alt="Elementor Global Colors" label="Elementor Global Settings" height={180} />
      </FadeUp>

      <div className="gold-divider" />

      {/* Slide 33 - Fonts */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Global <span className="white-text">Fonts</span>
          <span style={{ fontSize: '0.65rem', marginLeft: '0.75rem', color: 'var(--gray-500)', fontFamily: 'Poppins', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Slide 33</span>
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {fontRoles.map(f => (
            <div key={f.role} className="glass-card" style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: '1rem', padding: '1rem 1.25rem', alignItems: 'center' }}>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: 'var(--white)' }}>{f.role}</div>
              <div>
                <div style={{ fontSize: '0.875rem', color: 'var(--white)', fontWeight: 500 }}>{f.example}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginTop: '0.2rem' }}>{f.usage}</div>
              </div>
            </div>
          ))}
        </div>
        <ModuleImage src="/images/elementor_global_styles.png" alt="Elementor Global Fonts" label="Elementor Global Settings" height={180} />
      </FadeUp>

      <div className="gold-divider" />

      {/* Slide 34 - Branding */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Branding <span className="white-text">Importance</span>
          <span style={{ fontSize: '0.65rem', marginLeft: '0.75rem', color: 'var(--gray-500)', fontFamily: 'Poppins', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Slide 34</span>
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {brandingTips.map((t, i) => (
            <div key={i} className="step-item">
              <span style={{ fontSize: '1.4rem' }}>{t.icon}</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--gray-400)', lineHeight: 1.6 }}>{t.tip}</span>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
