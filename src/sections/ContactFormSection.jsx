import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const cf7Steps = [
  { title: 'Install Contact Form 7', desc: 'Plugins → Add New → Search "Contact Form 7" → Install Now → Activate.' },
  { title: 'Go to Contact → Contact Forms', desc: 'A default "Contact Form 1" is already created. Click Edit to open it.' },
  { title: 'Edit the Form Fields', desc: 'Use the tag toolbar buttons to add text, email, textarea, and submit fields.' },
  { title: 'Configure Mail Settings', desc: 'Click the Mail tab. Set the "To" field to your email. "Subject" can use [your-subject].' },
  { title: 'Save & Copy the Shortcode', desc: 'Click Save. Copy the shortcode shown at the top, e.g., [contact-form-7 id="5"].' },
  { title: 'Add to Your Contact Page', desc: 'Open your Contact page in Elementor → search "CF7" widget → drag it in → paste your shortcode.' },
];

const brevoSteps = [
  { title: 'Create a Free Brevo Account', desc: 'Go to brevo.com → Sign Up for free. Brevo gives 300 emails/day free — perfect for beginners.' },
  { title: 'Go to SMTP & API Settings', desc: 'In Brevo dashboard → click your name → SMTP & API → SMTP tab. Copy your SMTP credentials.' },
  { title: 'Install WP Mail SMTP Plugin', desc: 'In WordPress → Plugins → Add New → Search "WP Mail SMTP" → Install & Activate.' },
  { title: 'Open WP Mail SMTP Settings', desc: 'WP Mail SMTP → Settings. Set "From Email" to your verified Brevo sender email.' },
  { title: 'Choose "Brevo" as Mailer', desc: 'Scroll down to Mailer section → Select "Brevo (Sendinblue)" from the list of providers.' },
  { title: 'Enter Brevo API Key', desc: 'In Brevo → SMTP & API → API Keys → Create a new API key. Paste it in WP Mail SMTP.' },
  { title: 'Test Email', desc: 'WP Mail SMTP → Email Test → Enter your email → Send Test. Check inbox to confirm delivery.' },
];

const brevoSettings = [
  { label: 'SMTP Server', value: 'smtp-relay.brevo.com' },
  { label: 'SMTP Port', value: '587' },
  { label: 'Encryption', value: 'TLS / STARTTLS' },
  { label: 'Login', value: 'Your Brevo account email' },
  { label: 'Password', value: 'Your Brevo SMTP Key (not account password)' },
  { label: 'Free Limit', value: '300 emails/day — sufficient for most sites' },
];

export default function ContactFormSection() {
  return (
    <SectionContainer id="contact-form">
      <FadeUp>
        <div className="slide-badge">Module 22</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          Section 22 — Contact Form 7 + Brevo SMTP
        </span>
        <h2 className="section-title">Contact Form 7 & <span className="white-text">Brevo SMTP Setup</span></h2>
        <p className="section-subtitle">
          Contact Form 7 creates your contact form. Brevo (free, 300 emails/day) handles reliable email delivery via SMTP so your form submissions never land in spam.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <ModuleImage src="/images/contact_form7.png" alt="Contact Form 7 Plugin Editor" label="Contact → Edit Form — Form fields, shortcode, Mail configuration tab" height={400} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Setup Contact Form 7</h3>
        <div className="step-list" style={{ marginBottom:'2rem' }}>
          {cf7Steps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.05}>
        <h4 style={{ fontFamily:'Poppins,sans-serif', fontWeight:600, fontSize:'0.95rem', marginBottom:'0.75rem' }}>Default CF7 Form Code (copy-paste ready)</h4>
        <div className="code-block" style={{ marginBottom:'2rem' }}>
{`<label> Your Name (required)
  [text* your-name] </label>

<label> Your Email (required)
  [email* your-email] </label>

<label> Subject
  [text your-subject] </label>

<label> Your Message
  [textarea your-message] </label>

[submit "Send Message"]`}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'0.5rem' }}>
          🟦 SMTP with Brevo — Step by Step
        </h3>
        <p style={{ fontSize:'0.875rem', color:'var(--gray-400)', lineHeight:1.7, marginBottom:'1.25rem' }}>
          Brevo (formerly Sendinblue) is the best free SMTP provider for WordPress beginners — completely free up to 300 emails/day, no credit card required, easy setup.
        </p>

        <ModuleImage src="/images/smtp_config.png" alt="WP Mail SMTP with Brevo Configuration" label="WP Mail SMTP → Settings → Brevo (Sendinblue) selected as mailer" height={380} />

        <div className="step-list" style={{ marginBottom:'2rem' }}>
          {brevoSteps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>

        <h4 style={{ fontFamily:'Poppins,sans-serif', fontWeight:600, fontSize:'0.95rem', marginBottom:'0.75rem' }}>Brevo SMTP Settings Reference</h4>
        <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem' }}>
          {brevoSettings.map(s => (
            <div key={s.label} style={{ display:'grid', gridTemplateColumns:'200px 1fr', gap:'1rem', padding:'0.6rem 1rem', background:'var(--glass-bg)', border:'1px solid var(--glass-border)', borderRadius:8 }}>
              <span style={{ fontFamily:'Poppins,sans-serif', fontWeight:600, fontSize:'0.82rem', color:'var(--gray-400)' }}>{s.label}</span>
              <span style={{ fontFamily:'JetBrains Mono,monospace', fontSize:'0.82rem', color:'var(--white)' }}>{s.value}</span>
            </div>
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div className="warning-note" style={{ marginTop:'1.5rem' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink:0 }}><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
          <p><strong>Why Brevo over Gmail?</strong> Gmail limits you to 500 emails/day and requires 2FA app passwords. Brevo gives 300/day free with no restrictions, dedicated SMTP server, and officially supported by WP Mail SMTP. Perfect for client sites and student projects.</p>
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
