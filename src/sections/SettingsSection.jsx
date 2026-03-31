import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const generalFields = [
  { label: 'Site Title', desc: 'The name of your website. Appears in the browser tab and SEO title.' },
  { label: 'Tagline', desc: 'A short description or slogan for your site.' },
  { label: 'WordPress URL', desc: 'Core WordPress installation URL.' },
  { label: 'Site URL', desc: 'Front-end public URL where visitors access the site.' },
  { label: 'Admin Email', desc: 'Email address for site admin notifications.' },
  { label: 'Timezone', desc: 'Sets your local timezone for post scheduling and timestamps.' },
  { label: 'Date & Time Format', desc: 'Choose how dates and times appear on the front end.' },
];

const readingItems = [
  { q: 'Your homepage displays', a: 'Latest posts (blog) OR a Static page' },
  { q: 'Blog pages show', a: 'Number of posts per page (default: 10)' },
  { q: 'Full text or Summary', a: 'Choose what appears in RSS feeds' },
  { q: 'Search Engine Visibility', a: '⚠ Uncheck "Discourage search engines" when live!' },
];

const permalinkStructures = [
  { name: 'Plain', example: '/?p=123', recommended: false },
  { name: 'Day & Name', example: '/2024/03/15/post-title/', recommended: false },
  { name: 'Month & Name', example: '/2024/03/post-title/', recommended: false },
  { name: 'Numeric', example: '/archives/123/', recommended: false },
  { name: 'Post Name ', example: '/post-title/', recommended: true },
  { name: 'Custom Structure', example: '/%category%/%postname%/', recommended: false },
];

export default function SettingsSection() {
  return (
    <SectionContainer id="settings">
      <FadeUp>
        <div className="slide-badge"><span>Slides 19 – 21</span></div>
        <span className="section-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
          </svg>
          Section 12 — Settings
        </span>
        <h2 className="section-title">General, Reading & <span className="white-text">Permalinks</span></h2>
        <p className="section-subtitle">
          Settings is one of the most important areas in WordPress. It controls how your site behaves — from basic identity to how URLs are structured for SEO.
        </p>
      </FadeUp>

      {/* Slide 19 - General */}
      <FadeUp delay={0.08}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          General <span className="white-text">Settings</span>
          <span style={{ fontSize: '0.65rem', marginLeft: '0.75rem', color: 'var(--gray-500)', fontFamily: 'Poppins', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Slide 19</span>
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2rem' }}>
          {generalFields.map(f => (
            <div key={f.label} style={{ display: 'grid', gridTemplateColumns: '190px 1fr', gap: '1rem', padding: '0.85rem 1.25rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: 8 }}>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '0.85rem', color: 'var(--white)' }}>{f.label}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--gray-400)' }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="gold-divider" />

      {/* Slide 20 - Reading */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
          Reading <span className="white-text">Settings</span>
          <span style={{ fontSize: '0.65rem', marginLeft: '0.75rem', color: 'var(--gray-500)', fontFamily: 'Poppins', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Slide 20</span>
        </h3>
        <div className="screenshot-row" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {readingItems.map(r => (
              <div key={r.q} className="glass-card" style={{ padding: '1rem 1.25rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)', fontFamily: 'Poppins, sans-serif', marginBottom: '0.3rem' }}>{r.q}</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--white)', fontWeight: 500 }}>{r.a}</div>
              </div>
            ))}
          </div>
          <ModuleImage src="/images/wp_settings.png" alt="WordPress Reading Settings" label="WordPress Settings General" height={250} />
        </div>
      </FadeUp>

      <div className="gold-divider" />

      {/* Slide 21 - Permalinks */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Permalinks & <span className="white-text">SEO</span>
          <span style={{ fontSize: '0.65rem', marginLeft: '0.75rem', color: 'var(--gray-500)', fontFamily: 'Poppins', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Slide 21</span>
        </h3>
        <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          Permalinks define the URL structure of your posts and pages. The structure you choose has a direct impact on SEO rankings. Always use <strong style={{ color: 'var(--white)' }}>Post Name</strong> for the cleanest, most SEO-friendly URLs.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
          {permalinkStructures.map(p => (
            <div key={p.name} style={{
              padding: '1rem 1.25rem',
              background: p.recommended ? 'rgba(255,255,255,0.08)' : 'var(--glass-bg)',
              border: `1px solid ${p.recommended ? 'var(--white)' : 'var(--glass-border)'}`,
              borderRadius: 10,
            }}>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: p.recommended ? 'var(--white)' : 'var(--white)', marginBottom: '0.4rem' }}>{p.name}</div>
              <code style={{ fontSize: '0.75rem', color: 'var(--gray-500)', fontFamily: 'monospace' }}>{p.example}</code>
            </div>
          ))}
        </div>
        <div className="warning-note" style={{ marginTop: '1.5rem' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--white)" strokeWidth="2" style={{ flexShrink: 0 }}>
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          <p><strong>SEO Note:</strong> Changing your permalink structure on a live site will break existing URLs. Always redirect old URLs using an SEO plugin like Yoast or RankMath before making changes.</p>
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
