import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const pageTypes = [
  { icon: '', title: 'Home Page', desc: 'Your landing page — first impression. Usually has hero, services, and CTA.' },
  { icon: '', title: 'About Page', desc: 'Tells your story, mission, team, and brand values.' },
  { icon: '', title: 'Contact Page', desc: 'Shows contact form, address, phone, email, and map.' },
  { icon: '', title: 'Services Page', desc: 'Lists what you offer with descriptions and pricing.' },
  { icon: '', title: 'Privacy Policy', desc: 'Required by law. Explains how you collect and use visitor data.' },
  { icon: '', title: 'Terms & Conditions', desc: 'Legal rules for using your website or services.' },
];

const addPageSteps = [
  { title: 'Go to Pages → Add New', desc: 'In the WP sidebar, click Pages, then click "Add New" at the top.' },
  { title: 'Enter a Page Title', desc: 'Click "Add title..." and type your page name e.g., "About Us".' },
  { title: 'Click "Edit with Elementor"', desc: 'Click the big blue "Edit with Elementor" button to open the page builder.' },
  { title: 'Design the Page', desc: 'Add sections, columns, and widgets to build your layout in Elementor.' },
  { title: 'Click "Publish"', desc: 'When done, click the green Publish button at the bottom of the Elementor sidebar.' },
  { title: 'View the Page', desc: 'Click the eye icon to preview, or go to your site URL to see the live page.' },
];

export default function PagesSection() {
  return (
    <SectionContainer id="pages">
      <FadeUp>
        <div className="slide-badge">Module 04</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          Section 4 — WordPress Pages
        </span>
        <h2 className="section-title">What are <span className="white-text">WordPress Pages?</span></h2>
        <p className="section-subtitle">
          Pages are static content areas — they don't have dates, categories, or tags. They are permanent parts of your site structure like Home, About, Services, and Contact.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <ModuleImage src="/images/wp_add_page.png" alt="WordPress Add New Page Editor" label="Pages → Add New — Gutenberg Block Editor" height={380} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Common Website Pages</h3>
        <div className="grid-3" style={{ marginBottom:'2rem' }}>
          {pageTypes.map(p => (
            <div key={p.title} className="info-card">
              <div style={{ fontSize:'1.5rem' }}>{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>How to Create a Page — Step by Step</h3>
        <div className="step-list">
          {addPageSteps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div className="warning-note" style={{ marginTop:'1.5rem' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink:0 }}><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
          <p><strong>Pages vs Posts:</strong> Pages are for evergreen content (About, Contact). Posts are for time-sensitive content like blog articles. Pages do NOT appear in your blog feed — posts do.</p>
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
