import { useEffect, useMemo, useState } from 'react';
import { ArrowUp, ArrowUpRight, Search, X } from 'lucide-react';
import { CAFE_TESU_INFO, CAFE_TESU_PHOTOS, MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeTesuData';
import { filterMenuItems } from '../utils/cafeLogic';
import { EditorialFade, StaggerHeadline } from './Reveal';

interface MenuViewProps {
  initialCategory?: string;
}

export function MenuView({ initialCategory = 'all' }: MenuViewProps) {
  const [groupFilter, setGroupFilter] = useState<'all' | 'food' | 'beverages' | 'bar'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>(initialCategory);
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'recommended'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  };

  const visibleCategories = useMemo(() => {
    if (groupFilter === 'all') return MENU_CATEGORIES;
    return MENU_CATEGORIES.filter((c) => c.group === groupFilter);
  }, [groupFilter]);

  const groupItemsCount = useMemo(() => {
    if (groupFilter === 'all') return MENU_ITEMS.length;
    const allowedIds = new Set(visibleCategories.map((c) => c.id));
    return MENU_ITEMS.filter((item) => allowedIds.has(item.categoryId)).length;
  }, [groupFilter, visibleCategories]);

  const filteredItems = useMemo(
    () =>
      filterMenuItems(
        MENU_ITEMS,
        {
          group: groupFilter,
          categoryId: categoryFilter,
          dietary: dietaryFilter,
          query: searchQuery,
        },
        MENU_CATEGORIES
      ),
    [groupFilter, categoryFilter, dietaryFilter, searchQuery]
  );

  const groupedSections = useMemo(() => {
    return visibleCategories
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.categoryId === category.id),
      }))
      .filter((section) => section.items.length > 0);
  }, [visibleCategories, filteredItems]);

  const handleGroupChange = (nextGroup: 'all' | 'food' | 'beverages' | 'bar') => {
    setGroupFilter(nextGroup);
    setCategoryFilter('all');
  };

  return (
    <main id="main-content" tabIndex={-1} className="bg-[#F8F2E5] text-[#03090D] outline-none">
      {/* Top Hero Banner matching ballenacabo.com/menu/ */}
      <section className="relative w-full h-[440px] sm:h-[520px] lg:h-[600px] bg-[#03090D] overflow-hidden flex items-center justify-center text-center px-6">
        <img
          src={CAFE_TESU_PHOTOS.pizzaArtisanal.src}
          alt={CAFE_TESU_PHOTOS.pizzaArtisanal.alt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl pt-12">
          <span className="tesu-kicker text-[#F8F2E5]/90 block mb-3">Menu</span>
          <StaggerHeadline
            as="h1"
            text="A table that moves with the day"
            className="text-[#F8F2E5] text-[clamp(2rem,4.4vw,3.6rem)]"
          />
        </div>
        <p className="absolute bottom-4 inset-x-6 sm:inset-x-auto sm:right-6 z-10 text-center sm:text-right font-display text-[10px] tracking-[0.1em] uppercase text-[#F8F2E5]/75">
          Representative culinary photography · {CAFE_TESU_PHOTOS.pizzaArtisanal.creditLabel}
        </p>
      </section>

      {/* Editorial Intro + Controls */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 pt-14 sm:pt-20 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#03090D]/15">
          <div className="lg:col-span-8">
            <p className="font-display text-[19px] sm:text-[23px] leading-[1.25] tracking-[0.03em] uppercase text-[#03090D] max-w-2xl">
              From all-day breakfasts, sourdough tartines, and dim sums to Gungegri Estate coffees, Anandini teas, and house cocktails — freshly prepared at Essex Farms.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href={CAFE_TESU_INFO.links.reserveDistrict}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#03090D] text-[#F8F2E5] rounded-[2.5px] font-display text-[11px] tracking-[0.12em] uppercase hover:bg-[#C2644F] transition-colors whitespace-nowrap"
            >
              Reserve a Table <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="pt-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Primary Menu Group Tabs */}
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Menu sections">
              {(
                [
                  { id: 'all', label: 'All Menu' },
                  { id: 'food', label: 'Food' },
                  { id: 'beverages', label: 'Coffee & Tea' },
                  { id: 'bar', label: 'Bar' },
                ] as const
              ).map((tab) => {
                const active = groupFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleGroupChange(tab.id)}
                    className={`px-4 py-2 rounded-[2.5px] font-display text-[11px] tracking-[0.12em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#03090D] text-[#F8F2E5]'
                        : 'border border-[#03090D]/20 text-[#03090D] hover:bg-[#03090D]/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Dietary & Search Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'veg', label: 'Vegetarian' },
                    { id: 'recommended', label: 'Recommended' },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDietaryFilter(d.id)}
                    className={`px-3 py-1.5 rounded-[2.5px] font-display text-[10px] tracking-[0.1em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                      dietaryFilter === d.id
                        ? 'bg-[#C2644F] text-[#F8F2E5]'
                        : 'border border-[#03090D]/20 text-[#03090D]/80 hover:text-[#03090D]'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-auto">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#03090D]/50" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes or brews"
                  aria-label="Search menu items"
                  className="pl-8 pr-8 py-1.5 w-full sm:w-[250px] bg-transparent border border-[#03090D]/20 rounded-[2.5px] font-body text-[13px] text-[#03090D] placeholder:text-[#03090D]/45 focus:outline-none focus:border-[#03090D]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#03090D]/50 hover:text-[#03090D] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Sub-Category Jump / Filter Strip */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-2.5 py-1 font-display text-[10px] tracking-[0.1em] uppercase cursor-pointer transition-opacity whitespace-nowrap ${
                categoryFilter === 'all'
                  ? 'underline underline-offset-4 font-semibold opacity-100'
                  : 'opacity-65 hover:opacity-100'
              }`}
            >
              All Categories ({groupItemsCount})
            </button>
            {visibleCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-2.5 py-1 font-display text-[10px] tracking-[0.1em] uppercase cursor-pointer transition-opacity whitespace-nowrap ${
                  categoryFilter === cat.id
                    ? 'underline underline-offset-4 font-semibold opacity-100 text-[#C2644F]'
                    : 'opacity-65 hover:opacity-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <p
            role="status"
            aria-live="polite"
            className="font-display text-[10px] tracking-[0.12em] uppercase text-[#03090D]/60"
          >
            Showing {filteredItems.length} of {groupItemsCount} items
          </p>
        </div>
      </section>

      {/* Menu Sections List matching ballenacabo.com/menu/ 2-column layout */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 pb-24">
        {groupedSections.length === 0 ? (
          <div className="py-16 text-center border-t border-[#03090D]/15">
            <p className="font-display text-[14px] uppercase tracking-[0.1em] text-[#03090D]/70 mb-4">
              No dishes match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setGroupFilter('all');
                setCategoryFilter('all');
                setDietaryFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 border border-[#03090D] font-display text-[11px] uppercase tracking-[0.12em] cursor-pointer hover:bg-[#03090D] hover:text-[#F8F2E5] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-16 pt-4">
            {groupedSections.map(({ category, items }) => (
              <EditorialFade key={category.id}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#03090D]/20">
                  <h2 className="font-display text-[26px] sm:text-[32px] font-normal uppercase tracking-[0.04em] text-[#03090D]">
                    {category.label}
                  </h2>
                  {category.subtitle && (
                    <span className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-[#03090D]/65">
                      {category.subtitle}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 pt-6">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="pb-5 border-b border-[#03090D]/10 flex flex-col gap-1.5"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-[13px] font-medium uppercase tracking-[0.06em] text-[#03090D]">
                          {item.name}
                          {item.recommended && (
                            <span className="ml-2 text-[10px] tracking-[0.1em] text-[#C2644F]">
                              · Recommended
                            </span>
                          )}
                        </h3>
                        <span className="font-display text-[13px] font-medium tabular-nums text-[#03090D] shrink-0">
                          ₹{item.price}
                        </span>
                      </div>
                      {item.description && (
                        <p className="font-body text-[13px] leading-[1.5] text-[#03090D]/70">
                          {item.description}
                        </p>
                      )}
                      {(item.dietary || item.containsPork || item.containsAlcohol || item.optionalAddOn) && (
                        <div className="font-display text-[10px] tracking-[0.1em] uppercase text-[#03090D]/55 pt-0.5 flex flex-wrap gap-x-2 gap-y-0.5">
                          {[
                            item.dietary === 'veg'
                              ? 'Vegetarian'
                              : item.dietary === 'veg-or-non-veg'
                              ? 'Veg & Non-Veg Options'
                              : item.dietary === 'egg'
                              ? 'Contains Egg'
                              : item.dietary === 'non-veg'
                              ? 'Non-Vegetarian'
                              : null,
                            item.containsPork ? 'Contains Pork' : null,
                            item.containsAlcohol ? 'Contains Alcohol' : null,
                            item.optionalAddOn ? item.optionalAddOn : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </EditorialFade>
            ))}
          </div>
        )}

        <div className="mt-14 pt-6 border-t border-[#03090D]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] font-body text-[#03090D]/70">
          <span>
            Govt. taxes applicable. All prices in INR. Kindly inform your server of any allergies.
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-display text-[11px] uppercase tracking-[0.12em] text-[#03090D] hover:text-[#C2644F] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03090D]"
            >
              Back to Top <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <a
              href={CAFE_TESU_INFO.links.reserveDistrict}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-[11px] uppercase tracking-[0.12em] text-[#03090D] underline underline-offset-4 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03090D]"
            >
              View Official Listing on District <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top of menu"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 bg-[#03090D] text-[#F8F2E5] rounded-full shadow-xl border border-white/15 font-display text-[10px] tracking-[0.12em] uppercase hover:bg-[#C2644F] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2644F]"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Top</span>
        </button>
      )}
    </main>
  );
}
