import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const benefits = [
  { icon: '', title: 'Lightning Fast', desc: 'Hello Elementor is extremely lightweight with minimal CSS & JS, ensuring top performance scores.' },
  { icon: '', title: 'Elementor Compatible', desc: 'Designed specifically to work seamlessly with Elementor — fully compatible with all widgets and templates.' },
  { icon: '', title: 'Fully Responsive', desc: 'Mobile-first design out of the box. Adapts perfectly across all screen sizes and devices.' },
  { icon: '', title: 'Clean Canvas', desc: 'A blank slate approach — no pre-set styling to override, giving you complete design freedom.' },
  { icon: '', title: 'Global Settings', desc: 'Works with Elementor\'s global colors and typography for consistent branding site-wide.' },
  { icon: '♿', title: 'Accessible', desc: 'Built with accessibility standards in mind for inclusive, WCAG-compliant web experiences.' },
];

const installSteps = [
  { title: 'Appearance → Themes → Add New', desc: 'Navigate to Themes and click "Add New Theme" at the top of the page.' },
  { title: 'Search "Hello Elementor"', desc: 'Type "Hello Elementor" in the search box and hit enter to find it.' },
  { title: 'Click "Install"', desc: 'Hover over the Hello Elementor card and click "Install" to download it.' },
  { title: 'Click "Activate"', desc: 'Click "Activate" to set Hello Elementor as the active theme on your site.' },
];

export default function ThemeSetupSection() {
  return (
    <SectionContainer id="theme-setup">
      <FadeUp>
        <div className="slide-badge"><span>Slides 25 – 27</span></div>
        <span className="section-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
          </svg>
          Section 13 — Theme Setup
        </span>
        <h2 className="section-title">Hello Elementor <span className="white-text">Theme Setup</span></h2>
        <p className="section-subtitle">
          A WordPress theme controls your site's design structure. For Elementor users, the <strong style={{ color: 'var(--white)' }}>Hello Elementor</strong> theme is the official, recommended, and best-performing choice.
        </p>
      </FadeUp>

      {/* Slide 25 - What is a theme */}
      <FadeUp delay={0.08}>
        <div className="glass-card" style={{ marginBottom: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'center' }}>
          <div>
            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.75rem' }}>
              What is a <span className="white-text">Theme?</span>
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--gray-400)', lineHeight: 1.7, marginBottom: '1rem' }}>
              A WordPress theme is a collection of template files and stylesheets that control the visual presentation of your website. It defines the layout, colors, fonts, and overall design structure.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['Layout Control', 'Typography', 'Colors', 'Header & Footer', 'Sidebar', 'Widget Areas'].map(t => (
                <span key={t} className="tag-chip">{t}</span>
              ))}
            </div>
          </div>
          <ModuleImage src="/images/theme_setup.png" alt="WordPress Theme Gallery" label="Install Hello Elementor Theme" height={240} />
        </div>
      </FadeUp>

      {/* Slide 26 - Install */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Install Hello Elementor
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
          <ModuleImage src="/images/theme_setup.png" alt="Hello Elementor Theme Installation" label="Install Hello Elementor Theme" height={300} />
        </div>
      </FadeUp>

      {/* Slide 27 - Benefits */}
      <div className="gold-divider" />
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Why Choose <span className="white-text">Hello Elementor?</span>
        </h3>
        <div className="grid-3">
          {benefits.map(b => (
            <div key={b.title} className="info-card">
              <div style={{ fontSize: '1.75rem' }}>{b.icon}</div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
