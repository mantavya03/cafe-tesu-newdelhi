import interiorMainImg from '../assets/photos/tesu-5.jpg';
import alcoveMuralImg from '../assets/photos/tesu-1.jpg';
import fruitBowlImg from '../assets/photos/tesu-3.jpg';
import dumplingBrothImg from '../assets/photos/tesu-4.jpg';
import paniniBrandedImg from '../assets/photos/tesu-review-1.jpg';
import sushiPlatterImg from '../assets/photos/tesu-review-2.jpg';
import vietnameseRollsImg from '../assets/photos/tesu-review-3.jpg';
import coffeeDripBrewingImg from '../assets/photos/coffee-drip-brewing.jpg';
import margheritaPizzaImg from '../assets/photos/dish-margherita-pizza.jpg';
import coffeeLatteArtImg from '../assets/photos/coffee-latte-art.jpg';
import pizzaArtisanalImg from '../assets/photos/dish-pizza-artisanal.jpg';
import pancakesBerriesImg from '../assets/photos/dish-pancakes-berries.jpg';
import eggsBenedictImg from '../assets/photos/dish-eggs-benedict.jpg';
import manualBrewV60Img from '../assets/photos/brew-manual-v60.jpg';
import gallerySweetPancakesImg from '../assets/photos/gallery-sweet-pancakes.jpg';
import galleryBerryCheesecakeImg from '../assets/photos/gallery-berry-cheesecake.jpg';
import galleryButterCroissantsImg from '../assets/photos/gallery-butter-croissants.jpg';
import galleryIcedMatchaImg from '../assets/photos/gallery-iced-matcha.jpg';
import galleryHotChocolateImg from '../assets/photos/gallery-hot-chocolate.jpg';
import galleryEspressoMartiniImg from '../assets/photos/gallery-espresso-martini.jpg';
import type { MenuCategory, MenuItem } from '../utils/cafeLogic';

export const CAFE_TESU_INFO = {
  name: 'Café Tesu',
  wordmark: 'CAFE·TESU',
  taglineLeft: 'COFFEE & EATERY',
  taglineRight: 'ADCHINI, NEW DELHI',
  address: '4, Essex Farms, Vijay Mandal Enclave, Sri Aurobindo Marg, Adchini, New Delhi 110016',
  shortAddress: '4, Essex Farms, Sri Aurobindo Marg, Adchini, New Delhi',
  hours: '8:00 AM – 11:59 PM',
  hoursNote: 'Open Daily · All-Day Breakfast to Late Night',
  phones: ['+91 98737 04704', '+91 99994 56700'],
  primaryPhoneHref: 'tel:+919873704704',
  costForTwo: '₹1,200 for two (approx.)',
  cuisines: 'Continental, Asian, Specialty Coffee & Teas',
  leadership: 'Led by Dhruv Goyle at Essex Farms — family hospitality since 1965.',
  partnerships: 'Brewed in Gungegri Estate & Kaffa Cerrado specialty coffees, Anandini artisanal teas, and Atmosphere Kombucha.',
  rating: {
    overall: '4.5',
    totalRatings: '3,218',
    ambience: '4.6',
    food: '4.6',
    service: '4.6',
  },
  links: {
    reserveDistrict: 'https://www.district.in/dining/ncr/cafe-tesu-adchini-new-delhi',
    directionsMaps: 'https://www.google.com/maps?q=28.5440293,77.2013083',
    googleProfile: 'https://share.google/wRMT0VcSjOlG7JdBE',
    instagram: 'https://www.instagram.com/cafetesu/',
  },
  amenities: [
    'Indoor seating',
    'Lounge seating',
    'Private seating',
    'Work friendly',
    'Wi-Fi available',
    'Standard parking',
    'Smoking area',
    'Kid-friendly',
  ],
};

export interface PhotoAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'space' | 'plates' | 'coffee';
  aspect: 'landscape' | 'portrait';
  isAuthenticTesu: boolean;
  creditLabel: string;
  license?: string;
  sourceUrl?: string;
}

