import { Item, Branch } from '@/types'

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

export const locationsList = [
  'Akhtar Colony, Karachi',
  'DHA Phase 1, Karachi',
  'DHA Phase 5, Karachi',
  'DHA Phase 6, Karachi',
  'Clifton Block 4, Karachi',
  'Gulshan-e-Iqbal, Karachi',
  'PECHS Block 6, Karachi'
]

export const items: Item[] = [
  // STARTERS
  {
    id: 's1',
    name: 'Desi Chicken Yakhni Soup',
    description: 'Rich organic chicken broth infused with black pepper, crushed ginger, and herbs.',
    price: 350,
    priceFormatted: 'Rs. 350',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 's2',
    name: 'Peshawari Chana Chaat',
    description: 'Tangy chickpea chaat tossed with fresh onions, mint chutney, and pomegranate seeds.',
    price: 299,
    priceFormatted: 'Rs. 299',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'
  },

  // CHEF SPECIAL
  {
    id: 'cs1',
    name: 'Special Zaffron Mutton Ribs',
    description: 'Succulent mutton ribs slow-roasted over embers and finished with signature Zaffron spices.',
    price: 2850,
    priceFormatted: 'Rs. 2,850',
    category: 'Chef Special',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'cs2',
    name: 'Mutton Shinwari Karahi',
    description: 'Prepared strictly in organic mutton fat with fresh tomatoes, green chilies, and black pepper.',
    price: 2450,
    priceFormatted: 'Rs. 2,450',
    category: 'Chef Special',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isSpicy: true
  },

  // RICE
  {
    id: 'r1',
    name: 'Special Chicken Biryani',
    description: 'Fragrant basmati rice layered with spiced chicken, zafran, and aromatic spices.',
    price: 490,
    priceFormatted: 'Rs. 490',
    category: 'Rice',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'r2',
    name: 'Peshawari Kabuli Pulao',
    description: 'Traditional Pashtun pulao topped with sweet caramelized carrots, raisins, and juicy meat.',
    price: 890,
    priceFormatted: 'Rs. 890',
    category: 'Rice',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },

  // BARBECUE
  {
    id: 'bbq1',
    name: 'Peshawari Chapli Kebab',
    description: 'Authentic fried beef mince kebab seasoned with pomegranate seeds and crushed spices.',
    price: 650,
    priceFormatted: 'Rs. 650',
    category: 'Barbecue',
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isSpicy: true
  },
  {
    id: 'bbq2',
    name: 'Chicken Seekh Kebab (4 Pcs)',
    description: 'Minced chicken kebabs seasoned with green chilies, coriander, and coal-smoke flavor.',
    price: 780,
    priceFormatted: 'Rs. 780',
    category: 'Barbecue',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bbq3',
    name: 'Beef Seekh Kebab (4 Pcs)',
    description: 'Juicy beef seekh kebabs grilled over charcoal skewers.',
    price: 890,
    priceFormatted: 'Rs. 890',
    category: 'Barbecue',
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80'
  },

  // BARBECUE SPECIALITY
  {
    id: 'bbqs1',
    name: 'Chicken Malai Boti (12 Pcs)',
    description: 'Melt-in-your-mouth boneless chicken marinated in cream, white pepper, and green cardamom.',
    price: 1150,
    priceFormatted: 'Rs. 1,150',
    category: 'Barbecue Speciality',
    image: 'https://images.unsplash.com/photo-1610057099443-f63a1586a117?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'bbqs2',
    name: 'Reshmi Kebab Special',
    description: 'Silky smooth chicken minced kebabs roasted over slow burning coals.',
    price: 920,
    priceFormatted: 'Rs. 920',
    category: 'Barbecue Speciality',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80'
  },

  // KARAHI & HANDI
  {
    id: 'kh1',
    name: 'Special Chicken Karahi (Full)',
    description: 'Fresh chicken cooked in heavy iron wok with fresh tomatoes, ginger, and green chilies.',
    price: 1450,
    priceFormatted: 'Rs. 1,450',
    category: 'Karahi & Handi',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'kh2',
    name: 'Zaffron White Handi',
    description: 'Boneless chicken cooked in rich cashew and cream gravy with subtle spices.',
    price: 1350,
    priceFormatted: 'Rs. 1,350',
    category: 'Karahi & Handi',
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kh3',
    name: 'Chicken Makhni Handi',
    description: 'Creamy butter chicken handi garnished with ginger julienne and fresh cilantro.',
    price: 1390,
    priceFormatted: 'Rs. 1,390',
    category: 'Karahi & Handi',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80'
  },

  // BREADS
  {
    id: 'b1',
    name: 'Special Roghani Naan',
    description: 'Soft tandoori naan brushed with pure butter, sesame seeds, and saffron glaze.',
    price: 90,
    priceFormatted: 'Rs. 90',
    category: 'Breads',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'b2',
    name: 'Garlic Butter Naan',
    description: 'Tandoori naan topped with roasted garlic and fresh coriander.',
    price: 110,
    priceFormatted: 'Rs. 110',
    category: 'Breads',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80'
  },

  // DESSERT
  {
    id: 'd1',
    name: 'Zafrani Shahi Kheer',
    description: 'Traditional slow-cooked rice pudding infused with saffron, cardamom, and silver leaf.',
    price: 320,
    priceFormatted: 'Rs. 320',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'd2',
    name: 'Gulab Jamun (2 Pcs)',
    description: 'Hot milk-solid dumplings soaked in rose water sugar syrup.',
    price: 220,
    priceFormatted: 'Rs. 220',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1605197586548-0de1b9e0757a?auto=format&fit=crop&w=800&q=80'
  },

  // TEA
  {
    id: 't1',
    name: 'Peshawari Doodh Patti Chai',
    description: 'Strong cardamom milk tea brewed over slow flame.',
    price: 150,
    priceFormatted: 'Rs. 150',
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 't2',
    name: 'Green Tea / Kahwa',
    description: 'Traditional Pashtun green tea infused with cardamom and saffron.',
    price: 120,
    priceFormatted: 'Rs. 120',
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80'
  },

  // MOCKTAILS
  {
    id: 'm1',
    name: 'Mint Lemonade Fizz',
    description: 'Fresh mint leaves blended with lemon juice, black salt, and sparkling soda.',
    price: 380,
    priceFormatted: 'Rs. 380',
    category: 'Mocktails',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },

  // DRINKS
  {
    id: 'dr1',
    name: 'Sweet Saffron Lassi',
    description: 'Traditional chilled yogurt drink blended with saffron and crushed pistachios.',
    price: 280,
    priceFormatted: 'Rs. 280',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'dr2',
    name: 'Cold Drink (Can 345ml)',
    description: 'Chilled Pakola, Pepsi, 7up, or Marinda.',
    price: 120,
    priceFormatted: 'Rs. 120',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80'
  }
]

export const sectionItems: Record<string, Item[]> = categories.reduce((acc, cat) => {
  acc[cat] = items.filter((item) => item.category === cat)
  return acc
}, {} as Record<string, Item[]>)

export const branches: Branch[] = [
  {
    id: 'b1',
    name: 'Zaffron Restaurant Akhtar Colony',
    address: 'Akhtar Colony, DHA Phase 1, Karachi',
    isOpen: true
  },
  {
    id: 'b2',
    name: 'Zaffron Clifton',
    address: 'Block 4, Clifton, Karachi',
    isOpen: true
  }
]
