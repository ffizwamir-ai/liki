import { Product, Order, CustomerReview } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Blossom Aura Pink Crystal Bracelet',
    description: 'A breathtaking handmade masterpiece composed of genuine pink rose quartz and Swarovski crystals. Represents love, peace, and soft elegance.',
    price: 2450,
    rating: 4.9,
    reviewsCount: 34,
    image: '/src/assets/images/pink_crystal_bracelet_1784099802415.jpg',
    category: 'Pink Crystal Collection',
    stock: 15,
    isBestSeller: true,
    isNewArrival: false,
    details: [
      'Handmade with genuine rose quartz beads',
      'Premium tarnish-resistant silver heart pendant',
      'High-durability elastic stretch cord (fits wrist sizes 6.0 to 7.0 inches)',
      'Beautiful silver-plated luxury spacer beads'
    ]
  },
  {
    id: 'p2',
    name: 'Ethereal Butterfly Charm Bracelet',
    description: 'Adorned with iridescent lavender beads and intricate filigree silver butterflies, this piece captures the spirit of flight and graceful transformation.',
    price: 2800,
    rating: 4.8,
    reviewsCount: 28,
    image: '/src/assets/images/butterfly_bracelet_1784099819870.jpg',
    category: 'Butterfly Collection',
    stock: 8,
    isBestSeller: true,
    isNewArrival: true,
    details: [
      'Intricate butterfly silver alloy charms with micro-carvings',
      'Iridescent light-catching lavender crystal beads',
      'Lobster clasp closure with 1.5 inch adjustable tail chain',
      'Designed and hand-assembled in Pakistan'
    ]
  },
  {
    id: 'p3',
    name: 'Cosmic Sparkle Star Charm Bracelet',
    description: 'A magical blend of deep purple amethyst beads, celestial star charms, and silver stardust accents. Inspired by Lahore’s magical night skies.',
    price: 2200,
    rating: 4.7,
    reviewsCount: 19,
    image: '/src/assets/images/star_bracelet_1784099832765.jpg',
    category: 'Star Charm Collection',
    stock: 22,
    isBestSeller: false,
    isNewArrival: true,
    details: [
      'Genuine polished deep purple amethyst beads',
      'Laser-cut celestial star charms',
      'Soft lavender jewelry silk cord accents',
      'Hypoallergenic and tarnish-resistant nickel-free material'
    ]
  },
  {
    id: 'p4',
    name: 'Majestic Ocean Pearl Bracelet',
    description: 'Lustrous, premium freshwater pearls paired with soft pink rose gold spacers. An iconic and timeless choice for standard elegant wear.',
    price: 3200,
    rating: 5.0,
    reviewsCount: 42,
    image: '/src/assets/images/pearl_bracelet_1784099851321.jpg',
    category: 'Pearl Collection',
    stock: 12,
    isBestSeller: true,
    isNewArrival: false,
    details: [
      'AAA grade selected freshwater pearls',
      '18k Rose Gold plated copper spacer rings',
      'Feminine scallop seashell centerpiece charm',
      'Delivered in the signature Luki Charms silk drawer box'
    ]
  },
  {
    id: 'p5',
    name: 'Pastel Dream Cute Handmade Bracelet',
    description: 'An adorable, playful handmade bracelet featuring colorful pastel clay beads and cute hand-painted daisy flower charms. Perfect for casual cute outfits.',
    price: 1650,
    rating: 4.6,
    reviewsCount: 15,
    image: '/src/assets/images/cute_bracelet_1784099867759.jpg',
    category: 'Handmade Cute Collection',
    stock: 30,
    isBestSeller: false,
    isNewArrival: false,
    details: [
      'Premium soft polymer clay beads in pastel shades',
      'Handmade acrylic daisy flower and heart charms',
      'Comfort-fit durable double-bound stretch line',
      'Vibrant yet soft colors that do not bleed'
    ]
  },
  {
    id: 'p6',
    name: 'Royal Serenade Premium Charm Bracelet',
    description: 'Our ultimate luxury bracelet compiled with premium silver heart, pavé crown, and royal star charms, showcasing maximum sparkle and luxury weight.',
    price: 3800,
    rating: 4.9,
    reviewsCount: 56,
    image: '/src/assets/images/premium_charm_bracelet_1784099884715.jpg',
    category: 'Premium Charm Collection',
    stock: 5,
    isBestSeller: true,
    isNewArrival: true,
    details: [
      'Heavy-gauge rhodium plated bracelet core with safety clasp',
      'Premium rhinestone pavé crown and royal heart lock',
      'Highly customizable—charms can be added or rearranged',
      'Includes certificate of authenticity from Luki Charms'
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'LC-9281',
    customerName: 'Ayesha Khan',
    customerEmail: 'ayesha.k@gmail.com',
    customerPhone: '03214567890',
    customerAddress: 'House 42-B, Phase 5, DHA',
    customerCity: 'Lahore',
    items: [
      { productId: 'p1', name: 'Blossom Aura Pink Crystal Bracelet', price: 2450, quantity: 1 },
      { productId: 'p4', name: 'Majestic Ocean Pearl Bracelet', price: 3200, quantity: 1 }
    ],
    totalAmount: 5650,
    status: 'Delivered',
    trackingNumber: 'LEO82739110PK',
    date: '2026-07-10'
  },
  {
    id: 'LC-9282',
    customerName: 'Zainab Ahmed',
    customerEmail: 'zainab.ahmed@yahoo.com',
    customerPhone: '03001234567',
    customerAddress: 'Apartment 404, Creek Heights, Clifton',
    customerCity: 'Karachi',
    items: [
      { productId: 'p2', name: 'Ethereal Butterfly Charm Bracelet', price: 2800, quantity: 2 }
    ],
    totalAmount: 5600,
    status: 'Shipped',
    trackingNumber: 'LEO82739111PK',
    date: '2026-07-13'
  },
  {
    id: 'LC-9283',
    customerName: 'Sania Malik',
    customerEmail: 'sania.m@hotmail.com',
    customerPhone: '03339876543',
    customerAddress: 'Sector G-11/3, Street 15, House 291',
    customerCity: 'Islamabad',
    items: [
      { productId: 'p3', name: 'Cosmic Sparkle Star Charm Bracelet', price: 2200, quantity: 1 },
      { productId: 'p5', name: 'Pastel Dream Cute Handmade Bracelet', price: 1650, quantity: 1 }
    ],
    totalAmount: 3850,
    status: 'Pending',
    trackingNumber: 'LEO82739112PK',
    date: '2026-07-14'
  },
  {
    id: 'LC-9284',
    customerName: 'Mariam Fatima',
    customerEmail: 'mariam.f@gmail.com',
    customerPhone: '03125556677',
    customerAddress: 'Bosan Road, Officers Colony, Phase 1',
    customerCity: 'Multan',
    items: [
      { productId: 'p6', name: 'Royal Serenade Premium Charm Bracelet', price: 3800, quantity: 1 }
    ],
    totalAmount: 3800,
    status: 'Pending',
    trackingNumber: 'LEO82739113PK',
    date: '2026-07-15'
  }
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'r1',
    reviewerName: 'Saira Shah',
    rating: 5,
    comment: 'The Blossom Aura bracelet is absolutely beautiful! It shines so nicely in the sun, and the rose quartz feels genuine and cool. Packaging was extremely premium with a sweet note. Highly recommended in Karachi!',
    date: '2026-07-08',
    productId: 'p1',
    approved: true
  },
  {
    id: 'r2',
    reviewerName: 'Hina Jamil',
    rating: 5,
    comment: 'I ordered the Majestic Ocean Pearl bracelet and it exceeded my expectations! Real pearls at this price point is amazing. Delivery was very fast to Islamabad, only took 2 days. Will buy again!',
    date: '2026-07-11',
    productId: 'p4',
    approved: true
  },
  {
    id: 'r3',
    reviewerName: 'Fatima Malik',
    rating: 4,
    comment: 'So cute! Got the butterfly bracelet and it goes perfectly with all my outfits. Deducted one star because shipping took 4 days due to heavy rain in Lahore, but the product is 10/10.',
    date: '2026-07-12',
    productId: 'p2',
    approved: true
  }
];

export const ALL_CATEGORIES = [
  'All',
  'Pink Crystal Collection',
  'Butterfly Collection',
  'Star Charm Collection',
  'Pearl Collection',
  'Handmade Cute Collection',
  'Premium Charm Collection'
];

export const PAKISTAN_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Sargodha',
  'Abbottabad'
];
