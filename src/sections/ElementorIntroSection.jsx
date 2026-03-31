import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const elementorFeatures = [
  { icon: '', title: 'Drag & Drop', desc: 'Build layouts visually by dragging elements. No coding required.' },
  { icon: '', title: 'Live Preview', desc: 'See every change instantly on the canvas as you design.' },
  { icon: '', title: 'Responsive', desc: 'Edit desktop, tablet, and mobile views separately and independently.' },
  { icon: '', title: '100+ Widgets', desc: 'Ready-to-use elements: headings, buttons, forms, galleries, sliders, and more.' },
  { icon: '', title: 'Templates', desc: '300+ ready-made page and section templates to start designing faster.' },
  { icon: '', title: 'Global Styles', desc: 'Set global colors and fonts that update universally across all pages.' },
];

const panelParts = [
  { label: 'Left Panel', desc: 'Contains all widgets, sections, and settings. Drag items from here to the canvas.' },
  { label: 'Canvas Area', desc: 'The live editing area where your page is visually built and previewed.' },
  { label: 'Top Bar', desc: 'Shows page structure, responsive controls, Elementor settings, and the Publish button.' },
  { label: 'Sections', desc: 'Row-like containers that hold columns. Every layout starts with a section.' },
  { label: 'Columns', desc: 'Inside sections, columns divide horizontal space. Each column holds widgets.' },
  { label: 'Widgets Panel Tab', desc: 'First icon: shows all available widgets sorted by category.' },
];

const installSteps = [
  { title: 'Plugins → Add New', desc: 'Navigate to Plugins in the sidebar and click Add New Plugin.' },
  { title: 'Search "Elementor"', desc: 'Type "Elementor Website Builder" and press enter.' },
  { title: 'Install & Activate', desc: 'Click Install Now, then Activate when the button appears.' },
  { title: 'Start Elementor Wizard', desc: 'Complete the onboarding wizard to connect your kit and fonts.' },
];

export default function ElementorIntroSection() {
  return (
    <SectionContainer id="elementor-intro">
      <FadeUp>
        <div className="slide-badge"><span>Slides 28 – 31</span></div>
        <span className="section-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/>
          </svg>
          Section 14 — Elementor Intro
        </span>
        <h2 className="section-title">What is <span className="white-text">Elementor?</span></h2>
        <p className="section-subtitle">
          Elementor is the world's most popular WordPress page builder plugin, with over <strong>18 million</strong> active installs. It lets you design beautiful, professional pages using a drag-and-drop interface — zero coding required.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
          {elementorFeatures.map(f => (
            <div key={f.title} className="info-card">
              <div style={{ fontSize: '1.75rem' }}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="gold-divider" />

      {/* Slide 29 - Install */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Install <span className="white-text">Elementor Plugin</span>
        </h3>
        <div className="screenshot-row" style={{ marginBottom: '2rem' }}>
          <div className="step-list">
            {installSteps.map((step, i) => (
              <div key={i} className="step-item">
                <div className="step-number">{i + 1}</div>
                <div className="step-content">
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <img src="/images/elementor_editor.png" alt="Elementor Install" className="module-image" style={{ maxHeight:240, objectFit:'cover' }} />
        </div>
      </FadeUp>

      <div className="gold-divider" />

      {/* Slide 30 - Edit */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Edit with <span className="white-text">Elementor</span>
        </h3>
        <div className="glass-card" style={{ marginBottom: '2rem' }}>
          <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', lineHeight: 1.7 }}>
            To start editing a page with Elementor, open any Page and click the <strong style={{ color: 'var(--white)' }}>"Edit with Elementor"</strong> button. This opens the Elementor editor with a full-screen, real-time canvas. You can also create new pages directly from Elementor's template library.
          </p>
        </div>
        <ModuleImage src="/images/elementor_editor.png" alt="Elementor Editor Button" label="Pages → Click Edit with Elementor button to open the builder" height={220} />
      </FadeUp>

      <div className="gold-divider" />

      {/* Slide 31 - Interface */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Elementor <span className="white-text">Interface Overview</span>
        </h3>
        <div className="screenshot-row">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {panelParts.map(p => (
              <div key={p.label} className="step-item" style={{ padding: '0.85rem 1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: 'var(--white)', marginBottom: '0.2rem' }}>{p.label}</span>
                  <span style={{ fontSize: '0.835rem', color: 'var(--gray-400)' }}>{p.desc}</span>
                </div>
              </div>
            ))}
          </div>
          <img src="/images/elementor_editor.png" alt="Elementor Editor Interface" className="module-image" style={{ maxHeight:380, objectFit:'cover' }} />
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
