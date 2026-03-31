import { SectionContainer, FadeUp } from '../components/SectionContainer';

const installSteps = [
  { title: 'Install ElementsKit Plugin', desc: 'Plugins → Add New → Search "ElementsKit Lite" → Install & Activate.' },
  { title: 'Go to ElementsKit → Header Footer Builder', desc: 'In the WordPress sidebar, find ElementsKit → Header Footer Builder → Add New.' },
  { title: 'Select Type (Header or Footer)', desc: 'Set the template type to Header or Footer, then click Edit with Elementor.' },
  { title: 'Design Your Header/Footer', desc: 'Use Elementor widgets: add your logo image, ElementsKit Nav Menu widget, and a CTA button.' },
  { title: 'Set Display Conditions', desc: 'Click Display Conditions tab → set "Entire Site" to apply globally to all pages.' },
  { title: 'Preview & Update', desc: 'Click Update. Refresh your front-end to see the custom header/footer live.' },
];

const headerElements = [
  { icon: '', label: 'Logo', widget: 'Image Widget or Site Logo' },
  { icon: '', label: 'Navigation Menu', widget: 'ElementsKit Nav Menu Widget' },
  { icon: '', label: 'CTA Button', widget: 'Button Widget' },
  { icon: '', label: 'Search Bar', widget: 'ElementsKit Search Widget' },
  { icon: '', label: 'Hamburger Menu', widget: 'ElementsKit Mobile Nav' },
  { icon: '', label: 'Cart Icon', widget: 'WooCommerce Cart (Pro)' },
];

const footerElements = [
  { icon: '', label: 'Footer Menus', widget: 'Nav Menu Widget' },
  { icon: '', label: 'Copyright Text', widget: 'Text Editor Widget' },
  { icon: '', label: 'Social Icons', widget: 'Social Icons Widget' },
  { icon: '', label: 'Contact Info', widget: 'Icon Box Widget' },
  { icon: '', label: 'Newsletter', widget: 'MailChimp Widget (Pro)' },
  { icon: '', label: 'Quick Links', widget: 'Nav Menu Widget' },
];

export default function HeaderFooterSection() {
  return (
    <SectionContainer id="header-footer">
      <FadeUp>
        <div className="slide-badge">Module 19</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="6" rx="1"/><rect x="3" y="15" width="18" height="6" rx="1"/><line x1="9" y1="9" x2="9" y2="15"/><line x1="15" y1="9" x2="15" y2="15"/></svg>
          Section 19 — Header & Footer Builder
        </span>
        <h2 className="section-title">Header & Footer with <span className="white-text">ElementsKit</span></h2>
        <p className="section-subtitle">
          ElementsKit is an Elementor add-on plugin that adds a Header Footer Builder — letting you design custom headers and footers with Elementor's drag-and-drop editor and apply them globally across your entire site.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <img src="/images/elementskit.png" alt="ElementsKit Header Footer Builder" className="module-image" style={{ marginBottom:'2rem', maxHeight:440, objectFit:'cover' }} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>Build a Custom Header — Step by Step</h3>
        <div className="step-list" style={{ marginBottom:'2rem' }}>
          {installSteps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      {/* Header Elements */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>Common Header Elements</h3>
        <div className="grid-3" style={{ marginBottom:'2rem' }}>
          {headerElements.map(e => (
            <div key={e.label} className="info-card">
              <div style={{ fontSize:'1.5rem' }}>{e.icon}</div>
              <h3>{e.label}</h3>
              <p style={{ fontSize:'0.78rem' }}>{e.widget}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      {/* Footer Elements */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>Common Footer Elements</h3>
        <div className="grid-3">
          {footerElements.map(e => (
            <div key={e.label} className="info-card">
              <div style={{ fontSize:'1.5rem' }}>{e.icon}</div>
              <h3>{e.label}</h3>
              <p style={{ fontSize:'0.78rem' }}>{e.widget}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div className="warning-note" style={{ marginTop:'1.5rem' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink:0 }}><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
          <p><strong>Tip:</strong> ElementsKit Lite is free and includes the Header Footer Builder. The ElementsKit Nav Menu widget is essential for creating responsive navigation menus. Install it before designing your header.</p>
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
