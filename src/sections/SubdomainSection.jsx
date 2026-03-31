import { SectionContainer, FadeUp } from '../components/SectionContainer';

const subdomainSteps = [
  { title: 'Login to hPanel', desc: 'Go to hpanel.hostinger.com and log in with your credentials.' },
  { title: 'Go to Domains → Subdomains', desc: 'In the left sidebar, click Domains, then select Subdomains from the menu.' },
  { title: 'Enter Subdomain Name', desc: 'Type your subdomain prefix — e.g., "demo" to create demo.arjundev.in.' },
  { title: 'Create the Subdomain', desc: 'Click the Create button. The subdomain is created instantly in hPanel.' },
];

const wpInstallSteps = [
  { title: 'Go to Websites → Add Website', desc: 'In hPanel dashboard, click Websites in the left menu, then Add Website.' },
  { title: 'Select "Existing Domain"', desc: 'Choose your existing subdomain (e.g., demo.arjundev.in) from the dropdown.' },
  { title: 'Choose WordPress', desc: 'Select "WordPress" from the platform selection screen.' },
  { title: 'Fill WordPress Details', desc: 'Enter your site title, admin username, email, and a strong password.' },
  { title: 'Click Install', desc: 'Hostinger auto-installs WordPress. Wait 2–5 minutes for completion.' },
  { title: 'Access wp-admin', desc: 'Visit demo.arjundev.in/wp-admin and log in with the credentials you set.' },
];

const backupSteps = [
  { title: 'Go to Hosting → Backups', desc: 'In hPanel, navigate to the Hosting section and click Backups.' },
  { title: 'Select Backup Point', desc: 'Choose a date from the available backup list (daily/weekly backups).' },
  { title: 'Download or Restore', desc: 'Click Download to save to your computer, or Restore to revert the site.' },
  { title: 'Plugin Backup (UpdraftPlus)', desc: 'Install UpdraftPlus plugin → Set schedule → Backup to Google Drive or Dropbox.' },
];

export default function SubdomainSection() {
  return (
    <SectionContainer id="subdomain">
      <FadeUp>
        <div className="slide-badge">Module 02</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
          Section 2 — Subdomain, Backup & WP Install
        </span>
        <h2 className="section-title">Subdomain, Backup & <span className="white-text">WordPress Install</span></h2>
        <p className="section-subtitle">
          A subdomain lets you run a separate WordPress site on a prefix of your domain. This is perfect for client demos, staging environments, or student practice projects — completely free with your hosting.
        </p>
      </FadeUp>

      {/* What is a subdomain */}
      <FadeUp delay={0.08}>
        <div className="glass-card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.15rem', marginBottom:'0.75rem' }}>What is a Subdomain?</h3>
          <p style={{ color:'var(--gray-400)', fontSize:'0.9rem', lineHeight:1.7, marginBottom:'1rem' }}>
            A subdomain is a prefix that comes before your main domain name. It creates a completely separate section of your website with its own files and WordPress installation.
          </p>
          <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap', alignItems:'center', fontFamily:'JetBrains Mono, monospace', fontSize:'1rem' }}>
            <div style={{ padding:'0.6rem 1rem', background:'var(--bg-3)', border:'1px solid var(--glass-border)', borderRadius:8 }}>
              <span style={{ color:'var(--gray-500)' }}>demo</span>
              <span style={{ color:'var(--white)' }}>.</span>
              <span style={{ color:'var(--gray-300)' }}>arjundev.in</span>
            </div>
            <span style={{ color:'var(--gray-500)' }}>→ Subdomain: demo | Main domain: arjundev.in</span>
          </div>
        </div>
      </FadeUp>

      {/* Subdomain creation */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>Create a Subdomain in hPanel</h3>
        <div className="screenshot-row" style={{ marginBottom: '2rem' }}>
          <div className="step-list">
            {subdomainSteps.map((s, i) => (
              <div key={i} className="step-item">
                <div className="step-number">{i + 1}</div>
                <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
          <img src="/images/subdomain.png" alt="Hostinger Subdomain Creation" className="module-image" />
        </div>
      </FadeUp>

      <div className="divider" />

      {/* WP Install */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>Install WordPress on Subdomain</h3>
        <div className="step-list" style={{ marginBottom: '2rem' }}>
          {wpInstallSteps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
        <img src="/images/wp_dashboard.png" alt="WordPress Dashboard after Installation" className="module-image" style={{ maxHeight: 380, objectFit: 'cover' }} />
      </FadeUp>

      <div className="divider" />

      {/* Backup */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>How to Get a Backup</h3>
        <div className="step-list" style={{ marginBottom: '1.5rem' }}>
          {backupSteps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
        <div className="warning-note">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink:0 }}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <p><strong>Never skip backups!</strong> Always backup before updating plugins, themes, or WordPress core. Use UpdraftPlus for automated scheduled cloud backups. Hostinger also provides daily backups on Premium+ plans.</p>
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
