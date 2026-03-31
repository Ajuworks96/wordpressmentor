import { SectionContainer, FadeUp } from '../components/SectionContainer';

const tools = [
  {
    name: 'coolors.co',
    category: 'Color Palette Generator',
    icon: '',
    url: 'https://coolors.co',
    desc: 'Generate beautiful color palettes instantly. Press [Space] to generate. Lock your favorite colors and keep exploring. Export as CSS, HEX, or custom formats.',
    features: ['Press spacebar to generate palettes', 'Lock specific colors to keep them', 'Explore trending palettes', 'Export as CSS or image'],
    tip: 'Choose 2 main brand colors + 1 neutral (white/black) + 2 complementary colors.',
  },
  {
    name: 'fontjoy.com',
    category: 'Font Pairing Generator',
    icon: '',
    url: 'https://fontjoy.com',
    desc: 'Instantly generate beautiful font combinations for headings and body text using AI. Connects directly to Google Fonts — copy the font name and paste it into Elementor Global Fonts.',
    features: ['AI-powered font pairing', 'Shows heading + body preview', 'Links to Google Fonts', 'Contrast and balance sliders'],
    tip: 'Use a bold/geometric font for headings, a clean readable font for body text.',
  },
  {
    name: 'flaticon.com',
    category: 'Free Icon Library',
    icon: '⭐',
    url: 'https://flaticon.com',
    desc: '12+ million free icons in SVG, PNG, and icon font formats. Perfect for WordPress websites, Elementor Icon Box widgets, and UI design. Attribution required on free plan.',
    features: ['12M+ free icons', 'Download PNG or SVG', 'Icon packs by category', 'Free with attribution'],
    tip: 'Download PNG (64px or 128px) for web use, or SVG for scalable icons in Elementor.',
  },
  {
    name: 'tinypng.com',
    category: 'Image Compressor',
    icon: '',
    url: 'https://tinypng.com',
    desc: 'Compress PNG and JPEG images by up to 80% without visible quality loss. Faster images = better Google rankings and lower bounce rates. Essential before uploading to WordPress.',
    features: ['Up to 80% file size reduction', 'Supports PNG and JPEG', 'Batch compress 20 files', 'Preserves image quality'],
    tip: 'Always compress images before uploading to WordPress Media Library. Page speed = SEO.',
  },
  {
    name: 'unsplash.com',
    category: 'Free Stock Photos',
    icon: '',
    url: 'https://unsplash.com',
    desc: 'High-quality free stock photos for commercial and personal projects. No attribution required. Download and use directly as WordPress banner images, section backgrounds, or blog covers.',
    features: ['Completely free', 'No attribution needed', 'High resolution downloads', 'Searchable by topic'],
    tip: 'Use Unsplash for hero backgrounds and blog featured images. Always compress before use.',
  },
  {
    name: 'canva.com',
    category: 'Graphic Design Tool',
    icon: '',
    url: 'https://canva.com',
    desc: 'Design logos, banners, social media posts, and featured images online. The free plan is powerful enough for most WordPress website graphics. Export as PNG for web use.',
    features: ['Free plan available', 'Logo & banner templates', 'Social media post sizes', 'Export as PNG/PDF'],
    tip: 'Use Canva to create your site logo (download as PNG with transparent background).',
  },
];

export default function ResourcesSection() {
  return (
    <SectionContainer id="resources">
      <FadeUp>
        <div className="slide-badge">Module 30</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          Section 30 — Essential Web Design Resources
        </span>
        <h2 className="section-title">Free Tools Every <span className="white-text">Web Designer Needs</span></h2>
        <p className="section-subtitle">
          These 6 free tools are used by professional web designers every day. Bookmark all of them — you will need them when working on colors, fonts, icons, images, and optimization for your WordPress projects.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <img src="/images/resources.png" alt="Web Design Tools: coolors, fontjoy, flaticon, tinypng" className="module-image" style={{ marginBottom:'2rem', maxHeight:480, objectFit:'cover' }} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>
          {tools.map((tool, i) => (
            <div key={tool.name} className="glass-card" style={{ display:'grid', gridTemplateColumns:'280px 1fr', gap:'1.5rem', alignItems:'start', padding:'1.5rem' }}>
              <div>
                <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'0.75rem' }}>
                  <span style={{ fontSize:'1.75rem' }}>{tool.icon}</span>
                  <div>
                    <div style={{ fontFamily:'Poppins,sans-serif', fontWeight:800, fontSize:'1.05rem' }}>{tool.name}</div>
                    <div style={{ fontSize:'0.7rem', color:'var(--gray-500)', fontFamily:'Poppins,sans-serif', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em' }}>{tool.category}</div>
                  </div>
                </div>
                <p style={{ fontSize:'0.82rem', color:'var(--gray-400)', lineHeight:1.65, marginBottom:'0.75rem' }}>{tool.desc}</p>
                <a href={tool.url} target="_blank" rel="noopener noreferrer" style={{ fontFamily:'Poppins,sans-serif', fontSize:'0.78rem', color:'var(--white)', fontWeight:600, textDecoration:'none', borderBottom:'1px solid rgba(255,255,255,0.3)', paddingBottom:'1px' }}>
                  → {tool.url}
                </a>
              </div>
              <div>
                <div style={{ marginBottom:'0.75rem' }}>
                  <div style={{ fontFamily:'Poppins,sans-serif', fontWeight:600, fontSize:'0.8rem', color:'var(--gray-400)', marginBottom:'0.5rem' }}>KEY FEATURES</div>
                  <div style={{ display:'flex', flexDirection:'column', gap:'0.3rem' }}>
                    {tool.features.map(f => (
                      <div key={f} style={{ display:'flex', gap:'0.5rem', alignItems:'center' }}>
                        <div style={{ width:14, height:14, borderRadius:3, background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                        </div>
                        <span style={{ fontSize:'0.8rem', color:'var(--gray-300)' }}>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ padding:'0.75rem', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, borderLeft:'2px solid rgba(255,255,255,0.35)' }}>
                  <div style={{ fontSize:'0.68rem', fontFamily:'Poppins,sans-serif', fontWeight:700, color:'var(--gray-500)', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:'0.3rem' }}>Pro Tip</div>
                  <div style={{ fontSize:'0.8rem', color:'var(--gray-300)', lineHeight:1.6 }}>{tool.tip}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
