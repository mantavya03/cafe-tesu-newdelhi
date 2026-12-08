import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampCarouselIndex,
  computeCarouselProgress,
  filterMenuItems,
  getRouteMetadata,
  parseHashRoute,
  routeToHash,
  validateGroupEnquiry,
  type MenuCategory,
  type MenuItem,
} from './cafeLogic';

const sampleCategories: MenuCategory[] = [
  { id: 'breakfast', label: 'Breakfast', group: 'food' },
  { id: 'coffee', label: 'Coffee', group: 'beverages' },
  { id: 'cocktails', label: 'Signature Cocktails', group: 'bar' },
];

const sampleItems: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Fries',
    price: '590',
    description: 'French fries tossed in truffle oil & herbs',
    categoryId: 'breakfast',
    dietary: 'veg',
    recommended: true,
  },
  {
    id: '2',
    name: 'The English Breakfast',
    price: '770',
    description: 'Two eggs cooked to order, bacon, sausages',
    categoryId: 'breakfast',
    dietary: 'non-veg',
    containsPork: true,
    recommended: true,
  },
  {
    id: '3',
    name: 'Cappuccino',
    price: '345',
    description: 'A double espresso with two parts milk',
    categoryId: 'coffee',
    dietary: 'veg',
  },
  {
    id: '4',
    name: 'Tesu Sunshine',
    price: '795',
    description: 'Gin with orange juice, lemongrass & kaffir lime leaves',
    categoryId: 'cocktails',
  },
  {
    id: '5',
    name: 'Khow Suey',
    price: '535 / 590 / 650',
    description: 'Tangy curry & coconut flavour soup (Veg / Chicken / Prawns)',
    categoryId: 'breakfast',
    dietary: 'veg-or-non-veg',
  },
];

test('parseHashRoute resolves valid routes and defaults unknown to home', () => {
  assert.equal(parseHashRoute(''), 'home');
  assert.equal(parseHashRoute('#/'), 'home');
  assert.equal(parseHashRoute('#/menu'), 'menu');
  assert.equal(parseHashRoute('#gallery'), 'gallery');
  assert.equal(parseHashRoute('#/location'), 'location');
  assert.equal(parseHashRoute('#/about'), 'about');
  assert.equal(parseHashRoute('#/unknown'), 'home');
});

test('routeToHash formats consistent relative hashes', () => {
  assert.equal(routeToHash('home'), '#/');
  assert.equal(routeToHash('menu'), '#/menu');
});

test('filterMenuItems filters by group, category, dietary, and search query', () => {
  assert.equal(filterMenuItems(sampleItems, { group: 'food' }, sampleCategories).length, 3);
  assert.equal(filterMenuItems(sampleItems, { group: 'beverages' }, sampleCategories).length, 1);
  assert.equal(filterMenuItems(sampleItems, { dietary: 'veg' }, sampleCategories).length, 3);
  assert.equal(filterMenuItems(sampleItems, { dietary: 'recommended' }, sampleCategories).length, 2);
  assert.equal(filterMenuItems(sampleItems, { query: 'truffle' }, sampleCategories)[0].id, '1');
  assert.equal(filterMenuItems(sampleItems, { categoryId: 'cocktails' }, sampleCategories)[0].name, 'Tesu Sunshine');
});

test('carousel clamping and progress computation stay within bounds', () => {
  assert.equal(clampCarouselIndex(-2, 4, 3), 0);
  assert.equal(clampCarouselIndex(0, 4, 3), 0);
  assert.equal(clampCarouselIndex(1, 4, 3), 1);
  assert.equal(clampCarouselIndex(5, 4, 3), 1);
  assert.equal(computeCarouselProgress(0, 4, 3), 50);
  assert.equal(computeCarouselProgress(1, 4, 3), 100);
});

test('getRouteMetadata provides distinct titles for every route', () => {
  assert.ok(getRouteMetadata('home').title.includes('Café Tesu'));
  assert.ok(getRouteMetadata('menu').title.startsWith('Menu'));
  assert.ok(getRouteMetadata('gallery').title.startsWith('Gallery'));
  assert.ok(getRouteMetadata('location').title.startsWith('Location'));
  assert.ok(getRouteMetadata('about').title.startsWith('About'));
});

test('validateGroupEnquiry validates required fields, party size, and past dates', () => {
  const invalid = validateGroupEnquiry(
    {
      name: 'A',
      email: 'bad-email',
      phone: '123',
      date: '2026-12-01',
      guests: '2',
      notes: '',
    },
    '2026-12-08'
  );
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.date);
  assert.ok(invalid.guests);

  const valid = validateGroupEnquiry(
    {
      name: 'Aanya Verma',
      email: 'aanya@example.com',
      phone: '+91 98111 22334',
      date: '2026-12-15',
      guests: '8',
      notes: 'Afternoon birthday brunch table',
    },
    '2026-12-08'
  );
  assert.deepEqual(valid, {});
});

