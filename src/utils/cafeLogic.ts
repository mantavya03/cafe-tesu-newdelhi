export type PageRoute = 'home' | 'menu' | 'gallery' | 'location' | 'about';

export type DietaryTag = 'veg' | 'non-veg' | 'egg' | 'veg-or-non-veg';

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description?: string;
  categoryId: string;
  dietary?: DietaryTag;
  recommended?: boolean;
  containsPork?: boolean;
  containsAlcohol?: boolean;
  optionalAddOn?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  group: 'food' | 'beverages' | 'bar';
  subtitle?: string;
}

export function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (cleaned === 'menu') return 'menu';
  if (cleaned === 'gallery') return 'gallery';
  if (cleaned === 'location') return 'location';
  if (cleaned === 'about') return 'about';
  return 'home';
}

export function routeToHash(route: PageRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

export function filterMenuItems(
  items: MenuItem[],
  options: {
    group?: 'all' | 'food' | 'beverages' | 'bar';
    categoryId?: string;
    dietary?: 'all' | 'veg' | 'recommended';
    query?: string;
  },
  categories: MenuCategory[]
): MenuItem[] {
  const { group = 'all', categoryId = 'all', dietary = 'all', query = '' } = options;
  const normalizedQuery = query.trim().toLowerCase();
  const allowedCategoryIds =
    group === 'all'
      ? null
      : new Set(categories.filter((c) => c.group === group).map((c) => c.id));

  return items.filter((item) => {
    if (allowedCategoryIds && !allowedCategoryIds.has(item.categoryId)) {
      return false;
    }
    if (categoryId !== 'all' && item.categoryId !== categoryId) {
      return false;
    }
    if (dietary === 'veg' && item.dietary !== 'veg' && item.dietary !== 'veg-or-non-veg') {
      return false;
    }
    if (dietary === 'recommended' && !item.recommended) {
      return false;
    }
    if (normalizedQuery) {
      const hay = `${item.name} ${item.description ?? ''}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function clampCarouselIndex(index: number, totalSlides: number, visibleCount: number): number {
  const maxIndex = Math.max(0, totalSlides - visibleCount);
  if (index < 0) return 0;
  if (index > maxIndex) return maxIndex;
  return index;
}

export function computeCarouselProgress(index: number, totalSlides: number, visibleCount: number): number {
  const maxIndex = Math.max(1, totalSlides - visibleCount);
  const clamped = clampCarouselIndex(index, totalSlides, visibleCount);
  if (totalSlides <= visibleCount) return 100;
  return Math.round(((clamped + 1) / (maxIndex + 1)) * 100);
}

export function getRouteMetadata(route: PageRoute): { title: string; description: string } {
  switch (route) {
    case 'menu':
      return {
        title: 'Menu — Café Tesu | Coffee & Eatery, Adchini, New Delhi',
        description:
          'Explore Café Tesu menu at Essex Farms: all-day breakfast, sourdough tartines, dim sums, sushi, thin-crust pizzas, Gungegri Estate coffee, and Anandini teas.',
      };
    case 'gallery':
      return {
        title: 'Gallery & Photo Credits — Café Tesu | Adchini, New Delhi',
        description:
          'Curated food, beverage, and interior visuals with full photographer attribution and open-license provenance for Café Tesu.',
      };
    case 'location':
      return {
        title: 'Location, Hours & Enquiries — Café Tesu | Essex Farms, Adchini',
        description:
          'Visit Café Tesu at 4, Essex Farms, Sri Aurobindo Marg, Adchini, New Delhi. Open daily 8:00 AM to 11:59 PM with reservations and group booking enquiries.',
      };
    case 'about':
      return {
        title: 'About — Café Tesu | Hospitality at Essex Farms Since 1965',
        description:
          'Discover Café Tesu at Essex Farms led by Dhruv Goyle—bringing together heritage Delhi hospitality, specialty coffee estates, and craft teas.',
      };
    case 'home':
    default:
      return {
        title: 'Café Tesu | Coffee & Eatery — Adchini, New Delhi',
        description:
          'Artisanal coffees, Anandini teas, all-day breakfast, and European-Asian comfort plates at Essex Farms, 4 Sri Aurobindo Marg, Adchini, New Delhi.',
      };
  }
}

export interface GroupEnquiryInput {
  name: string;
  email: string;
  phone: string;
  date: string;
  guests: string;
  notes?: string;
}

export interface GroupEnquiryErrors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  guests?: string;
  notes?: string;
}

export function validateGroupEnquiry(
  input: GroupEnquiryInput,
  todayIso: string = new Date().toISOString().slice(0, 10)
): GroupEnquiryErrors {
  const errors: GroupEnquiryErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const phoneDigits = input.phone.replace(/\D/g, '');
  const guestsNum = Number(input.guests);

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phoneDigits.length < 8 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid contact phone number (8–15 digits).';
  }

  if (!input.date || !/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.date = 'Please select a preferred date.';
  } else if (input.date < todayIso) {
    errors.date = 'Preferred date cannot be in the past.';
  }

  if (!Number.isInteger(guestsNum) || guestsNum < 4 || guestsNum > 40) {
    errors.guests = 'Group enquiries accommodate 4 to 40 guests.';
  }

  if (input.notes && input.notes.trim().length > 400) {
    errors.notes = 'Additional notes must stay within 400 characters.';
  }

  return errors;
}

