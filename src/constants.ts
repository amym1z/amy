export interface Product {
  id: string;
  name: string;
  flavor: string;
  description: string;
  color: string;
  accentColor: string;
  image: string;
  attributes: string[];
  vibe: string;
}

export const PEPSI_PRODUCTS: Product[] = [
  {
    id: 'pepsi-classic',
    name: 'Pepsi Classic',
    flavor: 'The Original Bold Taste',
    description: 'The iconic cola that started it all. Bold, refreshing, and unmistakably Pepsi.',
    color: '#005CB9',
    accentColor: '#E32934',
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&q=80&w=800',
    attributes: ['Original Flavor', 'Real Sugar', 'Caffeine'],
    vibe: 'Timeless Energy'
  },
  {
    id: 'pepsi-zero-sugar',
    name: 'Pepsi Zero Sugar',
    flavor: 'Maximum Taste, Zero Sugar',
    description: 'All the bold flavor you love, with zero sugar. The future of refreshment is here.',
    color: '#000000',
    accentColor: '#005CB9',
    image: 'https://images.unsplash.com/photo-1553456558-aff63285bdd1?auto=format&fit=crop&q=80&w=800',
    attributes: ['Zero Sugar', 'Bold Flavor', 'Zero Calories'],
    vibe: 'Electric Edge'
  },
  {
    id: 'pepsi-mango',
    name: 'Pepsi Mango',
    flavor: 'A Splash of Tropical',
    description: 'The perfect blend of classic Pepsi and sweet, juicy mango. A tropical twist on a legend.',
    color: '#FF8C00',
    accentColor: '#005CB9',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
    attributes: ['Mango Twist', 'Refreshing', 'Limited Edition'],
    vibe: 'Tropical Pulse'
  }
];
