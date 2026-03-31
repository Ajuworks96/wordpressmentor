import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const toolItems = [
  {
    icon: '',
    title: 'Import',
    desc: 'Import content from other platforms like Blogger, RSS feeds, or even other WordPress sites using WXR (XML) files. Go to Tools → Import to get started.',
    features: ['WordPress XML import', 'Blogger import', 'RSS feed import', 'Custom CSV importers'],
  },
  {
    icon: '',
    title: 'Export',
    desc: 'Export your WordPress content as an XML file (WXR format). You can export all content, or filter by posts, pages, media, or custom post types.',
    features: ['Full site export', 'Posts only', 'Pages only', 'Custom date range'],
  },
];

const healthChecks = [
  { icon: '', label: 'HTTPS / SSL Active', status: 'good' },
  { icon: '', label: 'PHP Version Up to Date', status: 'good' },
  { icon: '', label: 'Plugin Compatibility', status: 'warn' },
  { icon: '', label: 'Database Optimization', status: 'good' },
  { icon: '', label: 'Background Tasks Running', status: 'good' },
  { icon: '', label: 'File Permissions Secure', status: 'good' },
];

export default function ToolsSection() {
  return (
    <SectionContainer id="tools">
      <FadeUp>
        <div className="slide-badge"><span>Slide 18</span></div>
        <span className="section-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
          </svg>
          Section 11 — Tools
        </span>
        <h2 className="section-title">Import, Export & <span className="white-text">Site Health</span></h2>
        <p className="section-subtitle">
          WordPress Tools provides built-in utilities for migrating content, exporting backups, and monitoring your website's technical health and performance status.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div className="grid-2" style={{ marginBottom: '2.5rem' }}>
          {toolItems.map(tool => (
            <div key={tool.title} className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.75rem' }}>{tool.icon}</span>
                <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1.2rem' }}>{tool.title}</h3>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-400)', lineHeight: 1.65, marginBottom: '1rem' }}>{tool.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {tool.features.map(f => (
                  <span key={f} className="tag-chip">{f}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="gold-divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Site <span className="white-text">Health Check</span>
        </h3>
        <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
          Tools → Site Health scans your WordPress installation and provides a detailed report on security, performance, and configuration issues.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div className="screenshot-row">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {healthChecks.map(h => (
              <div key={h.label} className="step-item" style={{ padding: '0.85rem 1rem', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.1rem' }}>{h.icon}</span>
                  <span style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>{h.label}</span>
                </div>
                <span style={{
                  padding: '0.2rem 0.6rem', borderRadius: 50,
                  fontSize: '0.7rem', fontFamily: 'Poppins, sans-serif', fontWeight: 700,
                  ...(h.status === 'good'
                    ? { background: 'rgba(92,217,136,0.15)', color: '#5cd988', border: '1px solid rgba(92,217,136,0.3)' }
                    : { background: 'rgba(255,255,255,0.1)', color: '#D4AF37', border: '1px solid rgba(255,255,255,0.2)' }),
                }}>
                  {h.status === 'good' ? ' Good' : '⚠ Warn'}
                </span>
              </div>
            ))}
          </div>
          <ModuleImage src="/images/wp_tools.png" alt="WordPress Site Health" label="WordPress Tools Screen" height={280} />
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
