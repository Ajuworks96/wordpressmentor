import { SectionContainer, FadeUp } from '../components/SectionContainer';

const roles = [
  {
    title: 'Administrator',
    emoji: '',
    access: 'Full Access',
    color: '#D4AF37',
    perms: ['Manage all settings', 'Install plugins & themes', 'Manage all users', 'Edit all content', 'Access all features'],
  },
  {
    title: 'Editor',
    emoji: '',
    access: 'Content Control',
    color: '#5cd988',
    perms: ['Publish & edit all posts', 'Manage categories & tags', 'Moderate comments', 'Upload files to media', 'Manage other authors'],
  },
  {
    title: 'Author',
    emoji: '',
    access: 'Own Content',
    color: '#6eb6ff',
    perms: ['Write & publish own posts', 'Upload files to media', 'Edit own published posts', 'View all comments', 'Cannot publish pages'],
  },
  {
    title: 'Contributor',
    emoji: '',
    access: 'Submit Only',
    color: '#c9a0ff',
    perms: ['Write & submit posts', 'Cannot publish (needs approval)', 'Cannot upload files', 'Cannot manage categories', 'View own posts only'],
  },
  {
    title: 'Subscriber',
    emoji: '',
    access: 'Read Only',
    color: '#ff8a60',
    perms: ['Read posts & pages', 'Manage own profile', 'Leave comments (if enabled)', 'Cannot write content', 'Most restricted role'],
  },
];

export default function UsersSection() {
  return (
    <SectionContainer id="users">
      <FadeUp>
        <div className="slide-badge"><span>Slide 17</span></div>
        <span className="section-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          Section 10 — Users
        </span>
        <h2 className="section-title">User Roles & <span className="white-text">Permissions</span></h2>
        <p className="section-subtitle">
          WordPress has a built-in Role system that controls what each user can see and do on your site. Assigning the right roles is critical for security and workflow management.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {roles.map((role, i) => (
            <div key={role.title} className="glass-card" style={{
              display: 'grid', gridTemplateColumns: '220px 1fr', gap: '1.5rem',
              alignItems: 'center', padding: '1.4rem 1.75rem',
              borderLeftColor: `${role.color}40`,
              borderLeftWidth: 3,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '2rem' }}>{role.emoji}</span>
                <div>
                  <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1.05rem', color: 'var(--white)' }}>{role.title}</div>
                  <span style={{
                    display: 'inline-block', marginTop: '0.25rem',
                    padding: '0.15rem 0.7rem', borderRadius: 50,
                    fontSize: '0.7rem', fontFamily: 'Poppins, sans-serif', fontWeight: 600,
                    background: `${role.color}18`, border: `1px solid ${role.color}35`, color: role.color,
                  }}>{role.access}</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {role.perms.map(p => (
                  <span key={p} style={{
                    padding: '0.25rem 0.65rem', borderRadius: 4,
                    fontSize: '0.75rem', color: 'var(--gray-400)',
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                    display: 'flex', alignItems: 'center', gap: '0.3rem',
                  }}>
                    <span style={{ color: role.color, fontSize: '0.65rem' }}>●</span> {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
