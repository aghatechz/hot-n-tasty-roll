import { Item, Branch } from '@/types'

export const locationsList = [
  'Akhtar Colony',
  'Akramabad',
  'DHA Phase 6',
  'Clifton',
  'Gulshan-e-Iqbal',
  'PECHS Block 2',
  'North Nazimabad',
  'Bahria Town Karachi'
]

export const branches: Branch[] = [
  { id: '1', name: 'Akhtar Colony', address: 'Main Commercial Area, Akhtar Colony, Karachi', isOpen: true },
  { id: '2', name: 'Akramabad', address: 'Main Road, Akramabad, Karachi', isOpen: true },
  { id: '3', name: 'DHA Phase 6', address: 'Khayaban-e-Seher, DHA Phase 6, Karachi', isOpen: true },
  { id: '4', name: 'Clifton', address: 'Block 4, Clifton, Karachi', isOpen: true },
  { id: '5', name: 'Gulshan-e-Iqbal', address: 'Block 13-D, Gulshan-e-Iqbal, Karachi', isOpen: true }
]

export const categories = [
  'Starters',
  'Chef Special',
  'Rice',
  'Barbecue',
  'Barbecue Speciality',
  'Karahi & Handi',
  'Breads',
  'Dessert',
  'Tea',
  'Mocktails',
  'Drinks'
]

