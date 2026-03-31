import { SectionContainer, FadeUp } from '../components/SectionContainer';

const yoastSetupSteps = [
  { title: 'Install Yoast SEO Plugin', desc: 'Plugins → Add New → Search "Yoast SEO" → Install & Activate.' },
  { title: 'Run Setup Wizard', desc: 'Go to SEO → General → Configuration Wizard to set up your site type, name, and social profiles.' },
  { title: 'Set Site Title & Tagline', desc: 'Go to Settings → General to set your WordPress Site Title and Tagline (shown in Google search results).' },
  { title: 'Edit Each Post/Page SEO', desc: 'Scroll to the Yoast SEO box at the bottom of the editor. Set Focus Keyphrase, SEO Title, and Meta Description.' },
  { title: 'Fix SEO issues in the checklist', desc: 'Yoast shows red, orange, and green indicators. Aim for all-green before publishing.' },
  { title: 'Submit Sitemap to Google', desc: 'Copy your sitemap URL: yoursite.com/sitemap_index.xml → Submit in Google Search Console.' },
];

const seoFactors = [
  { icon: '', title: 'Focus Keyphrase', desc: 'The main keyword you want to rank for. Yoast checks your content for this keyphrase.' },
  { icon: '', title: 'SEO Title', desc: 'The title that appears in Google results. Should include your keyphrase and be under 60 characters.' },
  { icon: '', title: 'Meta Description', desc: 'The snippet shown below the title in Google. Should be 120–160 characters. Include the keyphrase.' },
  { icon: '', title: 'Slug / Permalink', desc: 'Your URL slug. Keep it short, lowercase, and include the main keyword.' },
  { icon: '', title: 'OG Image', desc: 'The image shown when your page is shared on Facebook/WhatsApp. Should be 1200×630px.' },
  { icon: '', title: 'Internal Links', desc: 'Link to other pages/posts on your own site to help Google understand your content structure.' },
];

const seoChecklist = [
  'Keyphrase in the first paragraph', 
  'Keyphrase in page title',
  'Keyphrase in URL slug', 
  'Keyphrase in Meta Description',
  'Images have Alt text', 
  'Post has at least 300 words',
  'No broken links', 
  'Readable sentence lengths',
];

export default function SeoSection() {
  return (
    <SectionContainer id="seo">
      <FadeUp>
        <div className="slide-badge">Module 23</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          Section 23 — SEO with Yoast
        </span>
        <h2 className="section-title">Basic SEO with <span className="white-text">Yoast Plugin</span></h2>
        <p className="section-subtitle">
          SEO (Search Engine Optimization) helps your website appear higher on Google. The Yoast SEO plugin makes it beginner-friendly by analyzing your content and giving you a simple checklist to follow.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <img src="/images/yoast_seo.png" alt="Yoast SEO Plugin in WordPress" className="module-image" style={{ marginBottom:'2rem', maxHeight:420, objectFit:'cover' }} />
      </FadeUp>

      <FadeUp delay={0.08}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>Key SEO Factors</h3>
        <div className="grid-3" style={{ marginBottom:'2rem' }}>
          {seoFactors.map(f => (
            <div key={f.title} className="info-card">
              <div style={{ fontSize:'1.5rem' }}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.25rem', marginBottom:'1rem' }}>Setup Yoast SEO — Step by Step</h3>
        <div className="screenshot-row" style={{ marginBottom:'2rem' }}>
          <div className="step-list">
            {yoastSetupSteps.map((s, i) => (
              <div key={i} className="step-item">
                <div className="step-number">{i + 1}</div>
                <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
          <div>
            <div style={{ marginBottom:'1rem' }}>
              <h4 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'0.95rem', marginBottom:'0.75rem' }}>SEO Checklist (aim for all )</h4>
              <div style={{ display:'flex', flexDirection:'column', gap:'0.45rem' }}>
                {seoChecklist.map(item => (
                  <div key={item} style={{ display:'flex', gap:'0.6rem', alignItems:'center', padding:'0.55rem 0.75rem', background:'var(--glass-bg)', border:'1px solid var(--glass-border)', borderRadius:7 }}>
                    <div style={{ width:18, height:18, borderRadius:4, border:'1.5px solid rgba(255,255,255,0.3)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <span style={{ fontSize:'0.8rem', color:'var(--gray-300)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div className="warning-note">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink:0 }}><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
          <p><strong>Important:</strong> SEO takes time. Do not expect immediate Google ranking. Focus on writing high-quality, original content with proper keywords. Consistent publishing + internal linking + fast site speed = long-term results.</p>
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
