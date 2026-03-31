import { SectionContainer, FadeUp } from '../components/SectionContainer';
import ModuleImage from '../components/ModuleImage';

export default function CachingSection() {
  return (
    <SectionContainer id="caching">
      <FadeUp>
        <div className="slide-badge">Module 26</div>
        <span className="section-badge">
          Section 26 — Speed Optimization
        </span>
        <h2 className="section-title">Making Your Site <span className="white-text">Blazing Fast</span></h2>
        <p className="section-subtitle">
          A slow website destroys your SEO ranking. When visitors load your site, WordPress has to process PHP and Database queries. A Caching Plugin captures the result as pure HTML, so it loads instantly for the next visitor.
        </p>
      </FadeUp>

      <FadeUp delay={0.1}>
        <ModuleImage 
          src="/images/wp_litespeed.png" 
          alt="LiteSpeed Cache Configuration" 
          label="LiteSpeed Cache > Presets > Apply Advanced SEO Speed Setup"
        />
      </FadeUp>

      <div className="divider" />

      <FadeUp delay={0.05}>
        <h3 style={{ fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.3rem', marginBottom:'1rem' }}>How to Configure Basic Speed Optimization</h3>
        <div className="step-list">
          <div className="step-item">
            <div className="step-number">1</div>
            <div className="step-content"><h4>Install Cache Plugin</h4><p>Use LiteSpeed Cache, WP-Optimize, or WP Rocket depending on your server environment.</p></div>
          </div>
          <div className="step-item">
            <div className="step-number">2</div>
            <div className="step-content"><h4>Enable Page Caching</h4><p>Ensure standard page and browser caching is active to deliver content instantly to returning visitors.</p></div>
          </div>
          <div className="step-item">
            <div className="step-number">3</div>
            <div className="step-content"><h4>Minify Files</h4><p>Enable CSS and JavaScript minification to shrink their file sizes and reduce browser render blocking.</p></div>
          </div>
          <div className="step-item">
            <div className="step-number">4</div>
            <div className="step-content"><h4>Lazy Load Images</h4><p>Ensure images only load when the user actually scrolls down to them. This dramatically saves initial bandwidth.</p></div>
          </div>
        </div>

        <div className="warning-note" style={{ marginTop: '1.5rem' }}>
          <p><strong>Common Mistake:</strong> If you are testing design changes in Elementor and they aren't showing up on your live site, click "Purge All Cache" in the top admin bar.</p>
        </div>
      </FadeUp>

    </SectionContainer>
  );
}
