import { SectionContainer, FadeUp } from '../components/SectionContainer';

const purchaseSteps = [
  { title: 'Go to hostinger.com', desc: 'Open your browser and visit www.hostinger.com or hostinger.in for Indian pricing.' },
  { title: 'Choose a Hosting Plan', desc: 'Select "Web Hosting" → Pick Premium or Business plan (includes free domain + SSL).' },
  { title: 'Search for a Domain', desc: 'Enter your desired domain name (e.g., arjundev.in) and check availability.' },
  { title: 'Add to Cart & Checkout', desc: 'Select your billing period (12–24 months for best discount), apply coupon code.' },
  { title: 'Complete Payment', desc: 'Pay via UPI, Credit/Debit Card, or PayPal. You will get an email confirmation.' },
  { title: 'Access hPanel', desc: 'Login at hpanel.hostinger.com to access your dashboard and manage everything.' },
];

const domainVsHosting = [
  {
    icon: '',
    title: 'Domain Name',
    color: 'rgba(255,255,255,0.06)',
    border: 'rgba(255,255,255,0.15)',
    desc: 'Your website address — the URL visitors type in the browser. Example: arjundev.in',
    analogy: 'Like your street ADDRESS — it tells people where to find you.',
    examples: ['.com', '.in', '.net', '.org', '.io'],
  },
  {
    icon: '',
    title: 'Web Server (Hosting)',
    color: 'rgba(255,255,255,0.03)',
    border: 'rgba(255,255,255,0.08)',
    desc: 'The actual computer (server) where all your website files, images, and database are stored 24/7.',
    analogy: 'Like your actual HOUSE — it stores everything inside it.',
    examples: ['Shared', 'VPS', 'Cloud', 'Dedicated'],
  },
];

const plans = [
  { name: 'Single', price: '₹69/mo', sites: '1 Website', storage: '50 GB SSD', recommended: false },
  { name: 'Premium', price: '₹179/mo', sites: '100 Websites', storage: '100 GB SSD', recommended: true },
  { name: 'Business', price: '₹299/mo', sites: '100 Websites', storage: '200 GB SSD', recommended: false },
];

export default function HostingSection() {
  return (
    <SectionContainer id="hosting">
      <FadeUp>
        <div className="slide-badge">Module 01</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          Section 1 — Hostinger & Domain
        </span>
        <h2 className="section-title">What is <span className="white-text">Hostinger?</span></h2>
        <p className="section-subtitle">
          Hostinger is one of the most affordable and beginner-friendly web hosting providers in the world. It gives you everything you need to get your WordPress website live — hosting plan, domain, SSL, and a simple control panel (hPanel).
        </p>
      </FadeUp>

      {/* Hostinger image */}
      <FadeUp delay={0.1}>
        <img src="/images/hostinger.png" alt="Hostinger Web Hosting Plans" className="module-image" style={{ marginBottom: '2rem', maxHeight: 420, objectFit: 'cover' }} />
      </FadeUp>

      {/* Plans */}
      <FadeUp delay={0.1}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.3rem', marginBottom:'1rem' }}>Hosting Plans Comparison</h3>
        <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
          {plans.map(p => (
            <div key={p.name} className="glass-card" style={{
              borderColor: p.recommended ? 'rgba(255,255,255,0.3)' : undefined,
              background: p.recommended ? 'rgba(255,255,255,0.07)' : undefined,
              textAlign: 'center',
            }}>
              {p.recommended && <div style={{ fontSize:'0.65rem', fontFamily:'Poppins,sans-serif', fontWeight:700, color:'var(--white)', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:'0.75rem', padding:'0.2rem 0.5rem', background:'var(--white)', display:'inline-block', borderRadius:50, color:'var(--bg)' }}>Most Popular</div>}
              <div style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.1rem', marginBottom:'0.4rem' }}>{p.name}</div>
              <div style={{ fontFamily:'Poppins,sans-serif', fontWeight:800, fontSize:'1.75rem', marginBottom:'0.5rem' }}>{p.price}</div>
              <div style={{ fontSize:'0.82rem', color:'var(--gray-400)' }}> {p.sites}</div>
              <div style={{ fontSize:'0.82rem', color:'var(--gray-400)' }}> {p.storage}</div>
              <div style={{ fontSize:'0.82rem', color:'var(--gray-400)' }}> Free Domain</div>
              <div style={{ fontSize:'0.82rem', color:'var(--gray-400)' }}> Free SSL</div>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      {/* Domain vs Server */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.3rem', marginBottom:'1rem' }}>Domain vs Server — What's the Difference?</h3>
        <div className="grid-2" style={{ marginBottom: '2rem' }}>
          {domainVsHosting.map(d => (
            <div key={d.title} className="glass-card" style={{ background: d.color, borderColor: d.border }}>
              <div style={{ fontSize:'2rem', marginBottom:'0.75rem' }}>{d.icon}</div>
              <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.1rem', marginBottom:'0.5rem' }}>{d.title}</h3>
              <p style={{ fontSize:'0.875rem', color:'var(--gray-300)', lineHeight:1.65, marginBottom:'0.75rem' }}>{d.desc}</p>
              <div style={{ fontSize:'0.82rem', color:'var(--gray-500)', fontStyle:'italic', marginBottom:'0.75rem' }}>{d.analogy}</div>
              <div style={{ display:'flex', flexWrap:'wrap', gap:'0.4rem' }}>
                {d.examples.map(e => <span key={e} className="tag-chip white">{e}</span>)}
              </div>
            </div>
          ))}
        </div>
        <img src="/images/domain_server.png" alt="How Domain and Server Work Together" className="module-image" style={{ maxHeight: 400, objectFit: 'cover' }} />
      </FadeUp>

      <div className="divider" />

      {/* Purchase Steps */}
      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.3rem', marginBottom:'1rem' }}>How to Purchase on Hostinger — Step by Step</h3>
        <div className="step-list">
          {purchaseSteps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </FadeUp>

    </SectionContainer>
  );
}
