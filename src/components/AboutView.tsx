import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CAFE_TESU_INFO, CAFE_TESU_PHOTOS } from '../data/cafeTesuData';
import type { PageRoute } from '../utils/cafeLogic';
import { EditorialFade, StaggerHeadline } from './Reveal';

interface AboutViewProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <main id="main-content" tabIndex={-1} className="bg-[#F9FBF3] text-[#03090D] outline-none">
      <section className="relative w-full h-[440px] sm:h-[520px] lg:h-[600px] bg-[#03090D] overflow-hidden flex items-center justify-center text-center px-6">
        <img
          src={CAFE_TESU_PHOTOS.eggsBenedict.src}
          alt={CAFE_TESU_PHOTOS.eggsBenedict.alt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl pt-12">
          <span className="tesu-kicker text-[#F8F2E5]/90 block mb-3">About Café Tesu</span>
          <StaggerHeadline
            as="h1"
            text="Hospitality at Essex Farms since 1965"
            className="text-[#F8F2E5] text-[clamp(2rem,4.4vw,3.5rem)]"
          />
        </div>
        <p className="absolute bottom-4 inset-x-6 sm:inset-x-auto sm:right-6 z-10 text-center sm:text-right font-display text-[10px] tracking-[0.1em] uppercase text-[#F8F2E5]/80">
          Representative breakfast photography · {CAFE_TESU_PHOTOS.eggsBenedict.creditLabel}
        </p>
      </section>

      <section className="max-w-[1160px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <EditorialFade className="lg:col-span-5">
            <div className="aspect-[4/5] w-full rounded-[4px] overflow-hidden bg-[#03090D]/10">
              <img
                src={CAFE_TESU_PHOTOS.alcoveMural.src}
                alt={CAFE_TESU_PHOTOS.alcoveMural.alt}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <p className="mt-3 font-display text-[10px] tracking-[0.08em] uppercase text-[#03090D]/60">
              {CAFE_TESU_PHOTOS.alcoveMural.creditLabel}
            </p>
          </EditorialFade>

          <EditorialFade className="lg:col-span-7 flex flex-col gap-8">
            <div>
              <span className="tesu-kicker text-[#03090D]/60 block mb-3">The Story</span>
              <h2 className="tesu-display-heading text-[#03090D] text-[28px] sm:text-[38px] mb-5">
                Artisanal coffee, loose-leaf teas &amp; global comfort
              </h2>
              <p className="font-body text-[15px] leading-[1.7] text-[#03090D]/85 mb-4">
                Set inside the Essex Farms complex on Sri Aurobindo Marg in Adchini, Café Tesu is led by Dhruv Goyle—bringing together decades of family hospitality heritage since 1965 with a contemporary South Delhi café culture.
              </p>
              <p className="font-body text-[15px] leading-[1.7] text-[#03090D]/85">
                {CAFE_TESU_INFO.partnerships} Alongside the coffee bar and tea wall, the kitchen serves all-day breakfasts, freshly baked pastries, dim sums, hand-rolled sushi, and wood-baked thin-crust pizzas.
              </p>
            </div>

            {/* Verified Guest Ratings Strip from District */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-[#03090D]/15">
              <div>
                <div className="font-display text-[28px] tabular-nums text-[#03090D]">
                  {CAFE_TESU_INFO.rating.overall}
                </div>
                <div className="tesu-kicker text-[#03090D]/60 mt-1">
                  {CAFE_TESU_INFO.rating.totalRatings} Ratings
                </div>
              </div>
              <div>
                <div className="font-display text-[28px] tabular-nums text-[#03090D]">
                  {CAFE_TESU_INFO.rating.ambience}
                </div>
                <div className="tesu-kicker text-[#03090D]/60 mt-1">Ambience</div>
              </div>
              <div>
                <div className="font-display text-[28px] tabular-nums text-[#03090D]">
                  {CAFE_TESU_INFO.rating.food}
                </div>
                <div className="tesu-kicker text-[#03090D]/60 mt-1">Food</div>
              </div>
              <div>
                <div className="font-display text-[28px] tabular-nums text-[#03090D]">
                  {CAFE_TESU_INFO.rating.service}
                </div>
                <div className="tesu-kicker text-[#03090D]/60 mt-1">Service</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="tesu-cta-link text-[#03090D] hover:opacity-75 cursor-pointer"
              >
                <span>Explore Full Menu</span>
                <span className="tesu-cta-circle bg-[#03090D] text-[#F8F2E5]">
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </button>

              <a
                href={CAFE_TESU_INFO.links.reserveDistrict}
                target="_blank"
                rel="noopener noreferrer"
                className="tesu-cta-link text-[#03090D] hover:opacity-75"
              >
                <span>Reserve on District</span>
                <span className="tesu-cta-circle bg-[#C2644F] text-[#F8F2E5]">
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="tesu-cta-link text-[#03090D] hover:opacity-75 cursor-pointer"
              >
                <span>Photography &amp; Credits</span>
                <span className="tesu-cta-circle bg-[#03090D]/10 text-[#03090D]">
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </button>
            </div>
          </EditorialFade>
        </div>
      </section>
    </main>
  );
}