export const CAFE_TESU_PHOTOS: Record<string, PhotoAsset> = {
  // --- GENUINE CAFÉ TESU PHOTOGRAPHS (EXISTING PROJECT ASSETS) ---
  interiorMain: {
    id: 'interiorMain',
    src: interiorMainImg,
    alt: 'Café Tesu sunlit dining room with marble coffee counter, Anandini tea canister wall, and garden windows at Essex Farms, Adchini',
    caption: 'Sunlit dining room, coffee bar & Anandini tea wall at Essex Farms',
    category: 'space',
    aspect: 'landscape',
    isAuthenticTesu: true,
    creditLabel: 'Café Tesu · Essex Farms interior photography',
  },
  alcoveMural: {
    id: 'alcoveMural',
    src: alcoveMuralImg,
    alt: 'Café Tesu arched plaster nook featuring botanical leaf wall mural, hanging greenery pendants, and geometric floor tiles',
    caption: 'The arched botanical mural alcove with hanging greenery',
    category: 'space',
    aspect: 'portrait',
    isAuthenticTesu: true,
    creditLabel: 'Café Tesu · Essex Farms interior photography',
  },
  dumplingBroth: {
    id: 'dumplingBroth',
    src: dumplingBrothImg,
    alt: 'Café Tesu signature dumpling and noodle broth bowl garnished with microgreens and chopsticks',
    caption: 'Handcrafted dumpling broth & noodle bowls at Café Tesu',
    category: 'plates',
    aspect: 'portrait',
    isAuthenticTesu: true,
    creditLabel: 'Café Tesu · Dish photography',
  },
  fruitBowl: {
    id: 'fruitBowl',
    src: fruitBowlImg,
    alt: 'Freshly cut seasonal fruit bowl with dragonfruit, kiwi, oranges, berries, and edible flowers at Café Tesu',
    caption: 'Fibre & Fuel fresh seasonal fruit bowl with honey & ginger dressing',
    category: 'plates',
    aspect: 'portrait',
    isAuthenticTesu: true,
    creditLabel: 'Café Tesu · Dish photography',
  },
  paniniBranded: {
    id: 'paniniBranded',
    src: paniniBrandedImg,
    alt: 'Grilled panini sandwich and herb potato wedges served on Café Tesu Coffee & Eatery branded parchment',
    caption: 'Grilled panini & seasoned wedges on Café Tesu parchment',
    category: 'plates',
    aspect: 'portrait',
    isAuthenticTesu: true,
    creditLabel: 'Café Tesu · Guest table photography',
  },
  sushiPlatter: {
    id: 'sushiPlatter',
    src: sushiPlatterImg,
    alt: 'Freshly rolled avocado sushi platter with wasabi, pickled ginger, soy sauce, and shredded slaw at Café Tesu',
    caption: 'Sushi Bar — freshly rolled avocado maki with spicy mayo & slaw',
    category: 'plates',
    aspect: 'portrait',
    isAuthenticTesu: true,
    creditLabel: 'Café Tesu · Guest table photography',
  },
  vietnameseRolls: {
    id: 'vietnameseRolls',
    src: vietnameseRollsImg,
    alt: 'Vietnamese rice paper rolls with fresh herbs and sesame alongside latte art at Café Tesu',
    caption: 'Vietnamese rice paper rolls & morning espresso at Café Tesu',
    category: 'coffee',
    aspect: 'portrait',
    isAuthenticTesu: true,
    creditLabel: 'Café Tesu · Guest table photography',
  },

  // --- REPRESENTATIVE CULINARY & COFFEE STUDIES (WIKIMEDIA COMMONS) ---
  coffeeDripBrewing: {
    id: 'coffeeDripBrewing',
    src: coffeeDripBrewingImg,
    alt: 'Representative pour-over coffee extraction study using glass carafe and metal dripper',
    caption: 'Representative pour-over drip extraction study (Menu reference)',
    category: 'coffee',
    aspect: 'landscape',
    isAuthenticTesu: false,
    creditLabel: 'Thomas Martinsen · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Drip_brewing_(Unsplash).jpg',
  },
  margheritaPizza: {
    id: 'margheritaPizza',
    src: margheritaPizzaImg,
    alt: 'Representative culinary photograph of a thin-crust Margherita pizza topped with fresh mozzarella and basil',
    caption: 'Representative thin-crust Margherita pizza study (Menu reference)',
    category: 'plates',
    aspect: 'landscape',
    isAuthenticTesu: false,
    creditLabel: 'Thomas Schweighofer · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Margherita_PIzza_(Unsplash).jpg',
  },
  coffeeLatteArt: {
    id: 'coffeeLatteArt',
    src: coffeeLatteArtImg,
    alt: 'Representative photograph of textured steamed milk rosetta latte art poured into a ceramic cappuccino cup',
    caption: 'Representative rosetta cappuccino pour (Menu reference)',
    category: 'coffee',
    aspect: 'landscape',
    isAuthenticTesu: false,
    creditLabel: 'Drew Coffman · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Latte_art_on_cappuccino_(Unsplash).jpg',
  },
  pizzaArtisanal: {
    id: 'pizzaArtisanal',
    src: pizzaArtisanalImg,
    alt: 'Representative overhead photograph of an artisan white-sauce flatbread with wild rocket and shaved parmesan',
    caption: 'Representative artisan rocket & parmesan pizza study (Menu reference)',
    category: 'plates',
    aspect: 'landscape',
    isAuthenticTesu: false,
    creditLabel: 'Brenan Greene · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pizza_for_High-End_Italian_Restaurant_(Unsplash).jpg',
  },
  pancakesBerriesHero: {
    id: 'pancakesBerriesHero',
    src: pancakesBerriesImg,
    alt: 'Representative brunch photograph of stacked buttermilk pancakes topped with berry compote, fresh strawberries, and syrup',
    caption: 'Representative berry compote pancake stack (Menu reference)',
    category: 'plates',
    aspect: 'landscape',
    isAuthenticTesu: false,
    creditLabel: 'Andy Li · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Buttermilk_pancakes,_cr%C3%A8me_fraiche,_berry_compote,_fresh_berries_%26_maple_syrup_-_Malt_Cafe_2026-04-22.jpg',
  },
  eggsBenedict: {
    id: 'eggsBenedict',
    src: eggsBenedictImg,
    alt: 'Representative breakfast photograph of poached eggs Benedict napped with hollandaise sauce beside greens',
    caption: 'Representative morning Eggs Benedict study (Menu reference)',
    category: 'plates',
    aspect: 'landscape',
    isAuthenticTesu: false,
    creditLabel: 'Constance Chen · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Eggs_Benedict_(Unsplash).jpg',
  },
  manualBrewV60: {
    id: 'manualBrewV60',
    src: manualBrewV60Img,
    alt: 'Representative photograph of a manual glass pour-over coffee carafe beside roasted whole coffee beans',
    caption: 'Representative single-origin pour-over carafe (Menu reference)',
    category: 'coffee',
    aspect: 'portrait',
    isAuthenticTesu: false,
    creditLabel: 'Robijuniarta · CC BY-SA 4.0 (Wikimedia Commons)',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Manual_Brew_V60.jpg',
  },
  sweetPancakes: {
    id: 'sweetPancakes',
    src: gallerySweetPancakesImg,
    alt: 'Representative culinary photograph of a golden pancake stack dusted with powdered sugar by morning light',
    caption: 'Representative culinary visual · Classic griddle pancakes',
    category: 'plates',
    aspect: 'portrait',
    isAuthenticTesu: false,
    creditLabel: 'Ornella Binni · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sweet_pancakes_(Unsplash).jpg',
  },
  berryCheesecake: {
    id: 'berryCheesecake',
    src: galleryBerryCheesecakeImg,
    alt: 'Representative dessert photograph of a chilled cheesecake slice topped with fresh berries, pistachios, and botanicals',
    caption: 'Representative culinary visual · Berry & pistachio cheesecake',
    category: 'plates',
    aspect: 'portrait',
    isAuthenticTesu: false,
    creditLabel: 'Toa Heftiba · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Saffron_Cheesecake_(Unsplash).jpg',
  },
  butterCroissants: {
    id: 'butterCroissants',
    src: galleryButterCroissantsImg,
    alt: 'Representative viennoiserie photograph of freshly baked flaky golden butter croissants',
    caption: 'Representative culinary visual · Laminated butter croissants',
    category: 'plates',
    aspect: 'portrait',
    isAuthenticTesu: false,
    creditLabel: 'Herry Wibisono · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Croissants_au_beurre_(18953292873).jpg',
  },
  icedMatchaLatte: {
    id: 'icedMatchaLatte',
    src: galleryIcedMatchaImg,
    alt: 'Representative beverage photograph of layered iced ceremonial matcha green tea and roasted tea lattes over ice',
    caption: 'Representative beverage visual · Iced matcha & roasted tea lattes',
    category: 'coffee',
    aspect: 'portrait',
    isAuthenticTesu: false,
    creditLabel: 'Andy Li · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Iced_Hojicha_Latte_and_Iced_Matcha_Latte_-_Rawlab_Juice_%26_Tea_2025-07-12.jpg',
  },
  hotChocolateSundae: {
    id: 'hotChocolateSundae',
    src: galleryHotChocolateImg,
    alt: 'Representative beverage photograph of a warm ceramic mug of hot chocolate crowned with fresh whipped cream',
    caption: 'Representative beverage visual · Whipped hot chocolate cup',
    category: 'coffee',
    aspect: 'portrait',
    isAuthenticTesu: false,
    creditLabel: 'Patrycja Polechonska · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hot_Chocolate_(Unsplash).jpg',
  },
  espressoMartini: {
    id: 'espressoMartini',
    src: galleryEspressoMartiniImg,
    alt: 'Representative cocktail photograph of a chilled espresso martini in a coupe glass garnished with three coffee beans',
    caption: 'Representative bar visual · Shaken espresso martini',
    category: 'coffee',
    aspect: 'portrait',
    isAuthenticTesu: false,
    creditLabel: 'Missvain · CC0 (Wikimedia Commons)',
    license: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Espresso_martini_-_November_2024_-_Sarah_Stierch.jpg',
  },
};

