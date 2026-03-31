import '../styles/Sidebar.css';

const NAV_ITEMS = [
  { id: 'hero', label: 'Hero & Intro', slide: '00', group: 'Getting Started' },
  { id: 'hosting', label: 'Hosting & Domain', slide: '01', group: 'Getting Started' },
  { id: 'subdomain', label: 'Subdomain & Install', slide: '02', group: 'Getting Started' },
  { id: 'intro', label: 'WP Dashboard', slide: '03', group: 'WordPress Basics' },
  { id: 'pages', label: 'Pages', slide: '04', group: 'WordPress Basics' },
  { id: 'posts', label: 'Posts & Blog', slide: '05', group: 'WordPress Basics' },
  { id: 'comments', label: 'Comments', slide: '06', group: 'WordPress Basics' },
  { id: 'media', label: 'Media Library', slide: '07', group: 'WordPress Basics' },
  { id: 'updates', label: 'Updates', slide: '08', group: 'WordPress Basics' },
  { id: 'appearance', label: 'Appearance', slide: '09', group: 'WordPress Basics' },
  { id: 'plugins', label: 'Plugins', slide: '10', group: 'WordPress Basics' },
  { id: 'users', label: 'Users & Roles', slide: '11', group: 'WordPress Basics' },
  { id: 'tools', label: 'Tools', slide: '12', group: 'WordPress Basics' },
  { id: 'settings', label: 'Settings', slide: '13', group: 'WordPress Basics' },
  { id: 'theme-setup', label: 'Theme Setup', slide: '14', group: 'Elementor' },
  { id: 'elementor-intro', label: 'Elementor Intro', slide: '15', group: 'Elementor' },
  { id: 'global-styles', label: 'Global Styles', slide: '16', group: 'Elementor' },
  { id: 'layout', label: 'Layout & Grid', slide: '17', group: 'Elementor' },
  { id: 'widgets', label: 'Widgets', slide: '18', group: 'Elementor' },
  { id: 'header-footer', label: 'Header & Footer', slide: '19', group: 'Elementor' },
  { id: 'menu', label: 'Menus', slide: '20', group: 'Elementor' },
  { id: 'responsive', label: 'Responsive', slide: '21', group: 'Elementor' },
  { id: 'contact-form', label: 'Contact Form 7', slide: '22', group: 'Advanced' },
  { id: 'seo', label: 'SEO with Yoast', slide: '23', group: 'Advanced' },
  { id: 'backups', label: 'Backups & Migration', slide: '24', group: 'Advanced' },
  { id: 'security', label: 'Website Security', slide: '25', group: 'Advanced' },
  { id: 'caching', label: 'Speed & Caching', slide: '26', group: 'Advanced' },
  { id: 'tracking', label: 'Analytics & Tracking', slide: '27', group: 'Advanced' },
  { id: 'woocommerce', label: 'E-Commerce', slide: '28', group: 'Advanced' },
  { id: 'best-practices', label: 'Best Practices', slide: '29', group: 'Advanced' },
  { id: 'resources', label: 'Resources', slide: '30', group: 'Advanced' },
  { id: 'conclusion', label: 'Conclusion', slide: '31', group: 'Advanced' },
];

const NAV_ICONS = {
  'Getting Started': <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>,
  'WordPress Basics': <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  'Elementor': <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg>,
  'Advanced': <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
};

// LinkedIn SVG icon
const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

// Calendar SVG icon
const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

export default function Sidebar({ activeId, progress, mobileOpen, onToggleMobile, onNavClick }) {
  const groups = [...new Set(NAV_ITEMS.map(i => i.group))];

  const content = (
    <>
      <div className="sidebar-brand">
        <div className="sidebar-brand-name">arjundev.in</div>
        <div className="sidebar-brand-sub">WordPress Full Course</div>
      </div>
      <nav className="sidebar-nav">
        {groups.map(group => (
          <div key={group}>
            <div className="nav-group-label">{group}</div>
            {NAV_ITEMS.filter(i => i.group === group).map(item => (
              <button
                key={item.id}
                className={`nav-item ${activeId === item.id ? 'active' : ''}`}
                onClick={() => onNavClick(item.id)}
              >
                <span className="nav-item-icon">{NAV_ICONS[item.group]}</span>
                <span className="nav-item-label">{item.label}</span>
                <span className="nav-item-slide">{item.slide}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>

      {/* Progress */}
      <div className="sidebar-progress">
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="progress-label">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      {/* CTA Section — LinkedIn + Book */}
      <div className="sidebar-cta">
        <a
          href="https://www.linkedin.com/in/arjunworks96/"
          target="_blank"
          rel="noopener noreferrer"
          className="sidebar-cta-linkedin"
        >
          <LinkedInIcon />
          <span>Follow on LinkedIn</span>
        </a>
        <a
          href="https://calendly.com/arjundev-in/mentoring"
          target="_blank"
          rel="noopener noreferrer"
          className="sidebar-cta-book"
        >
          <CalendarIcon />
          <span>Book a Session</span>
        </a>
      </div>
    </>
  );

  return (
    <>
      <aside className="sidebar">{content}</aside>
      <div className="mobile-topbar">
        <div className="mobile-brand">arjundev.in</div>
        <button className="hamburger-btn" onClick={onToggleMobile}>
          <span /><span /><span />
        </button>
      </div>
      {mobileOpen && (
        <>
          <div className="mobile-overlay" onClick={onToggleMobile} style={{ display: 'block' }} />
          <aside className="sidebar" style={{ zIndex: 300, width: '82vw', maxWidth: 300 }}>{content}</aside>
        </>
      )}
    </>
  );
}
