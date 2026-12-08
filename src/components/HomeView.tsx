import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CAFE_TESU_INFO, CAFE_TESU_PHOTOS } from '../data/cafeTesuData';
import { clampCarouselIndex, computeCarouselProgress, type PageRoute } from '../utils/cafeLogic';
import { EditorialFade, StaggerHeadline } from './Reveal';

interface HomeViewProps {
  onNavigate: (route: PageRoute, menuCategory?: string) => void;
}

const SLIDER_CARDS = [
  {
    id: 'breakfast',
    title: 'All-Day Breakfast',
    subtitle: 'Seasonal bowls, eggs, pancakes & sourdough tartines',
    photo: CAFE_TESU_PHOTOS.fruitBowl,
    route: 'menu' as PageRoute,
    category: 'breakfast',
  },
  {
    id: 'breads-burgers',
    title: 'Between the Breads',
    subtitle: 'Grilled sourdough paninis, herb wedges & brioche burgers',
    photo: CAFE_TESU_PHOTOS.paniniBranded,
    route: 'menu' as PageRoute,
    category: 'breads-burgers',
  },
  {
    id: 'coffee-tea',
    title: 'Coffee & Tea',
    subtitle: 'Gungegri Estate espresso, Anandini teas & fresh table plates',
    photo: CAFE_TESU_PHOTOS.vietnameseRolls,
    route: 'menu' as PageRoute,
    category: 'coffee',
  },
  {
    id: 'menu',
    title: 'Signature Menu',
    subtitle: 'Hand-rolled sushi, steamed dim sums & comfort plates',
    photo: CAFE_TESU_PHOTOS.sushiPlatter,
    route: 'menu' as PageRoute,
    category: undefined,
  },
];