export const GALLERY_PHOTOS: PhotoAsset[] = [
  CAFE_TESU_PHOTOS.sweetPancakes,
  CAFE_TESU_PHOTOS.berryCheesecake,
  CAFE_TESU_PHOTOS.butterCroissants,
  CAFE_TESU_PHOTOS.icedMatchaLatte,
  CAFE_TESU_PHOTOS.hotChocolateSundae,
  CAFE_TESU_PHOTOS.espressoMartini,
];

export const IMAGE_CREDITS: PhotoAsset[] = Object.values(CAFE_TESU_PHOTOS);

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'breakfast', label: 'All-Day Breakfast & Eggs', group: 'food', subtitle: 'Fibre & Fuel, Pancakes & Waffles, On Toast, Eggs to Order & Benedicts' },
  { id: 'soups-salads', label: 'Soups & Salads', group: 'food', subtitle: 'Artisanal broths, crisp greens & Mediterranean table platters' },
  { id: 'small-plates', label: 'Small Plates & Platters', group: 'food', subtitle: 'Truffle fries, bruschettas, Asian bites & shareable platters' },
  { id: 'dimsum-sushi', label: 'Dimsums, Sushi & Tacos', group: 'food', subtitle: 'Steamed dumplings, hand-rolled maki & crisp tacos' },
  { id: 'breads-burgers', label: 'Between the Breads', group: 'food', subtitle: 'Artisanal sourdough sandwiches, bagels & brioche burgers' },
  { id: 'pizzas', label: 'Thin Crust Pizza', group: 'food', subtitle: 'Hand-stretched crusts · Add Mortadella ₹200 / Prosciutto ₹300' },
  { id: 'large-plates', label: 'Large Plates & Bowls', group: 'food', subtitle: 'Pastas, risottos, Thai curries, grilled mains & meal bowls' },
  { id: 'desserts-bakery', label: 'Desserts & Freshly Baked', group: 'food', subtitle: 'Baked in-house daily · Tea cakes, cheesecakes & viennoiserie' },
  { id: 'coffee', label: 'Coffee & Cold Brew', group: 'beverages', subtitle: 'Brewed in Gungegri Estate Blend · Oat, Almond & Soy milk options' },
  { id: 'specialty-coffee', label: 'Kaffa Cerrado & Collective', group: 'beverages', subtitle: 'Single-origin French Press, Pour Over, Ibrik & signature cold brews' },
  { id: 'tea', label: 'Anandini Tea Blends', group: 'beverages', subtitle: 'Highland Darjeeling, white teas, chai blends, tisanes & iced teas' },
  { id: 'coolers-kombucha', label: 'Kombucha, Coolers & Smoothies', group: 'beverages', subtitle: 'Atmosphere Kombucha, fresh coolers, shakes & breakfast smoothies' },
  { id: 'cocktails', label: 'Signature Cocktails', group: 'bar', subtitle: 'House infusions, craft classics & sangrias (30 ml pour)' },
];

