import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const updateTypes = [
  { icon: '', type: 'WordPress Core', desc: 'Major and minor releases of WordPress itself. Always essential — fixes security holes and adds features.', risk: 'Low' },
  { icon: '', type: 'Plugin Updates', desc: 'Updates to installed plugins. Each plugin developer releases fixes independently. Update one at a time.', risk: 'Medium' },
  { icon: '', type: 'Theme Updates', desc: 'Updates your active theme. If you have customized theme files directly, updates may overwrite changes.', risk: 'Medium-High' },
  { icon: '', type: 'Translation Updates', desc: 'Language file updates. Safe to apply anytime — no risk of breaking site functionality.', risk: 'Very Low' },
];

const updateSteps = [
  { title: 'Take a Full Backup First', desc: 'NEVER update without backup. Use UpdraftPlus plugin or Hostinger auto-backup. Download to local too.' },
  { title: 'Go to Dashboard → Updates', desc: 'Click Dashboard in sidebar, then click Updates. See all pending core, plugin, and theme updates.' },
  { title: 'Update WordPress Core', desc: 'If WP core update is available, click "Update Now". The site may briefly go offline during update.' },
  { title: 'Update Plugins One by One', desc: 'Select all plugins → Update Plugins. Or update one at a time and test your site after each.' },
  { title: 'Update Themes', desc: 'Check if Hello Elementor has an update → click Update. Visit your site to check nothing broke.' },
  { title: 'Test Your Website', desc: 'After all updates, visit your homepage, blog, contact form — test that everything still works.' },
];

export default function UpdatesSection() {
  return (
    <SectionContainer id="updates">
      <FadeUp>
        <div className="slide-badge">Module 08</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1 .02-8.41"/></svg>
          Section 8 — Updates
        </span>
        <h2 className="section-title">Core, Plugin & <span className="white-text">Theme Updates</span></h2>
        <p className="section-subtitle">
          Keeping WordPress, themes, and plugins updated is crucial for security, performance, and compatibility. Outdated plugins are the #1 cause of hacked WordPress sites.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <ModuleImage src="/images/wp_updates.png" alt="WordPress Updates Page" label="Dashboard → Updates — Core, Plugin & Theme updates pending" height={420} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Types of Updates</h3>
        <div className="grid-4" style={{ marginBottom:'2rem' }}>
          {updateTypes.map(u => (
            <div key={u.type} className="info-card">
              <div style={{ fontSize:'1.5rem' }}>{u.icon}</div>
              <h3>{u.type}</h3>
              <p style={{ fontSize:'0.78rem' }}>{u.desc}</p>
              <div style={{ marginTop:'0.5rem' }}>
                <span className="tag-chip" style={{ fontSize:'0.68rem' }}>Risk: {u.risk}</span>
              </div>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Safe Update Process</h3>
        <div className="step-list">
          {updateSteps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div className="warning-note" style={{ marginTop:'1.5rem' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink:0 }}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <p><strong>Golden Rule:</strong> Backup → Update → Test. Never update a live production site without a backup. If something breaks after an update, you can restore within minutes using your backup.</p>
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
