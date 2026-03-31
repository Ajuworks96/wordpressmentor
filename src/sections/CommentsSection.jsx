import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const actions = [
  { icon: '', action: 'Approve', color: '#4CAF50', desc: 'Makes the comment visible to all visitors on the post.' },
  { icon: '', action: 'Reply', color: 'var(--white)', desc: 'Reply directly to the commenter from the admin panel.' },
  { icon: '', action: 'Quick Edit', color: 'var(--white)', desc: 'Edit comment text inline without leaving the page.' },
  { icon: '', action: 'Spam', color: '#FF5722', desc: 'Marks the comment as spam and hides it automatically.' },
  { icon: '', action: 'Trash', color: '#F44336', desc: 'Moves the comment to trash (recoverable for 30 days).' },
];

const spamTips = [
  'Install Akismet Anti-Spam plugin (free for personal sites) to auto-detect spam.',
  'Enable "Comment must be manually approved" in Settings → Discussion.',
  'Use CAPTCHA on your contact form to prevent bot submissions.',
  'Disable comments on old posts via Settings → Discussion → Close comments after X days.',
];

export default function CommentsSection() {
  return (
    <SectionContainer id="comments">
      <FadeUp>
        <div className="slide-badge">Module 06</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          Section 6 — Comments Management
        </span>
        <h2 className="section-title">Managing <span className="white-text">Comments</span></h2>
        <p className="section-subtitle">
          WordPress has a built-in comment system for reader engagement. As the admin, you decide which comments appear on your site — approving genuine ones and removing spam.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <ModuleImage src="/images/wp_comments.png" alt="WordPress Comments Management Screen" label="Comments → All Comments — Approve, Reply, Spam, Trash actions" height={380} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Comment Moderation Actions</h3>
        <div style={{ display:'flex', flexDirection:'column', gap:'0.6rem', marginBottom:'2rem' }}>
          {actions.map(a => (
            <div key={a.action} style={{ display:'flex', gap:'1rem', alignItems:'center', padding:'0.85rem 1.1rem', background:'var(--glass-bg)', border:'1px solid var(--glass-border)', borderRadius:10 }}>
              <span style={{ fontSize:'1.25rem', flexShrink:0 }}>{a.icon}</span>
              <span style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'0.875rem', color:a.color, minWidth:90, flexShrink:0 }}>{a.action}</span>
              <span style={{ fontSize:'0.82rem', color:'var(--gray-400)', lineHeight:1.55 }}>{a.desc}</span>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'0.85rem' }}>Stop Spam Comments</h3>
        <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem' }}>
          {spamTips.map((tip, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <span style={{ fontSize:'0.875rem', color:'var(--gray-400)', lineHeight:1.6 }}>{tip}</span>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
