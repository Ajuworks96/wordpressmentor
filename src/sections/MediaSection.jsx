import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const uploadTips = [
  { icon: '', tip: 'Resize images to max 1920px width before uploading — larger files slow your site.' },
  { icon: '', tip: 'Always compress through tinypng.com before uploading — reduce size by 70-80%.' },
  { icon: '', tip: 'Always fill in the Alt Text field for accessibility and SEO benefits.' },
  { icon: '', tip: 'WordPress auto-organizes uploads in folders by year/month: /wp-content/uploads/2024/03/' },
];

const formats = [
  { ext: 'JPEG/JPG', use: 'Photos, hero images, blog thumbnails', quality: '80%' },
  { ext: 'PNG', use: 'Logos, icons, images with transparent background', quality: '100%' },
  { ext: 'WebP', use: 'Modern format — smallest size, best quality. Use for all new images', quality: 'Excellent' },
  { ext: 'SVG', use: 'Vector logos, icons — scales infinitely without quality loss', quality: 'Vector' },
  { ext: 'GIF', use: 'Simple animations only — very large file size', quality: 'Avoid' },
];

const steps = [
  { title: 'Go to Media → Add New', desc: 'Click Media in the sidebar, then click "Add New Media File" at the top.' },
  { title: 'Upload Your Image', desc: 'Drag and drop files onto the page, or click "Select Files" to browse your computer.' },
  { title: 'Fill in the Alt Text', desc: 'Click the uploaded image → In Attachment Details, type a description in the Alt Text field.' },
  { title: 'Copy the Image URL', desc: 'Click "Copy URL to clipboard" to use the image URL in posts or custom HTML.' },
  { title: 'Use in a Page/Post', desc: 'In the editor, click + → Image block → Media Library → select your image → Insert.' },
];

export default function MediaSection() {
  return (
    <SectionContainer id="media">
      <FadeUp>
        <div className="slide-badge">Module 07</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          Section 7 — Media Library
        </span>
        <h2 className="section-title">Media <span className="white-text">Library Overview</span></h2>
        <p className="section-subtitle">
          The Media Library stores all the images, videos, PDFs, and files you upload to WordPress. Every image you add to a post or page gets stored here automatically.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <ModuleImage src="/images/wp_media.png" alt="WordPress Media Library Grid View" label="Media Library — Grid view with Attachment Details panel" height={420} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>How to Upload Files</h3>
        <div className="step-list" style={{ marginBottom:'2rem' }}>
          {steps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Image Formats Guide</h3>
        <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem', marginBottom:'1.5rem' }}>
          <div style={{ display:'grid', gridTemplateColumns:'100px 1fr 90px', gap:'0.75rem', padding:'0.55rem 1rem', background:'rgba(255,255,255,0.07)', borderRadius:8, fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'0.72rem', color:'var(--gray-400)', textTransform:'uppercase' }}>
            <span>Format</span><span>Best For</span><span>Quality</span>
          </div>
          {formats.map(f => (
            <div key={f.ext} style={{ display:'grid', gridTemplateColumns:'100px 1fr 90px', gap:'0.75rem', padding:'0.55rem 1rem', background:'var(--glass-bg)', border:'1px solid var(--glass-border)', borderRadius:8 }}>
              <span style={{ fontFamily:'JetBrains Mono,monospace', fontSize:'0.82rem', fontWeight:600 }}>{f.ext}</span>
              <span style={{ fontSize:'0.82rem', color:'var(--gray-300)' }}>{f.use}</span>
              <span style={{ fontSize:'0.78rem', color: f.quality==='Avoid'?'rgba(255,100,100,0.8)': f.quality==='Excellent'?'rgba(100,220,100,0.8)':'var(--gray-400)' }}>{f.quality}</span>
            </div>
          ))}
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.6rem' }}>
          {uploadTips.map(t => (
            <div key={t.tip} className="step-item">
              <span style={{ fontSize:'1.1rem' }}>{t.icon}</span>
              <span style={{ fontSize:'0.82rem', color:'var(--gray-400)', lineHeight:1.6 }}>{t.tip}</span>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
