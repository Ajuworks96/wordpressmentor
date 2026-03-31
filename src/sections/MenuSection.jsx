import { SectionContainer, FadeUp } from '../components/SectionContainer';

const menuSteps = [
  { title: 'Go to Appearance → Menus', desc: 'In the WordPress admin sidebar, hover over Appearance and click Menus.' },
  { title: 'Create a New Menu', desc: 'Enter a menu name (e.g., "Main Navigation") in the "Menu Name" field, then click Create Menu.' },
  { title: 'Add Pages to Menu', desc: 'From the Pages panel on the left, check the pages you want (Home, About, Services) → Click Add to Menu.' },
  { title: 'Add Blog/Posts Link', desc: 'If you have a separate blog posts page, add it under Pages. Or create a Custom Link to /blog.' },
  { title: 'Add Category Links', desc: 'Expand the Categories panel on the left → Check the categories to add → Click Add to Menu.' },
  { title: 'Add Custom Links', desc: 'Expand Custom Links → Enter URL and Link Text (e.g., WhatsApp → wa.me/919876543210) → Add to Menu.' },
  { title: 'Drag to Reorder', desc: 'Drag menu items up/down to reorder. Drag slightly right to make sub-menu items (dropdown).' },
  { title: 'Assign to Menu Location', desc: 'At the bottom, check "Primary Menu" under Display Location → Click Save Menu.' },
];

const menuTypes = [
  { icon: '', title: 'Pages', desc: 'Static pages from your WordPress site. Home, About, Contact, Services.' },
  { icon: '', title: 'Posts', desc: 'Individual blog posts. Rarely added directly — usually link to a blog archive page.' },
  { icon: '', title: 'Categories', desc: 'Post categories like "Tech", "Travel", "Marketing" — creates a category archive page.' },
  { icon: '', title: 'Custom Links', desc: 'Any URL you want — external sites, WhatsApp, phone numbers, or specific URLs.' },
];

export default function MenuSection() {
  return (
    <SectionContainer id="menu">
      <FadeUp>
        <div className="slide-badge">Module 20</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          Section 20 — Menu Creation
        </span>
        <h2 className="section-title">Creating WordPress <span className="white-text">Navigation Menus</span></h2>
        <p className="section-subtitle">
          A navigation menu is the primary way visitors explore your website. WordPress lets you create menus with pages, blog posts, categories, and custom links — all through a simple drag-and-drop interface.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>Types of Menu Items</h3>
        <div className="grid-4" style={{ marginBottom:'2rem' }}>
          {menuTypes.map(t => (
            <div key={t.title} className="info-card">
              <div style={{ fontSize:'1.75rem' }}>{t.icon}</div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>Build Your Navigation Menu — Step by Step</h3>
        <div className="step-list" style={{ marginBottom:'2rem' }}>
          {menuSteps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.05}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
          <div className="glass-card">
            <h4 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, marginBottom:'0.75rem' }}>Create Dropdown Sub-menus</h4>
            <p style={{ fontSize:'0.875rem', color:'var(--gray-400)', lineHeight:1.65 }}>
              In the Menus editor, drag a menu item slightly to the right under a parent item to create a dropdown. Sub-items appear indented in the builder. For example: Services → Web Design, SEO, Hosting.
            </p>
          </div>
          <div className="glass-card">
            <h4 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, marginBottom:'0.75rem' }}>Menu Locations</h4>
            <p style={{ fontSize:'0.875rem', color:'var(--gray-400)', lineHeight:1.65 }}>
              Your theme (or ElementsKit header builder) defines Menu Locations: Primary Menu, Footer Menu, Mobile Menu. You can create multiple menus and assign each to a different location.
            </p>
          </div>
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
