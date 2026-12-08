import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CAFE_TESU_INFO, CAFE_TESU_PHOTOS } from '../data/cafeTesuData';
import { routeToHash, type PageRoute } from '../utils/cafeLogic';

interface FloatingHeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'menu', label: 'Menu' },
  { route: 'gallery', label: 'Gallery' },
  { route: 'location', label: 'Location' },
  { route: 'about', label: 'About' },
];

export function FloatingHeader({ currentRoute, onNavigate }: FloatingHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (menuOpen && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [menuOpen]);

  const handleSelectRoute = (route: PageRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header
      ref={headerRef}
      aria-label="Main header"
      className="fixed top-[13px] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] max-w-[600px]"
    >
      {/* Floating centered smoked-glass bar (turns solid white when dropdown is open, matching Ballena) */}
      <div
        className={`relative flex items-center justify-between h-[50px] px-[4px] rounded-[4px] transition-colors duration-200 ${
          menuOpen
            ? 'bg-[#FFFDFD] text-[#03090D] shadow-lg border border-[#03090D]/10'
            : 'bg-[#03090D]/42 text-[#FFFDFD] backdrop-blur-md border border-white/15'
        }`}
      >
        {/* Left CTA: Reserve a Table -> District */}
        <a
          href={CAFE_TESU_INFO.links.reserveDistrict}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center h-[42px] px-[14px] rounded-[2.5px] font-display text-[11px] font-medium uppercase tracking-[0.1em] whitespace-nowrap shrink-0 border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
            menuOpen
              ? 'border-[#03090D]/20 text-[#03090D] hover:bg-[#03090D] hover:text-[#FFFDFD] focus-visible:outline-[#03090D]'
              : 'border-white/25 text-[#FFFDFD] hover:bg-white/15 focus-visible:outline-white'
          }`}
        >
          Reserve
        </a>

        {/* Center Condensed Wordmark as Semantic Link */}
        <a
          href={routeToHash('home')}
          onClick={(e) => {
            e.preventDefault();
            handleSelectRoute('home');
          }}
          aria-label="Café Tesu Home"
          className={`font-wordmark text-[26px] leading-none tracking-[0.06em] uppercase whitespace-nowrap shrink-0 px-3 py-1 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 ${
            menuOpen ? 'text-[#03090D] focus-visible:outline-[#03090D]' : 'text-[#F8F2E5] focus-visible:outline-white'
          }`}
        >
          CAFÉ TESU
        </a>

        {/* Right 3-line Menu Toggle */}
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close Menu' : 'Toggle Menu'}
          aria-expanded={menuOpen}
          aria-controls="header-primary-nav"
          className={`inline-flex items-center justify-center w-[44px] h-[42px] rounded-[2.5px] shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
            menuOpen ? 'text-[#03090D] hover:bg-[#03090D]/5 focus-visible:outline-[#03090D]' : 'text-white hover:bg-white/10 focus-visible:outline-white'
          }`}
        >
          <span className="relative w-[22px] h-[12px] flex flex-col justify-between" aria-hidden="true">
            <span
              className={`block h-[1px] w-full transition-transform duration-200 ${
                menuOpen ? 'bg-[#03090D] translate-y-[5.5px] rotate-45' : 'bg-white'
              }`}
            />
            <span
              className={`block h-[1px] w-full transition-opacity duration-200 ${
                menuOpen ? 'opacity-0' : 'bg-white opacity-100'
              }`}
            />
            <span
              className={`block h-[1px] w-full transition-transform duration-200 ${
                menuOpen ? 'bg-[#03090D] -translate-y-[5.5px] -rotate-45' : 'bg-white'
              }`}
            />
          </span>
        </button>
      </div>

      {/* Dropdown Navigation Panel matching Ballena's attached white card */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="header-primary-nav"
            aria-label="Primary navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-1.5 bg-[#FFFDFD] text-[#03090D] rounded-[4px] shadow-2xl border border-[#03090D]/10 overflow-hidden p-5 sm:p-6"
          >
            <ul className="flex flex-col items-center gap-3.5 py-2">
              {NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <li key={item.route}>
                    <a
                      href={routeToHash(item.route)}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectRoute(item.route);
                      }}
                      className={`inline-block font-display text-[13px] tracking-[0.14em] uppercase py-1 px-3 transition-opacity whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03090D] rounded-[2px] ${
                        isActive ? 'font-semibold opacity-100 underline underline-offset-4' : 'font-normal opacity-80 hover:opacity-100'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col items-center gap-2.5 pt-4 pb-5 border-t border-[#03090D]/10 mt-3">
              <a
                href={CAFE_TESU_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-display text-[11px] tracking-[0.14em] uppercase text-[#03090D] hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03090D] rounded-[2px]"
              >
                Instagram <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={CAFE_TESU_INFO.links.directionsMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-display text-[11px] tracking-[0.14em] uppercase text-[#03090D] hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03090D] rounded-[2px]"
              >
                Get Directions <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Bottom inset visual banner matching Ballena's nav overlay */}
            <div className="relative h-[160px] sm:h-[185px] rounded-[4px] overflow-hidden bg-[#03090D]">
              <img
                src={CAFE_TESU_PHOTOS.alcoveMural.src}
                alt={CAFE_TESU_PHOTOS.alcoveMural.alt}
                className="w-full h-full object-cover object-center opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/30" />
              <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-6 text-[#F8F2E5]">
                <span className="font-display text-[10px] tracking-[0.14em] uppercase">
                  Coffee &amp; Eatery
                </span>
                <span className="font-wordmark text-[24px] tracking-[0.08em] uppercase">
                  TESU
                </span>
                <span className="font-display text-[10px] tracking-[0.14em] uppercase text-right">
                  Adchini, Delhi
                </span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
