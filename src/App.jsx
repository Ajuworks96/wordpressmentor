import { useState, useEffect, useCallback } from 'react';
import './index.css';

import Sidebar from './components/Sidebar';

// Sections
import HeroSection from './sections/HeroSection';
import HostingSection from './sections/HostingSection';
import SubdomainSection from './sections/SubdomainSection';
import IntroSection from './sections/IntroSection';
import PagesSection from './sections/PagesSection';
import PostsSection from './sections/PostsSection';
import CommentsSection from './sections/CommentsSection';
import MediaSection from './sections/MediaSection';
import UpdatesSection from './sections/UpdatesSection';
import AppearanceSection from './sections/AppearanceSection';
import PluginsSection from './sections/PluginsSection';
import UsersSection from './sections/UsersSection';
import ToolsSection from './sections/ToolsSection';
import SettingsSection from './sections/SettingsSection';
import ThemeSetupSection from './sections/ThemeSetupSection';
import ElementorIntroSection from './sections/ElementorIntroSection';
import GlobalStylesSection from './sections/GlobalStylesSection';
import LayoutSection from './sections/LayoutSection';
import WidgetsSection from './sections/WidgetsSection';
import HeaderFooterSection from './sections/HeaderFooterSection';
import MenuSection from './sections/MenuSection';
import ResponsiveSection from './sections/ResponsiveSection';
import ContactFormSection from './sections/ContactFormSection';
import SeoSection from './sections/SeoSection';
import BackupsSection from './sections/BackupsSection';
import SecuritySection from './sections/SecuritySection';
import CachingSection from './sections/CachingSection';
import TrackingSection from './sections/TrackingSection';
import WooCommerceSection from './sections/WooCommerceSection';
import BestPracticesSection from './sections/BestPracticesSection';
import ResourcesSection from './sections/ResourcesSection';
import ConclusionSection from './sections/ConclusionSection';

const SECTION_IDS = [
  'hero','hosting','subdomain','intro','pages','posts','comments','media','updates',
  'appearance','plugins','users','tools','settings','theme-setup','elementor-intro',
  'global-styles','layout','widgets','header-footer','menu','responsive',
  'contact-form','seo','backups','security','caching','tracking','woocommerce','best-practices','resources','conclusion',
];

export default function App() {
  const [activeId, setActiveId] = useState('hero');
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop || document.body.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActiveId(e.target.id); });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    SECTION_IDS.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const handleNavClick = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  }, []);

  return (
    <div className="app-layout">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      <Sidebar
        activeId={activeId}
        progress={progress}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen(m => !m)}
        onNavClick={handleNavClick}
      />

      <main className="main-content">
        <HeroSection />
        <HostingSection />
        <SubdomainSection />
        <IntroSection />
        <PagesSection />
        <PostsSection />
        <CommentsSection />
        <MediaSection />
        <UpdatesSection />
        <AppearanceSection />
        <PluginsSection />
        <UsersSection />
        <ToolsSection />
        <SettingsSection />
        <ThemeSetupSection />
        <ElementorIntroSection />
        <GlobalStylesSection />
        <LayoutSection />
        <WidgetsSection />
        <HeaderFooterSection />
        <MenuSection />
        <ResponsiveSection />
        <ContactFormSection />
        <SeoSection />
        <BackupsSection />
        <SecuritySection />
        <CachingSection />
        <TrackingSection />
        <WooCommerceSection />
        <BestPracticesSection />
        <ResourcesSection />
        <ConclusionSection />
      </main>
    </div>
  );
}
