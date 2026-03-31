import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const metrics = [
  { name: 'Total Visitors', desc: 'How many unique people opened your website today, this week, or all time.' },
  { name: 'Search Impressions', desc: 'How many times your website appeared in Google Search Results when users typed a keyword.' },
  { name: 'Top Queries', desc: 'The exact words people searched on Google that led them to click your URL.' },
  { name: 'Page Speed Insights', desc: 'Google categorizing your website load time into Good, Needs Improvement, or Poor.' },
];

export default function TrackingSection() {
  return (
    <SectionContainer id="tracking">
      <FadeUp>
        <div className="slide-badge">Module 27</div>
        <span className="section-badge">
          Section 27 — Tracking & Web Analytics
        </span>
        <h2 className="section-title">Google <span className="white-text">Site Kit</span> Insights</h2>
        <p className="section-subtitle">
          If you don't track your visitors, you don't understand your business. Google's official "Site Kit" plugin allows you to connect Search Console and Analytics to your WordPress dashboard in 3 clicks.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <ModuleImage 
          src="/images/wp_sitekit.png" 
          alt="Site Kit Google Dashboard" 
          label="Site Kit > Dashboard View with Real-time Analytics"
        />
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.3rem', marginBottom:'1rem' }}>Metrics You Need to Monitor</h3>
        <div className="grid-2" style={{ marginBottom: '2.5rem' }}>
          {metrics.map(p => (
            <div key={p.name} className="glass-card">
              <div style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.05rem', marginBottom:'0.4rem', color:'var(--white)' }}>{p.name}</div>
              <div style={{ fontSize:'0.82rem', color:'var(--gray-300)', lineHeight: '1.5' }}>{p.desc}</div>
            </div>
          ))}
        </div>
      </FadeUp>

    </SectionContainer>
  );
}
