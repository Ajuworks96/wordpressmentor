import { SectionContainer, FadeUp } from '../components/SectionContainer';

const basicWidgets = [
  { icon: '', name: 'Heading', desc: 'Add styled H1–H6 heading text with full typography control.' },
  { icon: '', name: 'Text Editor', desc: 'Rich text block with full WordPress editor support.' },
  { icon: '', name: 'Image', desc: 'Insert images with size, caption, and link control.' },
  { icon: '', name: 'Button', desc: 'Customizable CTA buttons with hover animations.' },
  { icon: '', name: 'Icon', desc: 'Over 600 icons from Font Awesome & Eicons.' },
  { icon: '', name: 'Video', desc: 'Embed YouTube, Vimeo, or self-hosted videos.' },
  { icon: '', name: 'Tabs', desc: 'Organize content in tabbed layout for compact display.' },
  { icon: '', name: 'Accordion', desc: 'Collapsible FAQ-style content sections.' },
];

const advancedWidgets = [
  { icon: '', name: 'Progress Bar', desc: 'Animated progress/skill bars for visual stats.' },
  { icon: '', name: 'Counter', desc: 'Number counters with animation trigger on scroll.' },
  { icon: '', name: 'WP Forms', desc: 'Drag & drop form widget (with WPForms integration).' },
  { icon: '', name: 'Google Maps', desc: 'Embed fully interactive Google Maps directly.' },
  { icon: '', name: 'Icon Box', desc: 'Icon + Heading + Description card layout.' },
  { icon: '⭐', name: 'Testimonials', desc: 'Client testimonial blocks with avatar and rating.' },
];

const proWidgets = [
  { icon: '', name: 'Slides', desc: 'Full-section slider with video backgrounds.' },
  { icon: '', name: 'Portfolio', desc: 'Filterable portfolio grid for projects.' },
  { icon: '', name: 'Reviews', desc: 'Star-rating review display with schema markup.' },
  { icon: '', name: 'Flip Box', desc: 'Cards with interactive 3D flip hover effect.' },
  { icon: '', name: 'Popup Builder', desc: 'Design and trigger fullscreen popups.' },
  { icon: '', name: 'Posts', desc: 'Dynamic blog post grid/list from any taxonomy.' },
];

const layoutConcept = [
  { icon: '', name: 'Section', desc: 'The outermost container. Every layout starts with a section. Can be full-width or boxed.' },
  { icon: '', name: 'Column', desc: 'Sections are divided into columns. Columns hold widgets and can be resized by dragging.' },
  { icon: '', name: 'Widget', desc: 'Individual content elements (headings, buttons, images) placed inside columns.' },
];

export default function WidgetsSection() {
  return (
    <SectionContainer id="widgets">
      <FadeUp>
        <div className="slide-badge"><span>Slides 35 – 38</span></div>
        <span className="section-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
            <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
          </svg>
          Section 16 — Elementor Widgets
        </span>
        <h2 className="section-title">Elementor <span className="white-text">Widget Library</span></h2>
        <p className="section-subtitle">
          Elementor provides 100+ widgets across Basic, Advanced, and Pro tiers. Every widget is fully customizable with style, layout, and responsive controls.
        </p>
      </FadeUp>

      {/* Layout Structure */}
      <FadeUp delay={0.08}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Layout <span className="white-text">Structure</span>
          <span style={{ fontSize: '0.65rem', marginLeft: '0.75rem', color: 'var(--gray-500)', fontFamily: 'Poppins', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Slide 36</span>
        </h3>
        <div style={{ display: 'flex', gap: '1px', marginBottom: '2rem', overflow: 'hidden', borderRadius: 12, border: '1px solid var(--glass-border)' }}>
          {layoutConcept.map((l, i) => (
            <div key={l.name} style={{
              flex: 1, padding: '1.5rem',
              background: i === 0 ? 'rgba(255,255,255,0.04)' : i === 1 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.015)',
              borderRight: i < 2 ? '1px solid var(--glass-border)' : 'none',
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{l.icon}</div>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--white)', marginBottom: '0.4rem' }}>{l.name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--gray-400)', lineHeight: 1.6 }}>{l.desc}</div>
            </div>
          ))}
        </div>
      </FadeUp>

      {/* Basic Widgets */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Basic <span className="white-text">Widgets</span>
          <span style={{ fontSize: '0.65rem', marginLeft: '0.75rem', color: 'var(--gray-500)', fontFamily: 'Poppins', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Slide 35</span>
        </h3>
        <div className="grid-4" style={{ marginBottom: '2rem' }}>
          {basicWidgets.map(w => (
            <div key={w.name} className="info-card" style={{ padding: '1.1rem' }}>
              <div style={{ fontSize: '1.5rem' }}>{w.icon}</div>
              <h3 style={{ fontSize: '0.875rem' }}>{w.name}</h3>
              <p style={{ fontSize: '0.78rem' }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      {/* Advanced Widgets */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Advanced <span className="white-text">Widgets</span>
          <span style={{ fontSize: '0.65rem', marginLeft: '0.75rem', color: 'var(--gray-500)', fontFamily: 'Poppins', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Slide 37</span>
        </h3>
        <div className="grid-4" style={{ marginBottom: '2rem' }}>
          {advancedWidgets.map(w => (
            <div key={w.name} className="info-card" style={{ padding: '1.1rem' }}>
              <div style={{ fontSize: '1.5rem' }}>{w.icon}</div>
              <h3 style={{ fontSize: '0.875rem' }}>{w.name}</h3>
              <p style={{ fontSize: '0.78rem' }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      {/* Pro Widgets */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Pro <span className="white-text">Widgets</span>
          <span style={{ fontSize: '0.65rem', marginLeft: '0.75rem', color: 'var(--gray-500)', fontFamily: 'Poppins', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Slide 38</span>
        </h3>
        <div className="grid-4">
          {proWidgets.map(w => (
            <div key={w.name} className="info-card" style={{ padding: '1.1rem', borderColor: 'rgba(255,255,255,0.16)', background: 'rgba(255,255,255,0.03)' }}>
              <div style={{ fontSize: '1.5rem' }}>{w.icon}</div>
              <h3 style={{ fontSize: '0.875rem', color: 'var(--white)' }}>{w.name} <span style={{ fontSize: '0.65rem', background: 'rgba(255,255,255,0.1)', padding: '0.1rem 0.4rem', borderRadius: 50, border: '1px solid rgba(255,255,255,0.2)' }}>Pro</span></h3>
              <p style={{ fontSize: '0.78rem' }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
