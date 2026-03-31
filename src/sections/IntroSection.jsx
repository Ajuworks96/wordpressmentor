import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const widgets = [
  { icon: '', title: 'At a Glance', desc: 'Shows your total posts, pages, and comments count instantly.' },
  { icon: '', title: 'Quick Draft', desc: 'Write a quick post idea and save it as draft without leaving the dashboard.' },
  { icon: '', title: 'Activity', desc: 'Displays recently published posts and latest comments submitted.' },
  { icon: '', title: 'WordPress News', desc: 'Official WordPress announcements, updates, and blog posts feed.' },
];

const sidebarItems = [
  { label: 'Dashboard', desc: 'Home, Updates' },
  { label: 'Posts', desc: 'All Posts, Add New, Categories, Tags' },
  { label: 'Media', desc: 'Library, Add New' },
  { label: 'Pages', desc: 'All Pages, Add New' },
  { label: 'Comments', desc: 'Moderate, Reply, Delete' },
  { label: 'Appearance', desc: 'Themes, Menus, Customize, Editor' },
  { label: 'Plugins', desc: 'Installed, Add New' },
  { label: 'Users', desc: 'All Users, Add New, Profile' },
  { label: 'Tools', desc: 'Import, Export, Site Health' },
  { label: 'Settings', desc: 'General, Reading, Permalinks' },
];

export default function IntroSection() {
  return (
    <SectionContainer id="intro">
      <FadeUp>
        <div className="slide-badge">Module 03</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          Section 3 — WordPress Dashboard
        </span>
        <h2 className="section-title">The WordPress <span className="white-text">Dashboard</span></h2>
        <p className="section-subtitle">
          Once you install WordPress and log in at <code style={{ background:'rgba(255,255,255,0.08)', padding:'0.1rem 0.45rem', borderRadius:4, fontFamily:'JetBrains Mono,monospace', fontSize:'0.85em' }}>/wp-admin</code>, you land on the Dashboard Home — your website's control center.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <ModuleImage src="/images/wp_dashboard.png" alt="WordPress Dashboard Home Screen" label="WordPress Dashboard Home — wp-admin" height={380} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Dashboard Widget Overview</h3>
        <div className="grid-4" style={{ marginBottom:'2rem' }}>
          {widgets.map(w => (
            <div key={w.title} className="info-card">
              <div style={{ fontSize:'1.5rem' }}>{w.icon}</div>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>The Sidebar Navigation Menu</h3>
        <p style={{ fontSize:'0.875rem', color:'var(--gray-400)', lineHeight:1.7, marginBottom:'1rem' }}>
          The left sidebar is your primary navigation. Each menu item links to a different feature area of WordPress. Hover over any item to see its sub-menu options.
        </p>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.45rem' }}>
          {sidebarItems.map((item, i) => (
            <div key={item.label} style={{ display:'flex', gap:'0.75rem', alignItems:'flex-start', padding:'0.65rem 0.9rem', background:'var(--glass-bg)', border:'1px solid var(--glass-border)', borderRadius:8 }}>
              <div style={{ width:22, height:22, borderRadius:5, background:'rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'0.7rem' }}>{i+1}</div>
              <div>
                <div style={{ fontFamily:'Poppins,sans-serif', fontWeight:600, fontSize:'0.85rem' }}>{item.label}</div>
                <div style={{ fontSize:'0.75rem', color:'var(--gray-500)' }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
