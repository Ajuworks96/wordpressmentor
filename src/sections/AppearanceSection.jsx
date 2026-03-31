import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const appearanceItems = [
  { icon: '', label: 'Themes', url: 'Appearance → Themes', desc: 'Install, activate, preview themes. The active theme controls your site layout.' },
  { icon: '', label: 'Customize', url: 'Appearance → Customize', desc: 'Live preview editor — change site title, colors, fonts, header, footer settings.' },
  { icon: '', label: 'Widgets', url: 'Appearance → Widgets', desc: 'Add content blocks (search, recent posts, social) to your sidebar and footer areas.' },
  { icon: '', label: 'Menus', url: 'Appearance → Menus', desc: 'Create and manage your navigation menus. Assign to header, footer locations.' },
  { icon: '', label: 'Background', url: 'Appearance → Background', desc: 'Set a custom background color or image for your entire website.' },
  { icon: '', label: 'Editor', url: 'Appearance → Editor', desc: 'Theme file editor. Beginners should avoid — incorrect edits can break the site.' },
];

const steps = [
  { title: 'Go to Appearance → Themes', desc: 'Click Appearance in the sidebar, then Themes to see installed themes.' },
  { title: 'Click "Add New Theme"', desc: 'Browse 10,000+ free themes from the WordPress directory. Search by name or feature.' },
  { title: 'Preview a Theme', desc: 'Hover over a theme → click "Preview" to see how it would look with your content.' },
  { title: 'Install and Activate', desc: 'Click Install → then Activate to make it your active (live) theme.' },
  { title: 'For Hello Elementor', desc: 'Search "Hello Elementor" → Install → Activate. It is the lightest theme for Elementor.' },
];

export default function AppearanceSection() {
  return (
    <SectionContainer id="appearance">
      <FadeUp>
        <div className="slide-badge">Module 09</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>
          Section 9 — Appearance
        </span>
        <h2 className="section-title">Themes, Customizer & <span className="white-text">Menus</span></h2>
        <p className="section-subtitle">
          The Appearance menu controls everything visual about your site. From here you install themes, customize layouts, manage widgets, and set up navigation menus.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <ModuleImage src="/images/wp_themes.png" alt="WordPress Appearance Themes Page" label="Appearance → Themes — Hello Elementor Active, Theme Grid View" height={420} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Appearance Submenu Overview</h3>
        <div className="grid-3" style={{ marginBottom:'2rem' }}>
          {appearanceItems.map(item => (
            <div key={item.label} className="info-card">
              <div style={{ display:'flex', gap:'0.5rem', alignItems:'center' }}>
                <span style={{ fontSize:'1.25rem' }}>{item.icon}</span>
                <h3 style={{ fontSize:'0.9rem' }}>{item.label}</h3>
              </div>
              <code style={{ fontFamily:'JetBrains Mono,monospace', fontSize:'0.7rem', color:'var(--gray-500)', background:'var(--bg-3)', padding:'0.2rem 0.4rem', borderRadius:4, display:'block' }}>{item.url}</code>
              <p style={{ fontSize:'0.8rem' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>How to Install & Activate a Theme</h3>
        <div className="step-list">
          {steps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
