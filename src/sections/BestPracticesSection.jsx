import { SectionContainer, FadeUp } from '../components/SectionContainer';

const performanceTips = [
  { icon: '', title: 'Optimize Images', desc: 'Use WebP format and compress all images. Enable lazy loading so off-screen images load only when needed.', tag: 'Performance' },
  { icon: '', title: 'Use Caching Plugin', desc: 'Install WP Rocket or LiteSpeed Cache to serve cached HTML pages instead of rebuilding each request.', tag: 'Speed' },
  { icon: '', title: 'Enable CDN', desc: 'A CDN (Content Delivery Network) like Cloudflare serves your content from servers closest to the visitor.', tag: 'Speed' },
  { icon: '', title: 'Minimize Plugins', desc: 'Only install plugins you actively use. Each plugin adds overhead. Delete inactive ones completely.', tag: 'Performance' },
  { icon: '', title: 'Minify CSS & JS', desc: 'Minify and combine CSS/JS files using caching plugins to reduce HTTP request count and file sizes.', tag: 'Performance' },
  { icon: '', title: 'Database Cleanup', desc: 'Delete post revisions, auto-drafts, and transients regularly using WP-Optimize or similar tools.', tag: 'Maintenance' },
];

const designTips = [
  { icon: '', title: 'Whitespace is Power', desc: "Don't overcrowd pages. Use generous padding and margins to give content room to breathe." },
  { icon: '', title: 'Limit Font Variety', desc: 'Stick to 2 fonts max — one for headings, one for body. More fonts slow down the site and look messy.' },
  { icon: '', title: 'Consistent Spacing', desc: 'Use a spacing scale (e.g., 8px, 16px, 24px, 32px, 48px) to maintain visual rhythm throughout.' },
  { icon: '', title: 'Clear Hierarchy', desc: 'Use H1 for the main page title, H2 for section titles, H3 for subsections. Never skip heading levels.' },
  { icon: '', title: 'Accessible CTAs', desc: 'Buttons should have descriptive text. Avoid "Click Here". Use "Download Free Guide" or "Start Course".' },
  { icon: '', title: 'Mobile First', desc: 'Design with the smallest screen in mind first, then enhance for larger screens progressively.' },
];

export default function BestPracticesSection() {
  return (
    <SectionContainer id="best-practices">
      <FadeUp>
        <div className="slide-badge"><span>Slide 40</span></div>
        <span className="section-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
          </svg>
          Section 18 — Best Practices
        </span>
        <h2 className="section-title">Performance, Design & <span className="white-text">Optimization</span></h2>
        <p className="section-subtitle">
          Building a great WordPress website isn't just about making it look good — it also needs to be fast, accessible, clean, and optimized for search engines from day one.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Performance <span className="white-text">Tips</span>
        </h3>
        <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
          {performanceTips.map(t => (
            <div key={t.title} className="glass-card" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.75rem' }}>{t.icon}</span>
                <span style={{
                  padding: '0.2rem 0.6rem', borderRadius: 50, fontSize: '0.65rem',
                  fontFamily: 'Poppins, sans-serif', fontWeight: 700,
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', color: 'var(--white)',
                }}>{t.tag}</span>
              </div>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}>{t.title}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)', lineHeight: 1.6 }}>{t.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="gold-divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Clean Design <span className="white-text">Principles</span>
        </h3>
        <div className="grid-3">
          {designTips.map(t => (
            <div key={t.title} className="info-card">
              <div style={{ fontSize: '1.75rem' }}>{t.icon}</div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
