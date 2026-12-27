export const categories = [
  { name: 'All Products' },
  { name: 'Wigs' },
  { name: 'Lace Front' },
  { name: 'Closure Wigs' },
  { name: 'Bob Wigs' },
  { name: 'Curly Wigs' },
  { name: 'Straight Wigs' },
  { name: 'Braided Wigs' },
  { name: 'Human Hair' },
  { name: 'Synthetic' },
  { name: 'Hair Extensions' },
]

export const products = [
  {
    id: 1,
    supabaseId:'42d09126-8fff-4754-98ba-5e06dc3f9cf7',
    name: 'Body Wave Lace Front Wig',
    categories: ['Wigs', 'Lace Front', 'Human Hair'],
    price: 850,
    rating: '4.9',
    reviews: 128,
    badge: 'Bestseller',
    image: 'photo-1539701938214-0d9736e1c16b',
    imagePosition: 'center 62%',
  },
  {
    id: 2,
    name: 'Silk Press Bob Wig (12")',
    categories: ['Wigs', 'Bob Wigs', 'Straight Wigs', 'Synthetic'],
    price: 450,
    rating: '4.8',
    reviews: 67,
    badge: 'New',
    image: 'photo-1524504388940-b1c1722653e1',
    imagePosition: 'center 32%',
  },
  {
    id: 3,
    name: 'Curly Closure Wig (18")',
    categories: ['Wigs', 'Closure Wigs', 'Curly Wigs', 'Human Hair'],
    price: 780,
    rating: '4.8',
    reviews: 93,
    badge: '',
    image: 'photo-1649312555826-e42566d05d15',
    imagePosition: 'center 36%',
  },
  {
    id: 4,
    name: 'Knotless Braid Wig',
    categories: ['Wigs', 'Braided Wigs', 'Synthetic'],
    price: 680,
    rating: '4.7',
    reviews: 56,
    badge: '',
    image: 'photo-1531123897727-8f129e1688ce',
    imagePosition: 'center 30%',
  },
  {
    id: 5,
    name: 'Pony & Braiding Hair Extensions',
    categories: ['Hair Extensions'],
    price: 320,
    rating: '4.9',
    reviews: 42,
    badge: 'Popular',
    image: 'photo-1539701938214-0d9736e1c16b',
    imagePosition: 'center 62%',
  },
]

export const productHighlights = [
  {
    icon: 'wig',
    title: 'Premium Quality Wigs',
    description: 'For every look, every occasion.',
    category: 'Wigs',
  },
  {
    icon: 'braid',
    title: 'Hair Extensions',
    description: 'For braiding & pony installations.',
    note: 'Longer, fuller, more versatile styles.',
    category: 'Hair Extensions',
  },
]

export const benefits = [
  { icon: 'gift', title: 'Luxurious Packaging' },
  { icon: 'shield', title: 'Excellent Customer Service' },
  { icon: 'bag', title: 'A Better Shopping Experience' },
]
