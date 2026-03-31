import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const securityTips = [
  { name: 'Wordfence Login Security', desc: 'Installs Brute Force protection, preventing hackers from guessing your admin password.' },
  { name: 'Change Login Page', desc: 'Use a plugin like "WPS Hide Login" to change the default /wp-admin address.' },
  { name: 'Enable 2FA', desc: 'Require a code from Google Authenticator to log in. Wordfence includes this for free.' },
  { name: 'Strong Passwords', desc: 'Force all administrator and editor accounts to use complex generated passwords.' },
  { name: 'Limit Login Attempts', desc: 'Automatically block IP addresses that fail to log in more than 3 times.' },
];

export default function SecuritySection() {
  return (
    <SectionContainer id="security">
      <FadeUp>
        <div className="slide-badge">Module 25</div>
        <span className="section-badge">
          Section 25 — Website Security
        </span>
        <h2 className="section-title">Essential WP <span className="white-text">Security</span></h2>
        <p className="section-subtitle">
          WordPress is incredibly popular, which makes it a target for automated hacking "bots". By installing a free security plugin like Wordfence, you can lock down your site instantly.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <ModuleImage 
          src="/images/wp_security.png" 
          alt="Wordfence Dashboard" 
          label="Wordfence > Dashboard & Firewall Status"
        />
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.3rem', marginBottom:'1rem' }}>Top 5 Ways to Secure WordPress</h3>
        <div className="grid-2" style={{ marginBottom: '2.5rem' }}>
          {securityTips.map(p => (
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