export const MENU_ITEMS: MenuItem[] = [
  // --- ALL-DAY BREAKFAST & EGGS ---
  { id: 'bf-1', categoryId: 'breakfast', name: 'Roastie Toastie', price: '830', description: 'In-house roastie with sliced avocado, sundried tomato & feta cream, arugula, olive relish', dietary: 'veg', optionalAddOn: 'Optional poached egg' },
  { id: 'bf-2', categoryId: 'breakfast', name: "Chef's Breakfast Platter", price: '1290', description: 'Scrambled eggs, chicken salami, sausages, cherry tomatoes, sauteed vegetables, scones with clotted cream & berry compote, baked beans, baby potatoes, bacon & two toasts', dietary: 'non-veg', containsPork: true, recommended: true },
  { id: 'bf-3', categoryId: 'breakfast', name: 'Tomato Shakshuka', price: '750', description: 'Crispy sourdough bread, tomato, bell pepper, eggplant, nuts, poached eggs (with optional burrata ₹899)', dietary: 'egg', recommended: true },
  { id: 'bf-4', categoryId: 'breakfast', name: 'Fruit Bowl', price: '375', description: 'A bowl of freshly cut seasonal fruit drizzled with honey & ginger dressing', dietary: 'veg' },
  { id: 'bf-5', categoryId: 'breakfast', name: 'Homemade Granola', price: '395', description: 'Homemade granola, sultanas & almond flakes (Soy ₹55 / Oat ₹75 / Almond milk ₹90)', dietary: 'veg' },
  { id: 'bf-6', categoryId: 'breakfast', name: 'Yoghurt Parfait', price: '430', description: 'Served with granola, nuts and seasonal fresh fruits (OG / Coffee Caramel / Seasonal Mango)', dietary: 'veg' },
  { id: 'bf-7', categoryId: 'breakfast', name: 'All American Pancakes', price: '520', description: 'Classic Butter & Maple Syrup / Chocolate Chip with Roasted Hazelnuts / Blueberry & Cream Cheese with Mixed Nuts', dietary: 'egg', recommended: true },
  { id: 'bf-8', categoryId: 'breakfast', name: 'Waffles', price: '530', description: 'Classic Butter & Maple Syrup / Banoffee Bomb with Nuts / O.G Nutella with Nuts', dietary: 'egg', recommended: true },
  { id: 'bf-9', categoryId: 'breakfast', name: 'Sunny Avo Toast', price: '515', description: 'House-made bread with guacamole spread topped with a sunny side up', dietary: 'egg', recommended: true },
  { id: 'bf-10', categoryId: 'breakfast', name: 'Smoked Salmon Toast', price: '695', description: 'Rye bread with smoked salmon, arugula, cream cheese, capers & sliced onion', dietary: 'non-veg' },
  { id: 'bf-11', categoryId: 'breakfast', name: 'Greek Tartin', price: '510', description: 'Crispy sourdough bread, guacamole, cucumber, cherry tomato, olive feta cheese, pumpkin seeds', dietary: 'veg' },
  { id: 'bf-12', categoryId: 'breakfast', name: 'Red Pearl Toast', price: '530', description: 'Crispy sourdough bread, guacamole, goat cheese, pomegranate, honey, mint leaves', dietary: 'veg' },
  { id: 'bf-13', categoryId: 'breakfast', name: 'Truffled Wild Mushroom Toast', price: '530', description: 'Crispy toast topped with wild mushroom duxelles, seared button mushroom slices & truffle oil', dietary: 'veg' },
  { id: 'bf-14', categoryId: 'breakfast', name: 'Eggs to Order (Fried / Mushroom Cheese / Masala / Scrambled)', price: '485', description: 'Accompanied with assorted grilled vegetables, hashbrowns, multigrain bread & grilled tomatoes', dietary: 'egg' },
  { id: 'bf-15', categoryId: 'breakfast', name: 'Spicy Chicken Sausage & Cheese Omelette', price: '480', description: 'Served with assorted grilled vegetables, hashbrowns, multigrain bread & grilled tomatoes', dietary: 'non-veg' },
  { id: 'bf-16', categoryId: 'breakfast', name: 'Skinny Omelette Eggs', price: '535', description: 'Egg whites with assorted grilled vegetables, hashbrowns & multigrain bread', dietary: 'egg' },
  { id: 'bf-17', categoryId: 'breakfast', name: 'Eggs Florentine', price: '565', description: 'Poached eggs on an English muffin with creamy spinach, topped with rich hollandaise sauce', dietary: 'egg', recommended: true },
  { id: 'bf-18', categoryId: 'breakfast', name: 'Champignons Benedict', price: '565', description: 'Two soft poached eggs, mushroom duxelle, Emmental cheese, buttery hollandaise sauce', dietary: 'egg', recommended: true },
  { id: 'bf-19', categoryId: 'breakfast', name: 'Classic Benedict', price: '590', description: 'Two soft poached eggs, streaky Belgian bacon, buttery hollandaise sauce', dietary: 'non-veg', containsPork: true },
  { id: 'bf-20', categoryId: 'breakfast', name: 'The Tesu Benedict', price: '590', description: 'Two soft poached eggs, smoked salmon, buttery hollandaise sauce', dietary: 'non-veg', recommended: true },
  { id: 'bf-21', categoryId: 'breakfast', name: 'The English Breakfast', price: '770', description: 'Two eggs cooked to order, bacon, sausages, grilled tomatoes, sauteed vegetables, toast & fresh juice', dietary: 'non-veg', containsPork: true, recommended: true },
  { id: 'bf-22', categoryId: 'breakfast', name: 'Carnivore Breakfast', price: '770', description: 'Two eggs cooked to order, grilled pork & chicken sausages, toast & fresh juice', dietary: 'non-veg', containsPork: true, recommended: true },
  { id: 'bf-23', categoryId: 'breakfast', name: 'Maharashtrian Leaf Poha', price: '400', description: 'Masala flattened rice with onions, whole spices & peanuts', dietary: 'veg' },

  // --- SOUPS & SALADS ---
  { id: 'ss-1', categoryId: 'soups-salads', name: 'Wild Mushroom Bisque', price: '375', description: 'Porcini, mushrooms & frothed milk with truffle accent', dietary: 'veg' },
  { id: 'ss-2', categoryId: 'soups-salads', name: 'Asian Clear Soup', price: '375', description: 'Clear soup served with exotic assorted vegetables (Veg / Chicken)', dietary: 'veg-or-non-veg' },
  { id: 'ss-3', categoryId: 'soups-salads', name: 'Khow Suey', price: '535 / 590 / 650', description: 'Tangy curry & coconut flavour soup (Veg / Chicken / Prawns)', dietary: 'veg-or-non-veg' },
  { id: 'ss-4', categoryId: 'soups-salads', name: 'Vegetable Cantonese Clear Soup with Crystal Dumplings', price: '550', description: 'Delicate crystal vegetable dumplings in fragrant clear broth', dietary: 'veg' },
  { id: 'ss-5', categoryId: 'soups-salads', name: 'Shanghai Chicken Broth with Madras Curry Dumplings', price: '550', description: 'Aromatic chicken broth with spiced curry dumplings', dietary: 'non-veg', recommended: true },
  { id: 'ss-6', categoryId: 'soups-salads', name: 'Caesar Salad', price: '530 / 560 / 650', description: 'Crisp leaves, sun-blushed tomato, parmesan cheese & Caesar dressing (Veg / Grilled Chicken / Crisp Bacon)', dietary: 'veg-or-non-veg', optionalAddOn: 'Crisp bacon option contains pork' },
  { id: 'ss-7', categoryId: 'soups-salads', name: 'Mediterranean Salad', price: '495 / 595 / 565', description: 'Hummus, cucumber, olives, chickpea, cherry tomatoes, cumin hungcurd & crispy pita sticks (Veg / Smoked Salmon / Prawns)', dietary: 'veg-or-non-veg' },
  { id: 'ss-8', categoryId: 'soups-salads', name: 'Quinoa & Pumpkin Salad', price: '620', description: 'Roasted pumpkin, quinoa, raisin, sundried tomato, goat cheese, rocket leaves with passion fruit dressing', dietary: 'veg' },
  { id: 'ss-9', categoryId: 'soups-salads', name: 'Goat Cheese & Roasted Beetroot Salad', price: '620', description: 'Apples, caramelised walnut shards, mesclun lettuce mix, candied tomatoes, pumpkin seeds', dietary: 'veg', recommended: true },
  { id: 'ss-10', categoryId: 'soups-salads', name: 'Avocado Crab Salad', price: '720', description: 'Fresh avocado, fresh salmon, cucumber, crab sticks, baby spinach, spicy avocado mayo dressing', dietary: 'non-veg' },
  { id: 'ss-11', categoryId: 'soups-salads', name: 'Som Tom Salad', price: '520', description: 'Ribbons of raw papaya, carrots and beans with spicy chilli dressing' },

  // --- SMALL PLATES & PLATTERS ---
  { id: 'sp-1', categoryId: 'small-plates', name: 'Truffle Fries', price: '590', description: 'French fries tossed in truffle oil & herbs', dietary: 'veg', recommended: true },
  { id: 'sp-2', categoryId: 'small-plates', name: 'Truffle Sweet Potato Fries', price: '590', description: 'Sweet potato fries sprinkled with Cajun spice', dietary: 'veg' },
  { id: 'sp-3', categoryId: 'small-plates', name: 'Bruschetta', price: '555', description: 'Cherry tomato, bocconcini & rocket leaves / Avocado guacamole, pickled pearl onions & feta', dietary: 'veg' },
  { id: 'sp-4', categoryId: 'small-plates', name: 'Mushroom Croquettes', price: '570', description: 'Mushroom duxelle fritters served with red pepper aioli', dietary: 'veg', recommended: true },
  { id: 'sp-5', categoryId: 'small-plates', name: 'Soy Chilli Sesame Tofu', price: '645', description: 'Tofu tossed in soy chilli & sprinkled sesame', dietary: 'veg' },
  { id: 'sp-6', categoryId: 'small-plates', name: 'Kaffir Lime Chilli Cottage Cheese', price: '510', description: 'Served with sweet chilli sauce', dietary: 'veg' },
  { id: 'sp-7', categoryId: 'small-plates', name: 'Burnt Garlic Edamame', price: '650', description: 'Choice of chilli garlic sauce or sprinkled sea salt', dietary: 'veg' },
  { id: 'sp-8', categoryId: 'small-plates', name: 'Honey Chilli Thai Lotus Stem', price: '600', description: 'Crispy lotus stems stir-fried in honey, chilli paste, garnished with spring onions & sesame seeds', dietary: 'veg' },
  { id: 'sp-9', categoryId: 'small-plates', name: 'Double Cheese Wontons', price: '600', description: 'Cottage cheese & Philadelphia cream cheese stuffed wontons with ginger & sriracha sauce', dietary: 'veg' },
  { id: 'sp-10', categoryId: 'small-plates', name: 'Vietnamese Rolls', price: '650', description: 'Rice paper rolls filled with assorted vegetables & served with ponzu sauce', dietary: 'veg' },
  { id: 'sp-11', categoryId: 'small-plates', name: 'Mongolian Chicken / Smoked Borya Chicken', price: '650', description: 'Wok-tossed chicken with soya, hosaine or bullet chillies', dietary: 'non-veg', recommended: true },
  { id: 'sp-12', categoryId: 'small-plates', name: 'Lantern Chilli Prawns', price: '750', description: 'Wok-tossed prawns in bullet chilli sauce', dietary: 'non-veg', recommended: true },
  { id: 'sp-13', categoryId: 'small-plates', name: 'Pork Popcorn', price: '725', description: 'Pork belly cubes fried to perfection & served with gomae mayo', dietary: 'non-veg', containsPork: true },
  { id: 'sp-14', categoryId: 'small-plates', name: 'Cheesy Chicken Cigar Roll', price: '600', description: 'Wok-tossed chicken wrapped in spring roll sheet & filled with cheese, homemade dips', dietary: 'non-veg' },
  { id: 'sp-15', categoryId: 'small-plates', name: 'Mediterranean Platter', price: '785', description: 'Hummus, roast bell pepper muhammara, tzatziki, smoky tomato salsa, Kalamata olives, cornichons & falafel', dietary: 'veg' },
  { id: 'sp-16', categoryId: 'small-plates', name: 'Cheese Plate', price: '950', description: 'Emmental, Manchego, Gouda, Bocconcini, Cheddar, black pepper & truffle honey, lavash, fruits, nuts, olives', dietary: 'veg' },

  // --- DIMSUMS, SUSHI & TACOS ---
  { id: 'ds-1', categoryId: 'dimsum-sushi', name: 'Asian Vegetable Dumpling', price: '675', description: 'Steamed seasonal Asian vegetable dumplings', dietary: 'veg' },
  { id: 'ds-2', categoryId: 'dimsum-sushi', name: 'Truffle Edamame & Cream Cheese Dumpling', price: '675', description: 'Silky edamame, cream cheese & aromatic truffle oil', dietary: 'veg' },
  { id: 'ds-3', categoryId: 'dimsum-sushi', name: 'Chicken and Chives Dumplings', price: '675', description: 'Signature minced chicken & fresh chives steamed dumplings', dietary: 'non-veg' },
  { id: 'ds-4', categoryId: 'dimsum-sushi', name: 'Madras Curry Chicken Kothe', price: '690', description: 'Pan-seared dumplings with Madras curry spice', dietary: 'non-veg' },
  { id: 'ds-5', categoryId: 'dimsum-sushi', name: 'Spicy Prawn Dumplings', price: '690', description: 'Juicy prawn dumplings with house chilli oil', dietary: 'non-veg' },
  { id: 'ds-6', categoryId: 'dimsum-sushi', name: 'Veg Sushi Rolls (4 / 8 / 12 pcs)', price: '670 / 950 / 1395', description: 'Spicy Avocado, Yasai Roll, Enoki Mushroom Tempura, Asparagus Tempura, or Veg Kabuki', dietary: 'veg' },
  { id: 'ds-7', categoryId: 'dimsum-sushi', name: 'Non-Veg Sushi Rolls (4 / 8 / 12 pcs)', price: '800 / 1285 / 1700', description: 'Prawn Tempura Roll, California Roll, Smoked Salmon Roll, or Rainbow Roll', dietary: 'non-veg' },
  { id: 'ds-8', categoryId: 'dimsum-sushi', name: 'Crispy Pork / Chicken Karage / Crispy Enoki Tacos', price: '680', description: 'Served with avocado smash, chilli-slaw, sour cream & umagi sauce', dietary: 'veg-or-non-veg', optionalAddOn: 'Crispy Pork option contains pork' },

  // --- BETWEEN THE BREADS ---
  { id: 'bb-1', categoryId: 'breads-burgers', name: "Plowman's Veggie Sandwich", price: '655', description: 'Grilled squash, house-made pickles, caramelized onions, sautéed wild mushrooms, roasted peppers & tomme cheese on focaccia', dietary: 'veg' },
  { id: 'bb-2', categoryId: 'breads-burgers', name: 'Green Goddess Sandwich', price: '670', description: 'Green zucchini, pesto mayo, avocado, sprouts, parmesan cheese & pickles on multigrain bread', dietary: 'veg' },
  { id: 'bb-3', categoryId: 'breads-burgers', name: 'Caprese Sandwich', price: '670', description: 'Tomato, bocconcini, pesto, rocket leaves, balsamic reduction on sourdough bread', dietary: 'veg' },
  { id: 'bb-4', categoryId: 'breads-burgers', name: 'Mushrooms & Gruyere Cheese Croissant', price: '615', description: 'Served in a freshly baked croissant', dietary: 'veg' },
  { id: 'bb-5', categoryId: 'breads-burgers', name: 'Bagels (Cheesy Mushrooms / Smoked Salmon)', price: '590 / 675', description: 'Artisanal toasted bagel with cheesy mushrooms (Veg) or smoked salmon & cream cheese (Non-Veg)', dietary: 'veg-or-non-veg' },
  { id: 'bb-6', categoryId: 'breads-burgers', name: 'Egg Sandwich', price: '740', description: 'Scrambled egg, Emmental cheese, chives, crispy bacon, truffle oil on milk bread', dietary: 'non-veg', containsPork: true, recommended: true },
  { id: 'bb-7', categoryId: 'breads-burgers', name: 'Ham & Cheese Sandwich', price: '740', description: 'Chicken ham, Emmental cheese, feta mousse, sriracha mayo on panini bread', dietary: 'non-veg', containsPork: true, optionalAddOn: 'Menu lists chicken ham with Contains Pork advisory' },
  { id: 'bb-8', categoryId: 'breads-burgers', name: 'Pulled Lamb Cubano Sandwich', price: '750', description: 'Pulled lamb, cheese, caramelized onions, iceberg lettuce & pickles on panini bread', dietary: 'non-veg' },
  { id: 'bb-9', categoryId: 'breads-burgers', name: 'Mexican Burger', price: '595', description: 'Crumb-fried mushroom & kidney bean patty with fresh tomato salsa, onions & chipotle mayo', dietary: 'veg' },
  { id: 'bb-10', categoryId: 'breads-burgers', name: 'Tesu Fried Chicken Burger', price: '690', description: 'Nashville fried chicken served with chilli slaw, chipotle aioli & cheese slice', dietary: 'non-veg' },
  { id: 'bb-11', categoryId: 'breads-burgers', name: 'Moroccan Lamb Burger', price: '700', description: '8oz aged lamb patty with brie & caramelized onion in a brioche bun', dietary: 'non-veg', recommended: true },

  // --- THIN CRUST PIZZA ---
  { id: 'pz-1', categoryId: 'pizzas', name: 'Classic Margherita', price: '660', description: 'Tomato sauce, mozzarella, bocconcini, fresh basil', dietary: 'veg' },
  { id: 'pz-2', categoryId: 'pizzas', name: 'Pizza Bianco', price: '750', description: 'Goat cheese, mozzarella, ricotta, crumbled bocconcini, feta, parmesan shavings, basil pesto & rocket leaves', dietary: 'veg' },
  { id: 'pz-3', categoryId: 'pizzas', name: 'Artichoke, Mushrooms, Olives, Jalapenos', price: '760', description: 'Topped with rocket leaves & parmesan shavings', dietary: 'veg' },
  { id: 'pz-4', categoryId: 'pizzas', name: 'Sicily', price: '780', description: 'Spinach, roasted garlic, crispy shallots, mushroom, tomato ragout', dietary: 'veg' },
  { id: 'pz-5', categoryId: 'pizzas', name: 'Figs & Goat Cheese Pizza', price: '800', description: 'Tomato pelati, mozzarella, goat cheese, fig & caramelized onion', dietary: 'veg' },
  { id: 'pz-6', categoryId: 'pizzas', name: 'Peri Peri Chicken & Sausage', price: '795', description: 'Chicken in spicy marinade topped with chicken sausages & chilli oil', dietary: 'non-veg', recommended: true },
  { id: 'pz-7', categoryId: 'pizzas', name: 'Pepperoni Pizza', price: '800', description: 'Tomato pelati, mozzarella cheese, sliced pepperoni, black olive, rocket leaves', dietary: 'non-veg', containsPork: true },

  // --- LARGE PLATES & BOWLS ---
  { id: 'lp-1', categoryId: 'large-plates', name: 'Veg Burrito Bowl', price: '695', description: 'Guacamole, corn, black beans, cherry tomatoes & sour cream on a bed of rice', dietary: 'veg', optionalAddOn: 'Grilled Prawn Burrito Bowl option ₹785' },
  { id: 'lp-2', categoryId: 'large-plates', name: 'Bok Choy & Tofu Noodle Bowl', price: '695', description: 'Sautéed bok choy & tofu tossed in soy ginger stock on udon noodles', dietary: 'veg' },
  { id: 'lp-3', categoryId: 'large-plates', name: 'Penne Mama Rosa', price: '595', description: 'Fresh spring vegetables, olive oil & parmesan shavings', dietary: 'veg' },
  { id: 'lp-4', categoryId: 'large-plates', name: 'Spaghetti Basilico', price: '600 / 650', description: 'Served in creamy pesto sauce, roasted peppers & pine nuts (Veg / Chicken)', dietary: 'veg-or-non-veg' },
  { id: 'lp-5', categoryId: 'large-plates', name: 'Mac & Cheese', price: '655', description: 'Baked in a skillet, American mac & cheese', dietary: 'veg', optionalAddOn: 'Optional bacon (contains pork) or chicken add-on ₹100' },
  { id: 'lp-6', categoryId: 'large-plates', name: 'Aglio e Olio Spaghetti', price: '635', description: 'Pasta tossed in olive oil, herbs and garlic', dietary: 'veg' },
  { id: 'lp-7', categoryId: 'large-plates', name: 'Classic Tomato Risotto', price: '670', description: 'Creamy arborio rice cooked in rich tomato base, fresh basil, garlic & parmesan', dietary: 'veg' },
  { id: 'lp-8', categoryId: 'large-plates', name: 'Thai Green Curry with Sticky / Jasmine Rice', price: '695 / 750 / 780', description: 'Fragrant Thai green curry (Veg / Chicken / Prawns)', dietary: 'veg-or-non-veg' },
  { id: 'lp-9', categoryId: 'large-plates', name: 'Kra Pow', price: '695 / 750', description: 'Thai basil sauce with bird’s eye chilli served with sticky jasmine rice (Exotic Asian Veg / Chicken)', dietary: 'veg-or-non-veg', recommended: true },
  { id: 'lp-10', categoryId: 'large-plates', name: 'Chicken Parmesan', price: '880', description: 'Tender chicken breast topped with cherry tomato concasse & melted bocconcini, with spaghetti Aglio e Olio', dietary: 'non-veg' },
  { id: 'lp-11', categoryId: 'large-plates', name: 'Sumac Grilled Chicken', price: '850', description: 'Sumac-spiced chicken breast with quinoa tabbouleh, hummus & za’atar fattoush', dietary: 'non-veg' },
  { id: 'lp-12', categoryId: 'large-plates', name: 'Pan Seared John Dory', price: '910', description: 'Served with smoked red pepper & sautéed vegetables', dietary: 'non-veg' },
  { id: 'lp-13', categoryId: 'large-plates', name: 'Herb Crusted Salmon', price: '1350', description: 'Served with citrus beurre blanc, sautéed greens & olive tapenade', dietary: 'non-veg' },
  { id: 'lp-14', categoryId: 'large-plates', name: 'Pulled Lamb', price: '910', description: 'Braised lamb, caramelised onion, mash potatoes, assorted veggies, lamb jus', dietary: 'non-veg' },
  { id: 'lp-15', categoryId: 'large-plates', name: 'Asian Fish & Chips', price: '875', description: 'Marinated fish fried to perfection & served with wasabi tartare', dietary: 'non-veg', recommended: true },

  // --- DESSERTS & FRESHLY BAKED ---
  { id: 'db-1', categoryId: 'desserts-bakery', name: 'French Toast with Nutella Gelato', price: '680', description: 'Thick toasted brioche slice topped with Nutella, vanilla bean gelato, sweet almond slice & maple', dietary: 'veg' },
  { id: 'db-2', categoryId: 'desserts-bakery', name: 'Lemon Glazed Tea Cake (Eggless)', price: '430', description: 'Freshly baked in-house daily', dietary: 'veg' },
  { id: 'db-3', categoryId: 'desserts-bakery', name: 'Olive Oil Orange Tea Cake', price: '400', description: 'Moist citrus olive oil sponge', dietary: 'egg' },
  { id: 'db-4', categoryId: 'desserts-bakery', name: 'Berry Cheesecake (Sugarfree / Eggless)', price: '450', description: 'House-baked cheesecake finished with berries', dietary: 'veg' },
  { id: 'db-5', categoryId: 'desserts-bakery', name: 'Chocolate Fudge Walnut Brownie', price: '485', description: 'Rich dark chocolate fudge brownie with toasted walnuts', dietary: 'egg' },
  { id: 'db-6', categoryId: 'desserts-bakery', name: 'Basque Cheesecake', price: '450', description: 'Caramelized crust with a creamy centre', dietary: 'egg' },
  { id: 'db-7', categoryId: 'desserts-bakery', name: 'Classic Tiramisu', price: '460', description: 'Espresso-soaked savoiardi & mascarpone cream', containsAlcohol: true },
  { id: 'db-8', categoryId: 'desserts-bakery', name: "Tesu's Chocolate Eden", price: '460', description: 'Signature dark chocolate house creation', dietary: 'egg' },
  { id: 'db-9', categoryId: 'desserts-bakery', name: 'Butter Croissant / Almond Croissant / Pain au Chocolat', price: '240 / 350 / 350', description: 'Freshly laminated viennoiserie baked every morning', dietary: 'egg' },

  // --- COFFEE & COLD BREW ---
  { id: 'cf-1', categoryId: 'coffee', name: 'Espresso (Single / Double Shot)', price: '175 / 290', description: 'Concentrated 30 ml Gungegri Estate Blend shot', dietary: 'veg' },
  { id: 'cf-2', categoryId: 'coffee', name: 'Cortado', price: '315', description: 'Espresso cut with an equal amount of textured milk', dietary: 'veg' },
  { id: 'cf-3', categoryId: 'coffee', name: 'Cappuccino', price: '345', description: 'Double espresso with half hot milk and half steamed milk foam', dietary: 'veg' },
  { id: 'cf-4', categoryId: 'coffee', name: 'Latte / Americano', price: '345 / 315', description: 'Single shot with silky steamed milk or diluted with hot water', dietary: 'veg' },
  { id: 'cf-5', categoryId: 'coffee', name: 'Cafe Mocha', price: '380', description: 'Hot chocolate with added espresso topped with cocoa', dietary: 'veg' },
  { id: 'cf-6', categoryId: 'coffee', name: 'Affogato', price: '360', description: 'Two scoops of vanilla ice cream topped with an espresso shot & dark chocolate', dietary: 'veg' },
  { id: 'cf-7', categoryId: 'coffee', name: "Tesu's Signature Hot Chocolate Sundae", price: '370', description: 'With whipped cream & marshmallow', dietary: 'veg' },
  { id: 'cf-8', categoryId: 'coffee', name: 'Matcha Latte / Iced Matcha / White Choc Matcha', price: '515 / 495 / 495', description: 'Ceremonial matcha whisked hot or over ice', dietary: 'veg' },
  { id: 'cf-9', categoryId: 'coffee', name: 'Iced Latte / Iced Coffee Pop', price: '375', description: 'Double espresso shot over ice with cold milk or soda water', dietary: 'veg' },
  { id: 'cf-10', categoryId: 'coffee', name: 'Vanilla Cinnamon Dolcé / La Carmalito', price: '425', description: 'Tesu Espresso blended with vanilla, cinnamon or caramel & almond shavings', dietary: 'veg' },
  { id: 'cf-11', categoryId: 'coffee', name: 'Tesu Cold Brew', price: '340', description: 'Slow-steeped cold brew served black on ice or with a dash of milk', dietary: 'veg' },

  // --- KAFFA CERRADO & COFFEE COLLECTIVE ---
  { id: 'sc-1', categoryId: 'specialty-coffee', name: 'Mysore Nuggets Extra Bold (India)', price: '370', description: 'Washed Arabica at 1,200m · Notes of toffied caramel & mild lemon · Pour Over / Espresso', dietary: 'veg' },
  { id: 'sc-2', categoryId: 'specialty-coffee', name: 'Kalledevarapura Estate (India)', price: '390', description: 'Pulp sun-dried at 1,300m · Figs caramelised in honey & sweetened vanilla · Pour Over / French Press', dietary: 'veg' },
  { id: 'sc-3', categoryId: 'specialty-coffee', name: 'Tat Tvam Asi Organic (India)', price: '390', description: 'Baba Budangiri Range at 1,400m · Sweet sugarcane aroma & sparkling acidity · Pour Over', dietary: 'veg' },
  { id: 'sc-4', categoryId: 'specialty-coffee', name: 'Colombia Supremo (Colombia)', price: '425', description: 'Sweet, mellow aroma & slightly nutty body · French Press / Espresso', dietary: 'veg' },
  { id: 'sc-5', categoryId: 'specialty-coffee', name: 'Indonesia Mandheling (Indonesia)', price: '425', description: 'Sumatran coffee at 1,000m · Velvety body with raisin & plum · French Press', dietary: 'veg' },
  { id: 'sc-6', categoryId: 'specialty-coffee', name: 'Turkish Ibrik Kahve', price: '495', description: '100% Brazilian Arabica boiled with water & cardamom in a traditional cezve', dietary: 'veg' },
  { id: 'sc-7', categoryId: 'specialty-coffee', name: 'Coffee Lemonade', price: '290', description: 'Espresso, simple syrup, lime juice, orange juice & soda', dietary: 'veg' },
  { id: 'sc-8', categoryId: 'specialty-coffee', name: 'Coconut Cloud', price: '340', description: 'Coconut milk, espresso, vanilla ice cream & whipped cream', dietary: 'veg' },
  { id: 'sc-9', categoryId: 'specialty-coffee', name: 'Iced Vietnamese Coffee', price: '340', description: 'Espresso, condensed milk & chilled milk', dietary: 'veg' },
  { id: 'sc-10', categoryId: 'specialty-coffee', name: 'Spiced Latte / Hot Cuban Espresso', price: '320 / 210', description: 'Espresso with cinnamon & nutmeg, or single/double shot with brown sugar', dietary: 'veg' },

  // --- ANANDINI TEA BLENDS ---
  { id: 'tb-1', categoryId: 'tea', name: 'Imperia Green Tea', price: '400', description: 'A smokey, smooth green tea from the highlands of Darjeeling', dietary: 'veg' },
  { id: 'tb-2', categoryId: 'tea', name: 'Kashmiri Kahwa', price: '325', description: 'Almond, cinnamon, cardamom, safflower petals, cloves, red rose petals & green tea', dietary: 'veg' },
  { id: 'tb-3', categoryId: 'tea', name: 'Moroccan Mint / Chamomile Green Tea', price: '325', description: 'Spearmint & peppermint or chamomile buds & marigold petals with green tea', dietary: 'veg' },
  { id: 'tb-4', categoryId: 'tea', name: 'Darjeeling Black Tea — Orange Pekoe', price: '295', description: 'Well-balanced & rounded tea with floral notes and a fruity finish', dietary: 'veg' },
  { id: 'tb-5', categoryId: 'tea', name: "Imperial Earl's Grey / Lady Rose Tea", price: '295', description: 'Italian Bergamot oil or rose petals, jasmine & cardamom with black tea', dietary: 'veg' },
  { id: 'tb-6', categoryId: 'tea', name: 'Punjabi Masala Chai / Kolkata Street Chai', price: '325', description: 'Spiced CTC black tea with cardamom, ginger, cloves & safflower', dietary: 'veg' },
  { id: 'tb-7', categoryId: 'tea', name: 'Red Thunder Oolong', price: '340', description: 'Fruity, floral, sweet & smooth aromas of the autumn flush', dietary: 'veg' },
  { id: 'tb-8', categoryId: 'tea', name: 'Special Spring Moonlight White Tea', price: '350', description: 'Early-morning plucked leaves from the estates of Darjeeling', dietary: 'veg' },
  { id: 'tb-9', categoryId: 'tea', name: 'Be Calm / Be Relaxed Wellness Blends', price: '390 / 340', description: 'Butterfly blue pea flower, chamomile, tulsi, cinnamon & natural rose/vanilla', dietary: 'veg' },
  { id: 'tb-10', categoryId: 'tea', name: 'Iced Teas (Peach & Mint / Lemon & Tulsi / Apple & Cinnamon)', price: '320', description: 'Brewed house-chilled over ice', dietary: 'veg' },

  // --- KOMBUCHA, COOLERS & SMOOTHIES ---
  { id: 'ck-1', categoryId: 'coolers-kombucha', name: 'Atmosphere Kombucha (Kolala / Spicy Ginger / Lime / Elderflower / Blueberry Lavender / Raspberry Lemonade)', price: '295', description: '100% natural fermented tea-based sparkling probiotic blends', dietary: 'veg' },
  { id: 'ck-2', categoryId: 'coolers-kombucha', name: 'Passion Fruit / Cucumber & Mint / Spicy Pineapple Cooler', price: '370', description: 'Fresh fruit house coolers over crushed ice', dietary: 'veg' },
  { id: 'ck-3', categoryId: 'coolers-kombucha', name: 'Very Berry Breakfast Smoothie', price: '390', description: 'Yogurt, raspberry puree, unsweetened almond, cherries, honey, ginger & flaxseed', dietary: 'veg' },
  { id: 'ck-4', categoryId: 'coolers-kombucha', name: 'Date with Devil Shake', price: '390', description: 'Nutella brownie milkshake', dietary: 'veg' },

  // --- SIGNATURE COCKTAILS ---
  { id: 'bar-1', categoryId: 'cocktails', name: 'Tesu Sunshine', price: '795', description: 'Gin with orange juice, a hint of lemongrass & activated kaffir lime leaves', dietary: 'veg' },
  { id: 'bar-2', categoryId: 'cocktails', name: 'Espresso Martini', price: '795', description: 'A shaken mix of vodka, freshly brewed espresso & Kahlua', dietary: 'veg' },
  { id: 'bar-3', categoryId: 'cocktails', name: 'The Elder Tree', price: '850', description: 'Tequila, fresh green apple juice, elderflower, lime juice & tonic water', dietary: 'veg' },
  { id: 'bar-4', categoryId: 'cocktails', name: 'Tesu Julep', price: '795', description: 'Bourbon whiskey infused with popcorn, garnished with mint leaves & soda', dietary: 'veg' },
  { id: 'bar-5', categoryId: 'cocktails', name: 'Breakfast Bourbon', price: '820', description: 'Cornflakes-infused bourbon, caramel, lime, bitters, salt & egg white', dietary: 'egg' },
  { id: 'bar-6', categoryId: 'cocktails', name: 'Blue Pea Zest', price: '795', description: 'Gin, blue pea tea, basil leaf, sugar, lime juice with tonic water', dietary: 'veg' },
  { id: 'bar-7', categoryId: 'cocktails', name: 'Red Berry / White Melon Sangria', price: '795 / 3745', description: 'By the glass (₹795) or pitcher (₹3,745)', dietary: 'veg' },
];