export function HomeView({ onNavigate }: HomeViewProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateCount = () => {
      const next = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
      setVisibleCount(next);
      setSlideIndex((prev) => clampCarouselIndex(prev, SLIDER_CARDS.length, next));
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxIndex = Math.max(0, SLIDER_CARDS.length - visibleCount);
  const progressPct = computeCarouselProgress(slideIndex, SLIDER_CARDS.length, visibleCount);

  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      {/* SECTION 0: Full-bleed Hero (100vh) */}
      <section className="relative w-full h-screen min-h-[680px] max-h-[1040px] bg-[#03090D] overflow-hidden flex items-center">
        <img
          src={CAFE_TESU_PHOTOS.interiorMain.src}
          alt={CAFE_TESU_PHOTOS.interiorMain.alt}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/60"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:pl-[18%] lg:pr-16 pt-16">
          <div className="max-w-[780px]">
            <StaggerHeadline
              as="h1"
              text="Crafted in coffee. Rooted in Delhi"
              className="text-[#F8F2E5] text-[clamp(2.4rem,5vw,4.25rem)]"
            />
          </div>
        </div>
      </section>

      {/* SECTION 1: Full-Bleed Atmospheric Text-Image Block (100vh) */}
      <section className="relative w-full h-screen min-h-[680px] max-h-[1000px] bg-[#03090D] overflow-hidden flex flex-col justify-between p-6 sm:p-10 lg:p-12">
        <img
          src={CAFE_TESU_PHOTOS.coffeeDripBrewing.src}
          alt={CAFE_TESU_PHOTOS.coffeeDripBrewing.alt}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80"
          aria-hidden="true"
        />

        {/* Top-left Headline */}
        <div className="relative z-10 max-w-4xl pt-6 sm:pt-8">
          <span className="tesu-kicker text-[#F8F2E5]/90 block mb-3">
            Essex Farms · Adchini
          </span>
          <StaggerHeadline
            as="h2"
            text="Café Tesu, where every cup lingers"
            className="text-[#F8F2E5] text-[clamp(2.2rem,4.9vw,4.2rem)]"
          />
        </div>

        {/* Bottom Row: Representative Photo Note + Prose CTA */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
          <p className="font-display text-[10px] tracking-[0.1em] uppercase text-[#F8F2E5]/70">
            Representative pour-over coffee study · {CAFE_TESU_PHOTOS.coffeeDripBrewing.creditLabel}
          </p>
          <EditorialFade className="self-end max-w-md text-[#F8F2E5]">
            <p className="font-body text-[14px] leading-[1.6] text-[#F8F2E5]/95 mb-5">
              Artisanal Gungegri Estate and Kaffa Cerrado coffees, Anandini loose-leaf teas, and comforting European-Asian plates in a sunlit, artsy corner of South Delhi.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="tesu-cta-link text-[#F8F2E5] hover:opacity-80 cursor-pointer"
            >
              <span>Explore More</span>
              <span className="tesu-cta-circle bg-[#FFFDFD] text-[#03090D]">
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </button>
          </EditorialFade>
        </div>
      </section>

      {/* SECTION 2: 50/50 Split Content — Terracotta Menu Highlight (900px desktop) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[760px] lg:h-[900px]">
        {/* Left 50%: Full-bleed Authentic Dish Photography */}
        <div className="relative min-h-[420px] lg:h-full bg-[#03090D] overflow-hidden">
          <img
            src={CAFE_TESU_PHOTOS.dumplingBroth.src}
            alt={CAFE_TESU_PHOTOS.dumplingBroth.alt}
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Right 50%: Terracotta Accent Panel (#C2644F) */}
        <div className="bg-[#C2644F] text-[#F8F2E5] p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
          <div className="pt-2">
            <span className="tesu-kicker text-[#F8F2E5]/90 block mb-3">Menu</span>
            <StaggerHeadline
              as="h2"
              text="Flavors that hold the moment"
              className="text-[#F8F2E5] text-[clamp(2rem,3.6vw,3.1rem)] max-w-md"
            />
          </div>

          <EditorialFade className="max-w-md pt-12 lg:pt-0">
            <p className="font-body text-[14px] leading-[1.6] text-[#F8F2E5]/95 mb-6">
              From all-day eggs, sourdough tartines, and truffle fries to hand-rolled sushi, steamed dim sums, thin-crust pizzas, and house-baked desserts.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="tesu-cta-link text-[#F8F2E5] hover:opacity-80 cursor-pointer"
            >
              <span>View Full Menu</span>
              <span className="tesu-cta-circle bg-[#FFFDFD] text-[#C2644F]">
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </button>
          </EditorialFade>
        </div>
      </section>

      {/* SECTION 3: Full-Bleed Culinary Rest Frame (900px desktop) */}
      <section className="relative w-full h-[65vh] min-h-[520px] lg:h-[900px] bg-[#03090D] overflow-hidden">
        <img
          src={CAFE_TESU_PHOTOS.margheritaPizza.src}
          alt={CAFE_TESU_PHOTOS.margheritaPizza.alt}
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <p className="absolute bottom-5 left-6 sm:left-10 z-10 font-display text-[10px] tracking-[0.1em] uppercase text-[#F8F2E5]/85">
          Representative thin-crust Margherita pizza study · {CAFE_TESU_PHOTOS.margheritaPizza.creditLabel}
        </p>
      </section>

      {/* SECTION 4: Content Intro on Cream Canvas (#F8F2E5) */}
      <section className="bg-[#F8F2E5] text-[#03090D] px-6 sm:px-10 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="tesu-kicker text-[#03090D]/85">An Artsy Retreat</span>
          </div>
          <div className="lg:col-span-8">
            <StaggerHeadline
              as="h2"
              text="Where morning coffee meets unhurried table conversations"
              className="text-[#03090D] text-[clamp(1.9rem,3.4vw,3.05rem)] max-w-3xl"
            />
            <EditorialFade className="mt-10 sm:mt-14 max-w-sm">
              <p className="font-body text-[14px] leading-[1.6] text-[#03090D]/85 mb-6">
                Open daily from 8:00 AM until midnight at Essex Farms. Built for quiet morning breakfasts, work-friendly afternoons, and warm evening gatherings.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="tesu-cta-link text-[#03090D] hover:opacity-75 cursor-pointer"
              >
                <span>Explore Gallery</span>
                <span className="tesu-cta-circle bg-[#03090D] text-[#F8F2E5]">
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </button>
            </EditorialFade>
          </div>
        </div>
      </section>

      {/* SECTION 5: 3-Up Horizontal Card Carousel on Cream Canvas */}
      <section
        aria-label="Featured experiences"
        className="bg-[#F8F2E5] text-[#03090D] pb-20 lg:pb-24 px-4 sm:px-8 lg:px-10 overflow-hidden"
      >
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translateX(-${(slideIndex * 100) / visibleCount}%)`,
            }}
          >
            {SLIDER_CARDS.map((card) => (
              <div
                key={card.id}
                className="shrink-0 px-2"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <article className="group relative h-[480px] sm:h-[540px] lg:h-[567px] rounded-[6px] overflow-hidden bg-[#03090D] flex flex-col justify-between items-center text-center p-7">
                  <img
                    src={card.photo.src}
                    alt={card.photo.alt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/75"
                    aria-hidden="true"
                  />
                  <h3 className="relative z-10 font-display text-[19px] tracking-[0.06em] uppercase text-[#F8F2E5] font-normal">
                    {card.title}
                  </h3>
                  <div className="relative z-10 flex flex-col items-center gap-4 max-w-xs">
                    <p className="font-body text-[13px] leading-[1.45] text-[#F8F2E5]/95">
                      {card.subtitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate(card.route, card.category)}
                      className="tesu-cta-link text-[#F8F2E5] hover:opacity-80 cursor-pointer"
                    >
                      <span>Explore More</span>
                      <span className="tesu-cta-circle bg-[#FFFDFD] text-[#03090D]">
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Centered Pill Carousel Controls matching Ballena */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-4 px-4 py-2 rounded-full border border-[#03090D]/20 bg-[#F8F2E5]">
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => clampCarouselIndex(prev - 1, SLIDER_CARDS.length, visibleCount))}
              disabled={slideIndex === 0}
              aria-label="Previous slide"
              className="p-1 text-[#03090D] disabled:opacity-30 cursor-pointer disabled:cursor-default transition-opacity"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="w-24 h-[1.5px] bg-[#03090D]/20 relative overflow-hidden" aria-hidden="true">
              <div
                className="h-full bg-[#03090D] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => clampCarouselIndex(prev + 1, SLIDER_CARDS.length, visibleCount))}
              disabled={slideIndex >= maxIndex}
              aria-label="Next slide"
              className="p-1 text-[#03090D] disabled:opacity-30 cursor-pointer disabled:cursor-default transition-opacity"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: About Media-Intro Section (#F9FBF3) */}
      <section className="bg-[#F9FBF3] text-[#03090D] px-6 sm:px-10 lg:px-12 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="tesu-kicker text-[#03090D]/85">About</span>
          </div>
          <div className="lg:col-span-8">
            <StaggerHeadline
              as="h2"
              text="Hospitality that feels natural"
              className="text-[#03090D] text-[clamp(1.9rem,3.4vw,3.05rem)] max-w-2xl"
            />
          </div>
        </div>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-start-3 lg:col-span-4">
            <div className="aspect-[4/5] w-full max-w-[400px] overflow-hidden bg-[#03090D]/10">
              <img
                src={CAFE_TESU_PHOTOS.alcoveMural.src}
                alt={CAFE_TESU_PHOTOS.alcoveMural.alt}
                loading="lazy"
                className="w-full h-full object-cover object-center grayscale contrast-[1.06]"
              />
            </div>
            <p className="mt-3 font-display text-[10px] tracking-[0.08em] uppercase text-[#03090D]/55">
              {CAFE_TESU_PHOTOS.alcoveMural.creditLabel}
            </p>
          </div>
          <EditorialFade className="lg:col-span-4 max-w-sm">
            <p className="font-body text-[14px] leading-[1.6] text-[#03090D]/85 mb-6">
              {CAFE_TESU_INFO.leadership} Rated {CAFE_TESU_INFO.rating.overall} across {CAFE_TESU_INFO.rating.totalRatings} guest ratings for its coffee, teas, and welcoming ambience.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="tesu-cta-link text-[#03090D] hover:opacity-75 cursor-pointer"
            >
              <span>About Café Tesu</span>
              <span className="tesu-cta-circle bg-[#03090D] text-[#F8F2E5]">
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </button>
          </EditorialFade>
        </div>
      </section>

      {/* SECTION 7: Contact & Location Floating Sage-Green Card (900px desktop) */}
      <section className="relative w-full min-h-[680px] lg:h-[900px] bg-[#03090D] flex items-center justify-center p-6 sm:p-10 overflow-hidden">
        <img
          src={CAFE_TESU_PHOTOS.coffeeLatteArt.src}
          alt={CAFE_TESU_PHOTOS.coffeeLatteArt.alt}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden="true" />

        <EditorialFade className="relative z-10 w-full max-w-[600px] bg-[#779580] text-[#F8F2E5] rounded-[4px] p-7 sm:p-10 min-h-[360px] flex flex-col justify-between gap-10 shadow-2xl">
          <div>
            <span className="tesu-kicker text-[#F8F2E5]/95">Contact and Location</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-end">
            <div>
              <h2 className="tesu-display-heading text-[#F8F2E5] text-[26px] leading-[0.98] mb-5">
                A meeting point, naturally
              </h2>
              <div className="flex flex-wrap gap-4">
                <a
                  href={CAFE_TESU_INFO.links.directionsMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-display text-[11px] tracking-[0.12em] uppercase text-[#F8F2E5] underline underline-offset-4 hover:opacity-80"
                >
                  Get Directions <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={CAFE_TESU_INFO.links.reserveDistrict}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-display text-[11px] tracking-[0.12em] uppercase text-[#F8F2E5] underline underline-offset-4 hover:opacity-80"
                >
                  Reserve <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="font-display text-[11px] leading-[1.65] tracking-[0.09em] uppercase text-[#F8F2E5] flex flex-col gap-3">
              <div>
                <div>Hours {CAFE_TESU_INFO.hours}</div>
                <div>Open All Days</div>
              </div>
              <div>
                Phone{' '}
                <a href={CAFE_TESU_INFO.primaryPhoneHref} className="underline underline-offset-2 tabular-nums">
                  {CAFE_TESU_INFO.phones[0]}
                </a>
              </div>
              <div>{CAFE_TESU_INFO.address}</div>
            </div>
          </div>
        </EditorialFade>

        <p className="absolute bottom-4 left-6 sm:left-10 z-10 font-display text-[10px] tracking-[0.1em] uppercase text-[#F8F2E5]/80">
          Representative cappuccino rosetta pour · {CAFE_TESU_PHOTOS.coffeeLatteArt.creditLabel}
        </p>
      </section>
    </main>
  );
}
