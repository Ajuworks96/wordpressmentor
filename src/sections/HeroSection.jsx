import { motion } from 'framer-motion';

export default function HeroSection() {
  const particles = Array.from({ length: 25 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    key: i,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 3,
  }));

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden', padding: '2rem',
    }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)`,
        backgroundSize: '60px 60px', pointerEvents: 'none',
      }} />

      {/* Radial glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(255,255,255,0.06) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      {/* particles */}
      {particles.map(p => (
        <motion.div key={p.key} style={{
          position: 'absolute', width: p.size, height: p.size,
          borderRadius: '50%', background: '#fff', opacity: 0.3,
          left: p.left, top: p.top,
        }}
          animate={{ y: [0, -15, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3 + p.delay, repeat: Infinity, delay: p.delay }}
        />
      ))}

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 1000 }}>

        {/* Brand */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}>
          <span className="section-badge" style={{ marginBottom: '1.5rem' }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            arjundev.in — Full WordPress Course
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.16,1,0.3,1] }}
          style={{ fontFamily:'Poppins,sans-serif', fontSize:'clamp(2.5rem,6vw,5rem)', fontWeight:800, lineHeight:1.05, marginBottom:'1.25rem', letterSpacing:'-0.03em' }}>
          WordPress Web<br />
          <span style={{ color: 'rgba(255,255,255,0.45)' }}>Development</span> Course
        </motion.h1>

        {/* Subtitle */}
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}
          style={{ fontSize:'clamp(0.95rem,1.8vw,1.15rem)', color:'var(--gray-400)', marginBottom:'2.5rem', lineHeight:1.75, maxWidth:600, margin:'0 auto 2.5rem' }}>
          A complete beginner-to-advanced training — from buying a domain to building a professional WordPress site with Elementor, SEO, forms, and more.
        </motion.p>

        {/* CTAs - equal width */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }}
          style={{ display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap', marginBottom:'3.5rem' }}>
          <button className="btn-white" onClick={() => document.getElementById('hosting')?.scrollIntoView({ behavior: 'smooth' })}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Start Learning
          </button>
          <button className="btn-outline" onClick={() => document.getElementById('conclusion')?.scrollIntoView({ behavior: 'smooth' })}>
            View All Slides →
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}
          style={{ display:'flex', gap:'0', justifyContent:'center', borderTop:'1px solid var(--glass-border)', paddingTop:'2rem' }}>
          {[
            { n: '27+', l: 'Modules' },
            { n: '100%', l: 'Practical' },
            { n: 'Free', l: 'Resource Links' },
            { n: '0', l: 'Coding Required' },
          ].map((s, i) => (
            <div key={s.l} style={{ textAlign:'center', flex:1, padding:'0 1rem', borderRight: i < 3 ? '1px solid var(--glass-border)' : 'none' }}>
              <div style={{ fontFamily:'Poppins,sans-serif', fontSize:'clamp(1.4rem,3vw,2rem)', fontWeight:800, color:i===3?'var(--gray-400)':'var(--white)' }}>{s.n}</div>
              <div style={{ fontSize:'0.72rem', color:'var(--gray-500)', textTransform:'uppercase', letterSpacing:'0.1em', fontFamily:'Poppins,sans-serif', marginTop:'0.2rem' }}>{s.l}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
          style={{ marginTop:'2.5rem', display:'flex', justifyContent:'center' }}>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
            style={{ cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center', gap:'0.4rem' }}
            onClick={() => document.getElementById('hosting')?.scrollIntoView({ behavior: 'smooth' })}>
            <span style={{ fontSize:'0.62rem', color:'var(--gray-600)', letterSpacing:'0.15em', textTransform:'uppercase', fontFamily:'Poppins,sans-serif' }}>Scroll</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gray-500)" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
