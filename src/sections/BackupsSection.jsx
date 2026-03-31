import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const steps = [
  { title: 'Install UpdraftPlus', desc: 'Go to Plugins → Add New, search for "UpdraftPlus WordPress Backup Plugin". Install and Activate.' },
  { title: 'Access Settings', desc: 'Navigate to Settings → UpdraftPlus Backups from your WordPress dashboard.' },
  { title: 'Take Manual Backup', desc: 'Click the big blue "Backup Now" button to instantly save your database and files.' },
  { title: 'Connect Cloud Storage', desc: 'Go to the "Settings" tab and select Google Drive or Dropbox to save backups off-site safely.' },
  { title: 'Set Automatic Schedule', desc: 'Set file and database backup schedules to Daily or Weekly, and retain 2-4 backups.' },
];

export default function BackupsSection() {
  return (
    <SectionContainer id="backups">
      <FadeUp>
        <div className="slide-badge">Module 24</div>
        <span className="section-badge">
          Section 24 — Backups & Restore
        </span>
        <h2 className="section-title">Safeguarding Your Site with <span className="white-text">UpdraftPlus</span></h2>
        <p className="section-subtitle">
          Never build a website without a backup system. If an update breaks your site or you accidentally delete something, a backup lets you restore everything in 1 click.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <ModuleImage 
          src="/images/wp_updraft.png" 
          alt="UpdraftPlus Backup Settings" 
          label="Settings > UpdraftPlus Backups > Backup/Restore"
        />
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.3rem', marginBottom:'1rem' }}>How to Setup Automated Cloud Backups</h3>
        <div className="step-list">
          {steps.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-number">{i + 1}</div>
              <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
            </div>
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div className="warning-note" style={{ marginTop: '1.5rem' }}>
          <p><strong>Crucial Rule:</strong> Never store backups only on your local server. Always authenticate Cloud Storage (like a free Google Drive account) so you can recover your site even if the whole hosting server goes down.</p>
        </div>
      </FadeUp>
    </SectionContainer>
  );
}
