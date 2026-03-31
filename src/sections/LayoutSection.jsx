import { SectionContainer, FadeUp } from '../components/SectionContainer';

const sectionSteps = [
  { title: 'Click the "+" (Add New Section)', desc: 'In Elementor canvas, click the blue "+" icon between content areas to add a new section.' },
  { title: 'Choose Column Structure', desc: 'Select the column layout you want: 1, 2, 3, 4 columns, or custom ratios like 30/70.' },
  { title: 'Drag Widgets into Columns', desc: 'Drag any widget from the left panel into a column inside your section.' },
  { title: 'Adjust Section Width', desc: 'Click the section handle (⊞), go to Layout tab → set content width to Boxed or Full Width.' },
  { title: 'Set Column Width', desc: 'Drag the column border to resize, or enter exact percentage in column settings.' },
  { title: 'Add Background & Padding', desc: 'In section Style tab, set background color, image, or gradient. Add padding for spacing.' },
];

const gridVsFlexbox = [
  {
    title: 'CSS Flexbox',
    icon: '↔',
    border: 'rgba(255,255,255,0.15)',
    best: 'Single direction (row or column)',
    usedFor: 'Nav menus, card rows, button groups',
    direction: 'Works in ONE direction at a time',
    inElementor: 'Columns inside a section use Flexbox',
    example: 'Horizontal navigation bar, equal-height cards',
  },
  {
    title: 'CSS Grid',
    icon: '⊞',
    border: 'rgba(255,255,255,0.08)',
    best: 'Two-dimensional layout (rows AND columns)',
    usedFor: 'Image galleries, complex page layouts',
    direction: 'Works in BOTH directions simultaneously',
    inElementor: "Elementor's Grid widget (Pro) or custom CSS",
    example: 'Photo gallery, 3×3 pricing table',
  },
];

const columnTips = [
  { icon: '', tip: 'Use ratio layouts: 60/40 or 30/70 for image+text sections to create visual hierarchy.' },
  { icon: '', tip: 'On mobile, columns automatically stack vertically. Set "Column Order" to control which appears first.' },
  { icon: '', tip: 'Add background color to individual columns to create split-color section designs.' },
  { icon: '↕', tip: 'Use "Vertical Align" on columns to center content vertically inside equal-height columns.' },
];

export default function LayoutSection() {
  return (
    <SectionContainer id="layout">
      <FadeUp>
        <div className="slide-badge">Module 17</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
          Section 17 — Layout, Section & Column
        </span>
        <h2 className="section-title">Layout: Section, Column & <span className="white-text">Grid</span></h2>
        <p className="section-subtitle">
          Every Elementor page is built using a hierarchy of Sections → Columns → Widgets. Understanding this structure is the foundation of professional web design. No code needed.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <img src="/images/elementor_layout.png" alt="Elementor Layout Structure Diagram" className="module-image" style={{ marginBottom:'2rem', maxHeight: 440, objectFit: 'cover' }} />
      </FadeUp>

      {/* Hierarchy Visual */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>The Layout Hierarchy</h3>
        <div style={{ display:'flex', gap:'0', marginBottom:'2rem', borderRadius:12, overflow:'hidden', border:'1px solid var(--glass-border)' }}>
          {[
            { label:'Section', desc:'The outermost row. Contains columns. Can be full-width or boxed.', icon:'', depth:0 },
            { label:'Column', desc:'Inside sections. Divides horizontal space. Holds widgets.', icon:'', depth:1 },
            { label:'Widget', desc:'Content elements (heading, image, button) inside columns.', icon:'', depth:2 },
          ].map((item, i) => (
            <div key={item.label} style={{ flex:1, padding:'1.5rem', background:`rgba(255,255,255,${0.06 - i * 0.015})`, borderRight: i < 2 ? '1px solid var(--glass-border)' : 'none' }}>
              <div style={{ fontSize:'1.75rem', marginBottom:'0.5rem', opacity:0.6 }}>{item.icon}</div>
              <div style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1rem', color:'var(--white)', marginBottom:'0.4rem' }}>{item.label}</div>
              <div style={{ fontSize:'0.8rem', color:'var(--gray-400)', lineHeight:1.6 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </FadeUp>

      {/* How to add section */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>How to Add & Customize Sections</h3>
        <div className="screenshot-row" style={{ marginBottom:'2rem' }}>
          <div className="step-list">
            {sectionSteps.map((s, i) => (
              <div key={i} className="step-item">
                <div className="step-number">{i + 1}</div>
                <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
            <h4 style={{ fontFamily:'Poppins,sans-serif', fontWeight:600, fontSize:'0.9rem' }}>Column Tips</h4>
            {columnTips.map((t, i) => (
              <div key={i} className="step-item" style={{ padding:'0.85rem 1rem' }}>
                <span style={{ fontSize:'1.2rem' }}>{t.icon}</span>
                <span style={{ fontSize:'0.825rem', color:'var(--gray-400)', lineHeight:1.6 }}>{t.tip}</span>
              </div>
            ))}
          </div>
        </div>
      </FadeUp>

      <div className="divider" />

      {/* Grid vs Flexbox */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>CSS Grid vs Flexbox — What Beginners Need to Know</h3>
        <div className="grid-2">
          {gridVsFlexbox.map(item => (
            <div key={item.title} className="glass-card" style={{ borderColor:item.border }}>
              <div style={{ fontSize:'1.75rem', marginBottom:'0.75rem' }}>{item.icon}</div>
              <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.1rem', marginBottom:'0.75rem' }}>{item.title}</h3>
              <div style={{ display:'flex', flexDirection:'column', gap:'0.45rem' }}>
                {[
                  ['Best for', item.best],
                  ['Used for', item.usedFor],
                  ['Direction', item.direction],
                  ['In Elementor', item.inElementor],
                  ['Example', item.example],
                ].map(([k, v]) => (
                  <div key={k} style={{ display:'grid', gridTemplateColumns:'90px 1fr', gap:'0.5rem', fontSize:'0.8rem' }}>
                    <span style={{ color:'var(--gray-500)', fontFamily:'Poppins,sans-serif', fontWeight:600 }}>{k}</span>
                    <span style={{ color:'var(--gray-300)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
