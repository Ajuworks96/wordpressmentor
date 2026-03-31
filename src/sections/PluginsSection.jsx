import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const pluginTypes = [
  { icon: '', label: 'Security', example: 'Wordfence, iThemes Security' },
  { icon: '', label: 'Performance', example: 'WP Rocket, LiteSpeed Cache' },
  { icon: '', label: 'Email Marketing', example: 'MailChimp, FluentCRM' },
  { icon: '', label: 'eCommerce', example: 'WooCommerce' },
  { icon: '', label: 'Analytics', example: 'MonsterInsights, GA4' },
  { icon: '', label: 'Page Builder', example: 'Elementor, Divi Builder' },
  { icon: '', label: 'SEO', example: 'Yoast SEO, RankMath' },
  { icon: '', label: 'Image Optimize', example: 'Smush, ShortPixel' },
];

const steps = [
  { title: 'Plugins → Add New Plugin', desc: 'Go to Plugins in the sidebar, then click "Add New Plugin" at the top.' },
  { title: 'Search for Plugin', desc: 'Use the search bar to find the plugin. Example: type "Elementor" and press Enter.' },
  { title: 'Click "Install Now"', desc: 'Click the Install Now button next to the desired plugin to download it.' },
  { title: 'Click "Activate"', desc: 'After installation, click Activate to enable the plugin on your site.' },
  { title: 'Configure Settings', desc: 'Go to the new plugin settings page to configure its options.' },
];

const esentialPlugins = [
  { name: 'Elementor', use: 'Page builder — drag and drop design' },
  { name: 'ElementsKit Lite', use: 'Header/footer builder + mega menu' },
  { name: 'Contact Form 7', use: 'Contact and inquiry forms' },
  { name: 'WP Mail SMTP', use: 'Reliable email delivery via Brevo/Gmail' },
  { name: 'Yoast SEO', use: 'Search engine optimization' },
  { name: 'UpdraftPlus', use: 'Automated backups to Google Drive' },
  { name: 'Akismet', use: 'Spam comment protection' },
  { name: 'LiteSpeed Cache', use: 'Speed optimization and caching' },
];

export default function PluginsSection() {
  return (
    <SectionContainer id="plugins">
      <FadeUp>
        <div className="slide-badge">Module 10</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>
            <line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>
          </svg>
          Section 10 — Plugins
        </span>
        <h2 className="section-title">Power of <span className="white-text">WordPress Plugins</span></h2>
        <p className="section-subtitle">
          Plugins are apps that add features to WordPress without writing code. There are 60,000+ free plugins in the WordPress directory — for SEO, forms, security, speed, eCommerce, and more.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <ModuleImage src="/images/wp_dashboard.png" alt="WordPress Plugins Add New Screen" label="Plugins → Add New Plugin — Search, Install Now, Activate" height={320} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Plugin Categories</h3>
        <div className="grid-4" style={{ marginBottom:'2rem' }}>
          {pluginTypes.map(p => (
            <div key={p.label} className="info-card" style={{ padding:'1.1rem' }}>
              <div style={{ fontSize:'1.5rem' }}>{p.icon}</div>
              <h3 style={{ fontSize:'0.88rem' }}>{p.label}</h3>
              <p style={{ fontSize:'0.75rem', color:'var(--gray-500)' }}>{p.example}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>How to Install a Plugin</h3>
        <div className="step-list" style={{ marginBottom:'2rem' }}>
          {steps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Essential Plugins for Every Site</h3>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.5rem' }}>
          {esentialPlugins.map(p => (
            <div key={p.name} style={{ display:'flex', gap:'0.75rem', alignItems:'center', padding:'0.65rem 0.9rem', background:'var(--glass-bg)', border:'1px solid var(--glass-border)', borderRadius:9 }}>
              <div style={{ width:36, height:36, borderRadius:8, background:'rgba(255,255,255,0.07)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'0.7rem', textAlign:'center' }}></div>
              <div>
                <div style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'0.84rem' }}>{p.name}</div>
                <div style={{ fontSize:'0.75rem', color:'var(--gray-500)' }}>{p.use}</div>
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
