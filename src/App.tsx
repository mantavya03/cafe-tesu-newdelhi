import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { FloatingHeader } from './components/FloatingHeader';
import { GalleryView } from './components/GalleryView';
import { HomeView } from './components/HomeView';
import { LocationView } from './components/LocationView';
import { MenuView } from './components/MenuView';
import { SiteFooter } from './components/SiteFooter';
import {
  getRouteMetadata,
  parseHashRoute,
  routeToHash,
  type PageRoute,
} from './utils/cafeLogic';

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : 'home'
  );
  const [menuCategory, setMenuCategory] = useState<string>('all');

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = getRouteMetadata(route);
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [route]);

  const handleNavigate = (nextRoute: PageRoute, category?: string) => {
    setMenuCategory(category ?? 'all');
    setRoute(nextRoute);
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F2E5] text-[#03090D]">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const mainEl = document.getElementById('main-content');
          if (mainEl) {
            mainEl.focus({ preventScroll: false });
            mainEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-[#03090D] focus:text-[#F8F2E5] focus:rounded-[3px] focus:font-display focus:text-[11px] focus:uppercase focus:tracking-[0.12em] focus:shadow-xl focus:outline-2 focus:outline-[#C2644F]"
      >
        Skip to main content
      </a>

      <FloatingHeader currentRoute={route} onNavigate={(r) => handleNavigate(r)} />

      <div className="flex-1">
        {route === 'home' && <HomeView onNavigate={handleNavigate} />}
        {route === 'menu' && <MenuView key={menuCategory} initialCategory={menuCategory} />}
        {route === 'gallery' && <GalleryView />}
        {route === 'location' && <LocationView />}
        {route === 'about' && <AboutView onNavigate={(r) => handleNavigate(r)} />}
      </div>

      <SiteFooter onNavigate={(r) => handleNavigate(r)} />
    </div>
  );
}
