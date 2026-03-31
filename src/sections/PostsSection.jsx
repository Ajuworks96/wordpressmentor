import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

const postVsPage = [
  { label: 'Posts', points: ['Have publish date & author', 'Appear in blog feed and RSS', 'Use categories and tags', 'Great for news, tutorials, articles', 'Sorted by newest first'] },
  { label: 'Pages', points: ['No date or category', 'NOT in blog feed', 'Static, permanent content', 'Great for Home, About, Contact', 'Custom order via menu'] },
];

const addPostSteps = [
  { title: 'Go to Posts → Add New', desc: 'Click Posts in the sidebar, then "Add New" button at the top.' },
  { title: 'Write a Title', desc: 'Click "Add title" and type your blog post headline. Make it descriptive and keyword-rich.' },
  { title: 'Add Content Blocks', desc: 'Click the + button to add Paragraph, Image, Heading, or List blocks.' },
  { title: 'Set a Category', desc: 'In the right sidebar, find Categories → Check an existing one or click Add New Category.' },
  { title: 'Add Tags', desc: 'Type relevant keywords in the Tags field. Press Enter after each tag.' },
  { title: 'Set Featured Image', desc: 'Scroll right sidebar to Featured image → Set featured image → Upload a photo.' },
  { title: 'Publish the Post', desc: 'Click Publish, confirm the date/visibility, click Publish again to go live.' },
];

export default function PostsSection() {
  return (
    <SectionContainer id="posts">
      <FadeUp>
        <div className="slide-badge">Module 05</div>
        <span className="section-badge">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          Section 5 — Posts & Blog
        </span>
        <h2 className="section-title">Posts & <span className="white-text">Blog Creation</span></h2>
        <p className="section-subtitle">
          Posts are the heart of your blog. They are time-stamped articles that appear in your blog feed and are organized using categories and tags for easy discovery.
        </p>
      </FadeUp>

      <FadeUp delay={0.08}>
        <ModuleImage src="/images/wp_add_post.png" alt="WordPress Add New Post Editor" label="Posts → Add New — Gutenberg Editor with Categories & Featured Image" height={400} />
      </FadeUp>

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>Posts vs Pages — Key Differences</h3>
        <div className="grid-2" style={{ marginBottom:'2rem' }}>
          {postVsPage.map(item => (
            <div key={item.label} className="glass-card">
              <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.05rem', marginBottom:'0.85rem' }}>{item.label}</h3>
              <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem' }}>
                {item.points.map(p => (
                  <div key={p} style={{ display:'flex', gap:'0.6rem', alignItems:'center' }}>
                    <span style={{ fontSize:'0.75rem', color:'var(--gray-400)', flexShrink:0 }}>▸</span>
                    <span style={{ fontSize:'0.82rem', color:'var(--gray-300)', lineHeight:1.5 }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.2rem', marginBottom:'1rem' }}>How to Write and Publish a Blog Post</h3>
        <div className="step-list">
          {addPostSteps.map((s, i) => (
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
