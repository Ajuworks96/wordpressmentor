import { motion } from 'framer-motion';

const checklist = [
  'Buy hosting + domain from Hostinger',
  'Create a subdomain for practice',
  'Install WordPress on your subdomain',
  'Install Hello Elementor theme',
  'Install Elementor page builder',
  'Install ElementsKit for header/footer',
  'Set global colors and fonts',
  'Design your Home, About, Contact pages',
  'Create navigation menu with all links',
  'Add Contact Form 7 + configure SMTP',
  'Set up Yoast SEO on all pages',
  'Test on mobile and fix responsiveness',
  'Set correct permalink structure',
  'Get a backup using UpdraftPlus',
  'Submit sitemap to Google Search Console',
];

const topics = [
  ' Hostinger & Domain', ' Subdomain & Install', ' WP Dashboard',
  ' Pages & Posts', ' Elementor Builder', ' Plugins & Themes',
  ' Global Styles', '⊞ Layout & Grid', ' Header & Footer',
  ' Menus', ' Contact Form 7', ' SMTP Email',
  ' Yoast SEO', ' Performance', ' Web Design Resources',
];

export default function ConclusionSection() {
  return (
    <section id="conclusion" style={{
      minHeight: '100vh', display:'flex', alignItems:'center', justifyContent:'center',
      padding: '6rem 4rem 4rem', position:'relative', overflow:'hidden',
    }}>
      <div style={{
        position:'absolute', inset:0,
        background:'radial-gradient(ellipse 70% 50% at 50% 110%, rgba(255,255,255,0.04) 0%, transparent 60%)',
        pointerEvents:'none',
      }} />

      <div style={{ width:'100%', maxWidth:1080, margin:'0 auto', position:'relative', zIndex:1 }}>
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} transition={{ duration:0.7 }} viewport={{ once:true }} style={{ textAlign:'center', marginBottom:'3rem' }}>
          <div className="slide-badge" style={{ textAlign:'center' }}>Module 31 — Final</div>
          <span className="section-badge" style={{ display:'inline-flex', margin:'0 auto 1rem' }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            Section 31 — Conclusion
          </span>
          <h2 style={{ fontFamily:'Poppins,sans-serif', fontSize:'clamp(2rem,4vw,3.25rem)', fontWeight:800, lineHeight:1.1, marginBottom:'1rem', letterSpacing:'-0.02em' }}>
            Course <span className="white-text">Complete</span>
          </h2>
          <p style={{ fontSize:'1rem', color:'var(--gray-400)', maxWidth:580, margin:'0 auto 2rem', lineHeight:1.75 }}>
            You've completed the full arjundev.in WordPress course — from buying a domain to building a live professional website with Elementor, custom menus, contact forms, and SEO optimization.
          </p>
        </motion.div>

        {/* Topics */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:0.1 }} viewport={{ once:true }} style={{ marginBottom:'2.5rem' }}>
          <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.1rem', textAlign:'center', marginBottom:'1.25rem', color:'var(--gray-400)' }}>Everything you learned</h3>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'0.6rem', justifyContent:'center' }}>
            {topics.map(t => (
              <span key={t} style={{
                display:'inline-flex', alignItems:'center', gap:'0.35rem',
                padding:'0.4rem 0.9rem', borderRadius:7,
                background:'var(--glass-bg)', border:'1px solid var(--glass-border)',
                color:'var(--gray-200)', fontFamily:'Open Sans,sans-serif', fontSize:'0.8rem',
              }}>{t}</span>
            ))}
          </div>
        </motion.div>

        {/* Checklist */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:0.2 }} viewport={{ once:true }} style={{ marginBottom:'3rem' }}>
          <div className="glass-card">
            <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.1rem', marginBottom:'1.25rem', display:'flex', alignItems:'center', gap:'0.6rem' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
              Launch Checklist — Complete Before Going Live
            </h3>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.35rem 2rem' }}>
              {checklist.map((item, i) => (
                <div key={i} style={{ display:'flex', gap:'0.65rem', alignItems:'center', padding:'0.45rem 0', borderBottom:'1px solid rgba(255,255,255,0.04)' }}>
                  <div style={{ width:20, height:20, flexShrink:0, borderRadius:5, border:'1.5px solid rgba(255,255,255,0.25)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <span style={{ fontSize:'0.82rem', color:'var(--gray-400)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div initial={{ opacity:0, scale:0.97 }} whileInView={{ opacity:1, scale:1 }} transition={{ duration:0.6, delay:0.3 }} viewport={{ once:true }}
          style={{ textAlign:'center', padding:'3rem 2rem', background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:20 }}>
          <div style={{ fontSize:'3rem', marginBottom:'1rem' }}></div>
          <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:800, fontSize:'clamp(1.5rem,3vw,2.25rem)', marginBottom:'1rem', letterSpacing:'-0.02em' }}>
            Build Your First Website <span className="white-text">Today</span>
          </h3>
          <p style={{ color:'var(--gray-400)', fontSize:'0.95rem', marginBottom:'2rem', maxWidth:500, margin:'0 auto 2rem', lineHeight:1.7 }}>
            You have all the skills. Open Hostinger, register your domain, and build your first live WordPress website. Your mentor is here to help at arjundev.in.
          </p>
          <div style={{ display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap', marginBottom:'2.5rem' }}>
            <button className="btn-white" onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior:'smooth' })}>
              ↑ Restart Course
            </button>
            <button className="btn-outline" onClick={() => document.getElementById('hosting')?.scrollIntoView({ behavior:'smooth' })}>
              Module 1: Start →
            </button>
          </div>
          <div style={{ paddingTop:'2rem', borderTop:'1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ fontFamily:'Poppins,sans-serif', fontWeight:800, fontSize:'1rem', color:'var(--white)' }}>arjundev.in</div>
            <div style={{ fontSize:'0.75rem', color:'var(--gray-600)', marginTop:'0.25rem' }}>WordPress Web Development Course · Mentor: Arjun Dev · 2024</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