export const items: Item[] = [
  // Starters
  {
    id: 's1',
    name: 'Desi Chicken Yakhni Soup',
    price: 350,
    priceFormatted: 'Rs. 350',
    category: 'Starters',
    description: 'Rich organic chicken broth infused with black pepper, crushed ginger, and herbs.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 's2',
    name: 'Peshawari Chana Chaat',
    price: 299,
    priceFormatted: 'Rs. 299',
    category: 'Starters',
    description: 'Tangy chickpea chaat tossed with fresh onions, mint chutney, and pomegranate seeds.',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80'
  },

  // Chef Special
  {
    id: 'cs1',
    name: 'Special Pathan Mutton Ribs',
    price: 2499,
    priceFormatted: 'Rs. 2,499',
    category: 'Chef Special',
    description: 'Slow-roasted succulent mutton ribs glazed with aromatic heritage spices.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'cs2',
    name: 'Royal Mutton Shinwari Karahi',
    price: 2199,
    priceFormatted: 'Rs. 2,199',
    category: 'Chef Special',
    description: 'Authentic Pashtun style fresh mutton cooked in its own fat with coarse black pepper and rock salt.',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },

  // Rice
  {
    id: 'r1',
    name: 'Special Chicken Biryani',
    price: 499,
    priceFormatted: 'Rs. 499',
    category: 'Rice',
    description: 'Fragrant basmati rice layered with tender spiced chicken, saffron, potatoes, and caramelised onions.',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'r2',
    name: 'Peshawari Kabuli Pulao',
    price: 899,
    priceFormatted: 'Rs. 899',
    category: 'Rice',
    description: 'Aromatic long-grain rice cooked in savory mutton stock topped with sweet carrots and fried raisins.',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },

  // Barbecue
  {
    id: 'b1',
    name: 'Peshawari Chapli Kebab',
    price: 699,
    priceFormatted: 'Rs. 699',
    category: 'Barbecue',
    description: 'Traditional Pashtun minced meat patty seasoned with crushed pomegranate seeds, coriander, and fresh herbs.',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isSpicy: true
  },
  {
    id: 'b2',
    name: 'Chicken Seekh Kebab',
    price: 749,
    priceFormatted: 'Rs. 749',
    category: 'Barbecue',
    description: 'Flame-grilled skewered minced chicken blended with green herbs, garlic, and freshly ground spices.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'b3',
    name: 'Beef Seekh Kebab',
    price: 799,
    priceFormatted: 'Rs. 799',
    category: 'Barbecue',
    description: 'Juicy charcoal-grilled beef skewers spiced with red chilli flakes, cumin, and papaya marinade.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
  },

  // Barbecue Speciality
  {
    id: 'bs1',
    name: 'Chicken Malai Boti',
    price: 899,
    priceFormatted: 'Rs. 899',
    category: 'Barbecue Speciality',
    description: 'Melt-in-your-mouth boneless chicken marinated in cream, cheese, cardamom, and green chillies grilled over coals.',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'bs2',
    name: 'Reshmi Chicken Kebab',
    price: 849,
    priceFormatted: 'Rs. 849',
    category: 'Barbecue Speciality',
    description: 'Silky smooth chicken mince kebabs marinated in cashew paste and butter, grilled to perfection.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
  },

  // Karahi & Handi
  {
    id: 'k1',
    name: 'Special Chicken Karahi',
    price: 1299,
    priceFormatted: 'Rs. 1,299',
    category: 'Karahi & Handi',
    description: 'Tender chicken cooked in fresh tomatoes, green chillies, ginger, and authentic Pathan spices in a traditional iron karahi.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isSpicy: true
  },
  {
    id: 'k3',
    name: 'Chicken White Handi',
    price: 1399,
    priceFormatted: 'Rs. 1,399',
    category: 'Karahi & Handi',
    description: 'Boneless chicken cubes cooked in a rich, creamy cashew and yoghurt gravy infused with white pepper and coriander.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'k4',
    name: 'Mutton Makhni Handi',
    price: 2199,
    priceFormatted: 'Rs. 2,199',
    category: 'Karahi & Handi',
    description: 'Boneless mutton cooked slowly in pure Desi butter, cream, and aromatic ground spices in a clay handi.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80'
  },

  // Breads
  {
    id: 'n1',
    name: 'Special Roghani Naan',
    price: 120,
    priceFormatted: 'Rs. 120',
    category: 'Breads',
    description: 'Fluffy tandoori flatbread brushed with milk, sesame seeds, and melted butter.',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'n2',
    name: 'Garlic Butter Naan',
    price: 150,
    priceFormatted: 'Rs. 150',
    category: 'Breads',
    description: 'Fresh tandoori naan infused with minced garlic and brushed with clarified butter.',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80'
  },

  // Dessert
  {
    id: 'ds1',
    name: 'Zafrani Shahi Kheer',
    price: 350,
    priceFormatted: 'Rs. 350',
    category: 'Dessert',
    description: 'Slow cooked rice pudding infused with saffron, cardamom, and chopped almonds in a clay bowl.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'ds2',
    name: 'Hot Gulab Jamun (2 Pcs)',
    price: 250,
    priceFormatted: 'Rs. 250',
    category: 'Dessert',
    description: 'Golden fried milk-solid dumplings soaked in rose and cardamom scented sugar syrup.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80'
  },

  // Tea
  {
    id: 'd1',
    name: 'Peshawari Doodh Patti Chai',
    price: 180,
    priceFormatted: 'Rs. 180',
    category: 'Tea',
    description: 'Slow-simmered strong black tea brewed entirely in fresh whole milk with green cardamom.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 't2',
    name: 'Peshawari Green Tea / Kahwa',
    price: 120,
    priceFormatted: 'Rs. 120',
    category: 'Tea',
    description: 'Traditional Pashtun green tea brewed with cardamom, mint leaves, and saffron.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80'
  },

  // Mocktails
  {
    id: 'm1',
    name: 'Mint Lemonade Fizz',
    price: 280,
    priceFormatted: 'Rs. 280',
    category: 'Mocktails',
    description: 'Refreshing blended fresh mint leaves, lemon juice, black salt, and sparkling soda.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'm2',
    name: 'Peach Passion Mocktail',
    price: 320,
    priceFormatted: 'Rs. 320',
    category: 'Mocktails',
    description: 'Sweet peach puree crushed with crushed ice, lime, and sprite.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },

  // Drinks
  {
    id: 'd2',
    name: 'Sweet Saffron Lassi',
    price: 220,
    priceFormatted: 'Rs. 220',
    category: 'Drinks',
    description: 'Traditional thick churned yoghurt drink sweetened with saffron and topped with fresh cream.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'd3',
    name: 'Cold Drink (Can 345ml)',
    price: 120,
    priceFormatted: 'Rs. 120',
    category: 'Drinks',
    description: 'Chilled Pakola, Pepsi, 7up, or Marinda.',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80'
  }
]

export const sectionItems: Record<string, Item[]> = {
  All: items,
  Starters: items.filter((i) => i.category === 'Starters'),
  'Chef Special': items.filter((i) => i.category === 'Chef Special'),
  Rice: items.filter((i) => i.category === 'Rice'),
  Barbecue: items.filter((i) => i.category === 'Barbecue'),
  'Barbecue Speciality': items.filter((i) => i.category === 'Barbecue Speciality'),
  'Karahi & Handi': items.filter((i) => i.category === 'Karahi & Handi'),
  Breads: items.filter((i) => i.category === 'Breads'),
  Dessert: items.filter((i) => i.category === 'Dessert'),
  Tea: items.filter((i) => i.category === 'Tea'),
  Mocktails: items.filter((i) => i.category === 'Mocktails'),
  Drinks: items.filter((i) => i.category === 'Drinks')
}
