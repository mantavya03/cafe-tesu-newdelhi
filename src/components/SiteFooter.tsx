import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CAFE_TESU_INFO, CAFE_TESU_PHOTOS } from '../data/cafeTesuData';
import { routeToHash, type PageRoute } from '../utils/cafeLogic';

interface SiteFooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="bg-[#F8F2E5] text-[#03090D] border-t border-[#03090D]/15">
      {/* Upper 2-Column Editorial Split matching Ballena Cabo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-[#03090D]/15">
        {/* Left Half: Portrait Photo + Brand Copy + Reserve CTA */}
        <div className="p-6 sm:p-10 lg:p-12 lg:border-r border-[#03090D]/15 flex flex-col sm:flex-row items-start sm:items-center gap-8">
          <div className="shrink-0 w-[180px] sm:w-[200px]">
            <div className="w-full h-[270px] sm:h-[310px] rounded-[4px] overflow-hidden bg-[#03090D]/10">
              <img
                src={CAFE_TESU_PHOTOS.manualBrewV60.src}
                alt={CAFE_TESU_PHOTOS.manualBrewV60.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2 font-display text-[9px] leading-[1.4] tracking-[0.08em] uppercase text-[#03090D]/60">
              Representative pour-over carafe ·{' '}
              <a
                href={CAFE_TESU_PHOTOS.manualBrewV60.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#03090D]"
              >
                Robijuniarta (CC BY-SA 4.0)
              </a>
            </p>
          </div>
          <div className="max-w-xs flex flex-col justify-between gap-8">
            <p className="font-body text-[14px] leading-[1.6] text-[#03090D]/90">
              Led by Dhruv Goyle at Essex Farms, where family legacy and culinary hospitality meet since 1965. Artisanal coffee, Anandini teas, and all-day comfort plates in South Delhi.
            </p>
            <a
              href={CAFE_TESU_INFO.links.reserveDistrict}
              target="_blank"
              rel="noopener noreferrer"
              className="tesu-cta-link text-[#03090D] hover:opacity-75"
            >
              <span>Reserve on District</span>
              <span className="tesu-cta-circle bg-[#03090D] text-[#F8F2E5]">
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        {/* Right Half: 2 Sub-Columns (Navigation & Visit Details) */}
        <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 sm:grid-cols-2 gap-10">
          {/* Navigation Column */}
          <div className="flex flex-col justify-between gap-8">
            <span className="tesu-kicker text-[#03090D]/55">Navigation</span>
            <nav aria-label="Footer navigation" className="flex flex-col gap-6">
              <ul className="flex flex-col gap-2.5">
                {(['home', 'menu', 'gallery', 'location', 'about'] as PageRoute[]).map((route) => (
                  <li key={route}>
                    <a
                      href={routeToHash(route)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(route);
                      }}
                      className="inline-block font-display text-[12px] tracking-[0.1em] uppercase text-[#03090D] hover:opacity-65 transition-opacity"
                    >
                      {route}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="flex flex-col gap-2.5 pt-2">
                <li>
                  <a
                    href={CAFE_TESU_INFO.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-display text-[12px] tracking-[0.1em] uppercase text-[#03090D] hover:opacity-65 transition-opacity"
                  >
                    Instagram <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={CAFE_TESU_INFO.links.directionsMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-display text-[12px] tracking-[0.1em] uppercase text-[#03090D] hover:opacity-65 transition-opacity"
                  >
                    Google Maps <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Visit & Contact Column (Replaces fake newsletter form with real verified actions) */}
          <div className="flex flex-col justify-between gap-8">
            <span className="tesu-kicker text-[#03090D]/55">Visit &amp; Contact</span>
            <div className="flex flex-col gap-5 font-body text-[13px] leading-[1.6] text-[#03090D]">
              <div className="border-b border-[#03090D]/15 pb-3">
                <div className="tesu-kicker text-[#03090D]/55 mb-1">Hours</div>
                <div>{CAFE_TESU_INFO.hours} · Daily</div>
              </div>
              <div className="border-b border-[#03090D]/15 pb-3">
                <div className="tesu-kicker text-[#03090D]/55 mb-1">Phone</div>
                <a href={CAFE_TESU_INFO.primaryPhoneHref} className="hover:underline tabular-nums">
                  {CAFE_TESU_INFO.phones[0]}
                </a>
                <span className="text-[#03090D]/40 mx-1.5">·</span>
                <a href="tel:+919999456700" className="hover:underline tabular-nums">
                  {CAFE_TESU_INFO.phones[1]}
                </a>
              </div>
              <div className="border-b border-[#03090D]/15 pb-3">
                <div className="tesu-kicker text-[#03090D]/55 mb-1">Address</div>
                <div>{CAFE_TESU_INFO.shortAddress}</div>
              </div>
              <a
                href={CAFE_TESU_INFO.links.directionsMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="tesu-cta-link text-[#03090D] hover:opacity-75 pt-1"
              >
                <span>Get Directions</span>
                <span className="tesu-cta-circle bg-[#03090D] text-[#F8F2E5]">
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Monumental Wordmark matching Ballena Cabo */}
      <div className="px-4 sm:px-8 pt-6 pb-5">
        <div
          className="font-wordmark uppercase text-[#03090D] text-center leading-[0.82] tracking-[0.03em] whitespace-nowrap select-none w-full overflow-hidden"
          style={{ fontSize: 'clamp(3.2rem, 15.6vw, 15.2rem)', fontWeight: 400 }}
        >
          CAFÉ TESU
        </div>
        <div className="mt-5 pt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-display tracking-[0.14em] uppercase text-[#03090D]/75">
          <span>Café Tesu · Essex Farms, Adchini, New Delhi</span>
          <span>{CAFE_TESU_INFO.hours} · {CAFE_TESU_INFO.costForTwo}</span>
        </div>
      </div>
    </footer>
  );
}
