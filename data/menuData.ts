import { Item, Branch, ItemVariant } from '@/types'

const IMG = {
  roll: '/menu/roll.jpg',
  jumboRoll: '/menu/jumbo-roll.jpg',
  kababRoll: '/menu/kabab-roll.jpg',
  bbqTikka: '/menu/chicken-tikka.jpg',
  bbqBoti: '/menu/platter.jpg',
  bbqKabab: '/menu/bbq-kabab.jpg',
  broast: '/menu/broast.jpg',
  wings: '/menu/wings.jpg',
  burger: '/menu/burger.jpg',
  zinger: '/menu/zinger.jpg',
  subBurger: '/menu/sub-burger.jpg',
  sandwich: '/menu/sandwich.jpg',
  pizza: '/menu/pizza.jpg',
  karahi: '/menu/chicken-karahi.jpg',
  handi: '/menu/white-karahi-handi.jpg',
  fries: '/menu/fries.jpg',
  pasta: '/menu/pasta.jpg',
  chineseRice: '/menu/chinese-rice.jpg',
  chowmein: '/menu/chowmein.jpg',
  soup: '/menu/soup.jpg',
  hotSoup: '/menu/hot-soup.jpg',
  drink: '/menu/drink.jpg',
  paratha: '/menu/paratha.jpg',
  deal: '/menu/deal.jpg',
  wingsCombo: '/menu/wings-combo.jpg',
  platter: '/menu/platter.jpg'
}

const PIZZA_VARIANTS: ItemVariant[] = [
  { label: 'Small', price: 370 },
  { label: 'Medium', price: 750 },
  { label: 'Large', price: 1100 },
  { label: 'Jumbo', price: 1500 }
]

const TOPPING_VARIANTS: ItemVariant[] = [
  { label: 'Small', price: 80 },
  { label: 'Medium', price: 130 },
  { label: 'Large', price: 160 },
  { label: 'Jumbo', price: 200 }
]

const makeItem = (
  id: string,
  name: string,
  price: number,
  category: string,
  description: string,
  image: string,
  opts?: { isPopular?: boolean; isSpicy?: boolean; variants?: ItemVariant[]; priceLabel?: string }
): Item => ({
  id,
  name,
  price,
  priceFormatted: opts?.priceLabel
    ? opts.priceLabel
    : opts?.variants
      ? `Rs. ${opts.variants[0].price.toLocaleString()} – ${opts.variants[opts.variants.length - 1].price.toLocaleString()}`
      : price > 0
        ? `Rs. ${price.toLocaleString()}`
        : 'Price on Call',
  category,
  description,
  image,
  isPopular: opts?.isPopular,
  isSpicy: opts?.isSpicy,
  variants: opts?.variants
})

export const categories = [
  'Discounted Deals',
  'Family Deals & Platters',
  'Special Crispy Jumbo Roll',
  'Chicken Roll',
  'Chicken Malai Boti Roll',
  'Chicken Reshmi Kabab Roll',
  'Beef Boti Roll',
  'Beef Kabab Rolls',
  'Bar B.Q',
  'Chicken Broast',
  'Wings',
  'Chicken Burger',
  'Zinger Burger',
  'Hot N Tasty Special Sub Burger',
  'Beef Burgers',
  'Sandwiches',
  'Pizza Flavours',
  'Karahi',
  'Handi',
  'French Fries',
  'Pasta',
  'Chinese',
  'Soup',
  'Drinks',
  'Extra'
]

export const locationsList = [
  'Malir 15, Muhabbat Nagar, Karachi',
  'Malir Halt, Karachi',
  'Model Colony, Malir, Karachi',
  'Saudabad, Malir, Karachi',
  'Jafar-e-Tayyar, Malir, Karachi',
  'Kala Board, Malir, Karachi',
  'Malir Cantt Gate, Karachi',
  'Shah Faisal Colony, Karachi'
]

export const items: Item[] = [
  // DISCOUNTED DEALS (01 - 26)
  makeItem('d01', 'Deal 01', 650, 'Discounted Deals', '1 King Zinger Burger, 1 Mayo Roll, Fries, Coleslaw.', '/menu/deal-01.png', { isPopular: true }),
  makeItem('d02', 'Deal 02', 710, 'Discounted Deals', '1 Beef Burger, 1 Chicken Broast (Leg), Fries, Coleslaw.', '/menu/deal-02.png', { isPopular: true }),
  makeItem('d03', 'Deal 03', 660, 'Discounted Deals', '1 Crispy Broast Leg (Qtr), 1 Chicken Garlic Roll, Fries, Coleslaw.', '/menu/deal-03.png', { isPopular: true }),
  makeItem('d04', 'Deal 04', 800, 'Discounted Deals', '1 Chicken Big Burger, 1 Chicken Behari Tikka Leg, Fries, Coleslaw.', '/menu/deal-04.png'),
  makeItem('d05', 'Deal 05', 950, 'Discounted Deals', '1 Mega Zinger Burger, 1 Chicken Malai Mayo Roll, Fries, Coleslaw.', '/menu/deal-05.png', { isPopular: true }),
  makeItem('d06', 'Deal 06', 620, 'Discounted Deals', '1 King Size Zinger Burger, 1 Half Club Sandwich, Fries, Coleslaw.', '/menu/deal-06.png'),
  makeItem('d07', 'Deal 07', 700, 'Discounted Deals', '1 Qtr. Broast Leg, 1 Half Club Sandwich, Fries, Coleslaw.', '/menu/deal-07.png'),
  makeItem('d08', 'Deal 08', 500, 'Discounted Deals', '1 Beef Burger, 1 Chicken Roll, Fries, Coleslaw.', '/menu/deal-08.png'),
  makeItem('d09', 'Deal 09', 580, 'Discounted Deals', '1 Junior Zinger Burger, 1 Chicken Chatni Roll, Fries, Coleslaw.', '/menu/deal-09.png'),
  makeItem('d10', 'Deal 10', 850, 'Discounted Deals', '1 King Size Zinger Burger, 1 Qtr. Broast Leg, Fries, Coleslaw.', '/menu/deal-10.png'),
  makeItem('d11', 'Deal 11', 500, 'Discounted Deals', '1 Chicken Burger, 1 Beef Boti Roll, Fries, Coleslaw.', '/menu/deal-11.png'),
  makeItem('d12', 'Deal 12 (Roll Party)', 1900, 'Discounted Deals', '4 Chicken Roll, 3 Beef Roll, 2 Mayo Roll.', '/menu/deal-12.webp', { isPopular: true }),
  makeItem('d13', 'Deal 13', 840, 'Discounted Deals', '1 Beef Boti Plate, 1 Beef Roll, 1 Small Paratha, Chatni, Salad.', '/menu/deal-13.webp'),
  makeItem('d14', 'Deal 14', 1060, 'Discounted Deals', '1 Plate Beef Boti, 1 Plate Beef Kabab, 2 Small Paratha, Chatni, Salad.', '/menu/deal-14.png'),
  makeItem('d15', 'Deal 15', 1330, 'Discounted Deals', '2 Chicken Tikka Leg, 2 Small Paratha, 2 Chicken Mayo Roll, Raita, Salad.', '/menu/deal-15.png'),
  makeItem('d16', 'Deal 16', 610, 'Discounted Deals', '1 Chicken Tikka (Leg), 1 Small Paratha, 1 Beef Roll, Raita, Salad.', '/menu/deal-16.png'),
  makeItem('d17', 'Deal 17', 1050, 'Discounted Deals', '1 Plate Reshmi Kabab, 1 Plate Malai Boti, 2 Small Paratha, Chatni, Raita.', '/menu/deal-17.png'),
  makeItem('d18', 'Deal 18', 730, 'Discounted Deals', '1 Plate Chicken Boti, 1 Chicken Mayo Roll, 1 Small Paratha, Salad, Raita.', '/menu/deal-18.png'),
  makeItem('d19', 'Deal 19', 730, 'Discounted Deals', '1 Plate Reshmi Kabab, 1 Small Paratha, 1 Mayo Roll, Raita, Salad.', '/menu/deal-19.png'),
  makeItem('d20', 'Deal 20', 450, 'Discounted Deals', '1 Small Pizza, 1 Cold Drink 300ml.', '/menu/deal-20.png'),
  makeItem('d21', 'Deal 21', 830, 'Discounted Deals', '1 Regular Pizza, 1 Cold Drink 500ml.', '/menu/deal-21.png'),
  makeItem('d22', 'Deal 22', 1300, 'Discounted Deals', '1 Large Pizza, 1 Cold Drink 1.5 Ltr.', '/menu/deal-22.png', { isPopular: true }),
  makeItem('d23', 'Deal 23', 1650, 'Discounted Deals', '1 Jumbo Pizza, 1 Cold Drink 1.5 Ltr.', '/menu/deal-23.webp'),
  makeItem('d24', 'Deal 24', 670, 'Discounted Deals', '1 BBQ Sandwich, 1 Chicken Juicy Roll, Fries, Coleslaw.', '/menu/deal-24.png'),
  makeItem('d25', 'Deal 25', 630, 'Discounted Deals', '1 Club Sandwich, 1 Mayo Roll, Fries, Coleslaw.', '/menu/deal-25.png'),
  makeItem('d26', 'Deal 26', 820, 'Discounted Deals', '1 Club Sandwich, 1 Zinger Burger, Fries, Coleslaw.', '/menu/deal-26.png'),

  // FAMILY DEALS & PLATTERS
  makeItem('fd01', 'Family Deal 01 (BBQ)', 2750, 'Family Deals & Platters', '1 Malai Boti Plate, 1 Beef Boti Plate, 1 Reshmi Kabab Plate, 1 Seekh Kabab Plate, 1 Behari Tikka Plate, 10 Small Paratha, 1 Cold Drink 1.5 Ltr.', '/menu/family-deal-01.png', { isPopular: true }),
  makeItem('fd02', 'Family Deal 02', 2600, 'Family Deals & Platters', '2 Zinger Burgers, 2 Qtr. Leg Broast, 2 Tikka Leg, 2 Small Paratha, 1 Cold Drink 1.5 Ltr., Raita + Salad.', '/menu/family-deal-02.webp', { isPopular: true }),
  makeItem('fd03', 'Special BBQ Platter', 2350, 'Family Deals & Platters', '1 Seekh Malai Boti, 1 Seekh Makhmalai Kabab, 1 Seekh Reshmi Kabab, 1 Seekh Beef Boti, 1 Seekh Kabab, 1 Tikka Leg Pcs, 10 Small Paratha, 1 Cold Drink 1.5 Ltr.', '/menu/family-deal-03.png', { isPopular: true }),

  // SPECIAL CRISPY JUMBO ROLL
  makeItem('jr1', 'Shapatar Special Jumbo Roll', 750, 'Special Crispy Jumbo Roll', 'Signature loaded jumbo crispy roll packed with smoky fillings & special sauces.', '/menu/shapatar-special-jumbo-roll.png', { isPopular: true }),
  makeItem('jr2', 'Crispy Spicy Jumbo Roll', 450, 'Special Crispy Jumbo Roll', 'Extra crispy jumbo roll tossed with fiery masala & house sauces.', '/menu/crispy-spicy-jumbo-roll.png', { isSpicy: true }),
  makeItem('jr3', 'Crispy Spicy Jumbo Roll Cheese', 500, 'Special Crispy Jumbo Roll', 'Crispy spicy jumbo roll layered with melted cheese.', '/menu/crispy-spicy-jumbo-roll-cheese.png', { isSpicy: true }),
  makeItem('jr4', 'Crispy Jumbo Chatpata Roll', 500, 'Special Crispy Jumbo Roll', 'Tangy & zesty chatpata crispy jumbo roll.', '/menu/crispy-jumbo-chatpata-roll.png', { isSpicy: true }),
  makeItem('jr5', 'Small Crispy Roll', 300, 'Special Crispy Jumbo Roll', 'Crunchy bite-sized crispy paratha roll.', '/menu/small-crispy-roll.png'),

  // CHICKEN ROLL
  makeItem('cr1', 'Chicken Chatni Roll', 220, 'Chicken Roll', 'Charcoal-grilled chicken boti wrapped in fresh paratha with green mint chatni.', '/menu/chicken-chatni-roll.png', { isPopular: true }),
  makeItem('cr2', 'Chicken Mayo Garlic Roll', 250, 'Chicken Roll', 'Juicy chicken tikka wrapped with creamy garlic mayo sauce.', '/menu/chicken-mayo-garlic-roll.png', { isPopular: true }),
  makeItem('cr3', 'Chicken Cheese Roll', 280, 'Chicken Roll', 'Smoky chicken roll topped with rich melted cheese.', '/menu/chicken-cheese-roll.png'),
  makeItem('cr4', 'Chicken Behari Chatni Roll', 240, 'Chicken Roll', 'Tender Behari-spiced chicken with zesty green chatni.', '/menu/chicken-behari-chatni-roll.png', { isSpicy: true }),
  makeItem('cr5', 'Chicken Behari Cheese Roll', 300, 'Chicken Roll', 'Spicy Behari chicken balanced with melted cheese.', IMG.roll, { isSpicy: true }),
  makeItem('cr6', 'Chicken Juicy Mayo Roll', 250, 'Chicken Roll', 'Extra juicy chicken roll loaded with signature mayo.', '/menu/chicken-juicy-mayo-roll.png'),
  makeItem('cr7', 'Chicken Chatpata Roll', 250, 'Chicken Roll', 'Tangy masala chicken roll with fresh onions & chutney.', '/menu/chicken-chatpata-roll.png', { isSpicy: true }),
  makeItem('cr8', 'Chicken Spicy Roll', 270, 'Chicken Roll', 'Fiery spiced chicken paratha roll for spice lovers.', '/menu/chicken-spicy-roll.png', { isSpicy: true }),

  // CHICKEN MALAI BOTI ROLL
  makeItem('mbr1', 'Chicken Malai Chatni Roll', 250, 'Chicken Malai Boti Roll', 'Creamy malai boti wrapped in flaky paratha with mint chatni.', '/menu/chicken-malai-chatni-roll.png'),
  makeItem('mbr2', 'Chicken Malai Garlic Roll', 280, 'Chicken Malai Boti Roll', 'Creamy malai boti finished with garlic mayo sauce.', '/menu/chicken-malai-garlic-roll.png', { isPopular: true }),
  makeItem('mbr3', 'Chicken Malai Mayo Cheese Roll', 320, 'Chicken Malai Boti Roll', 'Rich malai boti with creamy mayo & melted cheese.', '/menu/chicken-malai-mayo-cheese-roll.png', { isPopular: true }),
  makeItem('mbr4', 'Chicken Malai Behari Roll', 270, 'Chicken Malai Boti Roll', 'Fusion of tender malai boti & smoky Behari spices.', '/menu/chicken-malai-behari-roll.png'),
  makeItem('mbr5', 'Chicken Juicy Malai Roll', 280, 'Chicken Malai Boti Roll', 'Extra saucy & succulent chicken malai boti roll.', '/menu/chicken-juicy-malai-roll.png'),
  makeItem('mbr6', 'Chicken Malai Chatpata Roll', 260, 'Chicken Malai Boti Roll', 'Creamy malai boti with a chatpata spicy kick.', '/menu/chicken-malai-chatpata-roll.png', { isSpicy: true }),
  makeItem('mbr7', 'Chicken Malai Behari Cheese Roll', 320, 'Chicken Malai Boti Roll', 'Malai Behari boti loaded with melted cheese.', '/menu/chicken-malai-behari-cheese-roll.png'),
  makeItem('mbr8', 'Chicken Malai Spicy Mayo Roll', 300, 'Chicken Malai Boti Roll', 'Creamy malai boti paired with spicy mayo.', '/menu/chicken-malai-spicy-mayo-roll.png', { isSpicy: true }),

  // CHICKEN RESHMI KABAB ROLL
  makeItem('rkr1', 'Chicken Reshmi Kabab Chatni Roll', 220, 'Chicken Reshmi Kabab Roll', 'Soft reshmi seekh kabab rolled with fresh green chatni.', '/menu/chicken-reshmi-kabab-chatni-roll.png'),
  makeItem('rkr2', 'Chicken Reshmi Garlic Mayo Roll', 250, 'Chicken Reshmi Kabab Roll', 'Silky reshmi kabab drizzled with garlic mayo.', '/menu/chicken-reshmi-garlic-mayo-roll.png', { isPopular: true }),
  makeItem('rkr3', 'Chicken Reshmi Cheese Roll', 270, 'Chicken Reshmi Kabab Roll', 'Charcoal reshmi kabab with melted cheese.', '/menu/chicken-reshmi-cheese-roll.png'),
  makeItem('rkr4', 'Chicken Reshmi Chatpata Roll', 250, 'Chicken Reshmi Kabab Roll', 'Tangy chatpata reshmi kabab paratha roll.', '/menu/chicken-reshmi-chatpata-roll.png', { isSpicy: true }),
  makeItem('rkr5', 'Chicken Reshmi Behari Chatni Roll', 220, 'Chicken Reshmi Kabab Roll', 'Behari-seasoned reshmi kabab with mint chatni.', '/menu/chicken-reshmi-behari-chatni-roll.png'),
  makeItem('rkr6', 'Chicken Reshmi Behari Cheese Roll', 260, 'Chicken Reshmi Kabab Roll', 'Behari reshmi kabab layered with cheese.', '/menu/chicken-reshmi-behari-cheese-roll.png'),
  makeItem('rkr7', 'Chicken Reshmi Juicy Mayo Roll', 270, 'Chicken Reshmi Kabab Roll', 'Extra juicy reshmi kabab roll with house mayo.', '/menu/chicken-reshmi-juicy-mayo-roll.png'),
  makeItem('rkr8', 'Chicken Reshmi Behari Mayo Roll', 240, 'Chicken Reshmi Kabab Roll', 'Behari reshmi kabab topped with creamy mayo.', '/menu/chicken-reshmi-behari-mayo-roll.png'),

  // BEEF BOTI ROLL
  makeItem('bbr1', 'Beef Boti Roll', 250, 'Beef Boti Roll', 'Tender charcoal-grilled beef boti wrapped in hot paratha.', '/menu/beef-boti-roll.png', { isPopular: true }),
  makeItem('bbr2', 'Beef Mayo Roll', 300, 'Beef Boti Roll', 'Smoky beef boti paired with creamy garlic mayo.', '/menu/beef-mayo-roll.png'),
  makeItem('bbr3', 'Beef Cheese Roll', 300, 'Beef Boti Roll', 'Grilled beef boti with melted cheese.', '/menu/beef-cheese-roll.png'),
  makeItem('bbr4', 'Beef Chatpata Roll', 270, 'Beef Boti Roll', 'Zesty chatpata beef boti paratha roll.', '/menu/beef-chatpata-roll.png', { isSpicy: true }),
  makeItem('bbr5', 'Beef Behari Roll', 270, 'Beef Boti Roll', 'Traditional spicy Behari beef boti roll.', '/menu/beef-behari-roll.png', { isSpicy: true }),
  makeItem('bbr6', 'Beef Juicy Roll', 280, 'Beef Boti Roll', 'Extra juicy beef boti roll loaded with sauces.', '/menu/beef-juicy-roll.png'),
  makeItem('bbr7', 'Beef Spicy Roll', 300, 'Beef Boti Roll', 'Fiery spiced beef boti roll.', '/menu/beef-spicy-roll.png', { isSpicy: true }),

  // BEEF KABAB ROLLS
  makeItem('bkr1', 'Beef Kabab Chatni Roll', 220, 'Beef Kabab Rolls', 'Charcoal beef seekh kabab rolled with mint chatni.', '/menu/beef-kabab-chatni-roll.png'),
  makeItem('bkr2', 'Beef Kabab Mayo Roll', 250, 'Beef Kabab Rolls', 'Beef seekh kabab topped with creamy mayo.', '/menu/beef-kabab-mayo-roll.png'),
  makeItem('bkr3', 'Beef Kabab Cheese Roll', 280, 'Beef Kabab Rolls', 'Juicy beef kabab roll with melted cheese.', '/menu/beef-kabab-cheese-roll.png'),
  makeItem('bkr4', 'Beef Kabab Chatpata Roll', 250, 'Beef Kabab Rolls', 'Chatpata-spiced beef kabab paratha roll.', '/menu/beef-kabab-chatpata-roll.png', { isSpicy: true }),
  makeItem('bkr5', 'Beef Kabab Behari Chatpata Roll', 250, 'Beef Kabab Rolls', 'Behari chatpata beef kabab roll.', '/menu/beef-kabab-behari-chatpata-roll.png', { isSpicy: true }),
  makeItem('bkr6', 'Beef Kabab Behari Chatni Roll', 250, 'Beef Kabab Rolls', 'Behari beef kabab with fresh green chatni.', '/menu/beef-kabab-behari-chatni-roll.png'),
  makeItem('bkr7', 'Beef Kabab Behari Mayo Cheese Roll', 300, 'Beef Kabab Rolls', 'Behari beef kabab loaded with mayo & cheese.', IMG.kababRoll, { isPopular: true }),
  makeItem('bkr8', 'Beef Kabab Spicy Roll', 250, 'Beef Kabab Rolls', 'Hot & spicy beef kabab roll.', '/menu/beef-kabab-spicy-roll.png', { isSpicy: true }),

  // BAR B.Q
  makeItem('bbq1', 'Chicken Tikka (Leg)', 370, 'Bar B.Q', 'Classic smoky charcoal-grilled chicken leg quarter.', '/menu/chicken-tikka-leg.png', { isPopular: true }),
  makeItem('bbq2', 'Chicken Tikka (Chest)', 400, 'Bar B.Q', 'Tender charcoal-grilled chicken chest piece.', '/menu/chicken-tikka-chest.png'),
  makeItem('bbq3', 'Chicken Behari Tikka (Leg)', 400, 'Bar B.Q', 'Marinated in spicy Behari masala & grilled over embers.', '/menu/chicken-behari-tikka-leg.png', { isSpicy: true }),
  makeItem('bbq4', 'Chicken Behari Tikka (Chest)', 450, 'Bar B.Q', 'Juicy Behari-spiced chicken chest tikka.', '/menu/chicken-behari-tikka-chest.png', { isSpicy: true }),
  makeItem('bbq5', 'Green Tikka', 450, 'Bar B.Q', 'Herb & green chili marinated charcoal tikka.', '/menu/green-tikka.png', { isSpicy: true }),
  makeItem('bbq6', 'Malai Tikka', 450, 'Bar B.Q', 'Creamy, mild & tender malai chicken tikka.', '/menu/malai-tikka.png'),
  makeItem('bbq7', 'Chicken Malai Boti Plate', 500, 'Bar B.Q', 'Boneless chicken marinated in cream & subtle spices.', '/menu/chicken-malai-boti-plate.png', { isPopular: true }),
  makeItem('bbq8', 'Chicken Boti Plate', 450, 'Bar B.Q', 'Classic spiced boneless chicken tikka boti plate.', '/menu/chicken-boti-plate.png'),
  makeItem('bbq9', 'Beef Boti Plate', 550, 'Bar B.Q', 'Succulent charcoal-grilled beef boti plate.', '/menu/beef-boti-plate.png', { isPopular: true }),
  makeItem('bbq10', 'Beef Kabab Plate', 450, 'Bar B.Q', 'Juicy minced beef seekh kababs served hot.', '/menu/beef-kabab-plate.png'),
  makeItem('bbq11', 'Beef Gola Kabab Plate', 500, 'Bar B.Q', 'Tender smoky beef gola kababs grilled on skewers.', '/menu/beef-gola-kabab-plate.png'),
  makeItem('bbq12', 'Malai Fry Boti', 600, 'Bar B.Q', 'Rich pan-finished malai boti with creamy gravy.', '/menu/malai-fry-boti.png'),
  makeItem('bbq13', 'Dhaga Kabab', 500, 'Bar B.Q', 'Melt-in-mouth thread-wrapped charcoal beef kabab.', '/menu/dhaga-kabab.png', { isPopular: true }),
  makeItem('bbq14', 'Chicken Reshmi Kabab', 450, 'Bar B.Q', 'Silky spiced chicken seekh kababs.', '/menu/chicken-reshmi-kabab.png'),
  makeItem('bbq15', 'Chicken Makhni Kabab', 500, 'Bar B.Q', 'Butter-basted tender chicken kababs.', '/menu/chicken-makhni-kabab.png'),
  makeItem('bbq16', 'Chandan Kabab', 500, 'Bar B.Q', 'Aromatic specialty charcoal kabab.', '/menu/chandan-kabab.png'),
  makeItem('bbq17', 'Green Boti', 500, 'Bar B.Q', 'Fresh coriander & green chili marinated boti.', '/menu/green-boti.png', { isSpicy: true }),
  makeItem('bbq18', 'Namkeen Tikka', 500, 'Bar B.Q', 'Traditional salted charcoal tikka with black pepper.', '/menu/namkeen-tikka.png'),
  makeItem('bbq19', 'Turkish Kabab', 500, 'Bar B.Q', 'Juicy Turkish-style spiced skewer kababs.', '/menu/turkish-kabab.png'),

  // CHICKEN BROAST
  makeItem('cb1', 'Chicken Broast Qtr. Leg', 450, 'Chicken Broast', 'Crispy golden fried chicken quarter leg.', '/menu/chicken-broast-qtr-leg.jpg', { isPopular: true }),
  makeItem('cb2', 'Chest Broast Qtr. Chest', 500, 'Chicken Broast', 'Crispy golden fried chicken quarter chest.', '/menu/chest-broast-qtr-chest.jpg'),
  makeItem('cb3', 'Chicken Cheese Broast Qtr. Chest', 600, 'Chicken Broast', 'Crispy chest broast topped with melted cheese sauce.', '/menu/chicken-cheese-broast-qtr-chest.jpg'),
  makeItem('cb4', 'Mayo Garlic Broast Qtr. Chest', 600, 'Chicken Broast', 'Crispy chest broast served with garlic mayo.', '/menu/mayo-garlic-broast-qtr-chest.jpg'),
  makeItem('cb5', 'Chicken Broast Qtr. Chatpata (Chest)', 600, 'Chicken Broast', 'Chatpata-masala dusted crispy chest broast.', '/menu/chicken-broast-qtr-chatpata-chest.jpg', { isSpicy: true }),
  makeItem('cb6', 'Chicken Broast Chatpata Qtr. (Leg)', 550, 'Chicken Broast', 'Chatpata-masala dusted crispy leg broast.', '/menu/chicken-broast-chatpata-qtr-leg.jpg', { isSpicy: true }),
  makeItem('cb7', 'Chicken Broast Full', 1750, 'Chicken Broast', 'Full crispy broast chicken platter.', '/menu/chicken-broast-full.jpg', { isPopular: true }),
  makeItem('cb8', 'Chicken Broast Half', 900, 'Chicken Broast', 'Half crispy broast chicken.', '/menu/chicken-broast-half.jpg'),

  // WINGS
  makeItem('w1', 'Hot Tasty Wings with Fries (6 Pcs)', 700, 'Wings', '6 crispy spiced wings served with golden fries.', IMG.wings, { isPopular: true }),
  makeItem('w2', 'Hot Tasty Wings with Fries (3 Pcs)', 400, 'Wings', '3 crispy spiced wings served with golden fries.', IMG.wings),
  makeItem('w3', 'Chicken Drum Stick with Fries (6 Pcs)', 1200, 'Wings', '6 crispy chicken drumsticks served with fries.', IMG.broast),
  makeItem('w4', 'Chicken Drum Stick with Fries (3 Pcs)', 600, 'Wings', '3 crispy chicken drumsticks served with fries.', IMG.broast),

  // CHICKEN BURGER
  makeItem('chb1', 'Chicken Burger', 300, 'Chicken Burger', 'Classic grilled chicken patty burger with crisp lettuce & mayo.', IMG.burger),
  makeItem('chb2', 'Chicken Cheese Burger', 350, 'Chicken Burger', 'Chicken patty burger topped with melted cheddar cheese.', IMG.burger),
  makeItem('chb3', 'Chicken Big Burger', 530, 'Chicken Burger', 'Double-sized hearty chicken burger.', IMG.burger, { isPopular: true }),
  makeItem('chb4', 'Chicken Big Burger Cheese', 600, 'Chicken Burger', 'Big chicken burger loaded with extra cheese.', IMG.burger),

  // ZINGER BURGER
  makeItem('zb1', 'Junior Zinger', 380, 'Zinger Burger', 'Crispy crunch zinger fillet burger.', IMG.zinger),
  makeItem('zb2', 'King Size Zinger Burger', 420, 'Zinger Burger', 'Signature crispy king-size zinger burger.', IMG.zinger, { isPopular: true }),
  makeItem('zb3', 'Zinger Cheese Burger', 480, 'Zinger Burger', 'Crispy zinger fillet with melted cheese slice & mayo.', IMG.zinger),
  makeItem('zb4', 'Chicken Jumbo Zinger', 700, 'Zinger Burger', 'Double crispy fillet jumbo zinger burger.', IMG.zinger, { isPopular: true }),
  makeItem('zb5', 'Zinger Jumbo Cheese', 750, 'Zinger Burger', 'Jumbo zinger loaded with double cheese.', IMG.zinger),

  // HOT N TASTY SPECIAL SUB BURGER
  makeItem('sb1', 'Sub Burger Malai Boti', 450, 'Hot N Tasty Special Sub Burger', 'Soft sub bun filled with smoky malai boti & signature sauce.', IMG.subBurger, { isPopular: true }),
  makeItem('sb2', 'Sub Burger Tikka Boti', 450, 'Hot N Tasty Special Sub Burger', 'Sub burger packed with spicy chicken tikka boti.', IMG.subBurger),
  makeItem('sb3', 'Sub Burger Reshmi Kabab', 450, 'Hot N Tasty Special Sub Burger', 'Sub burger stuffed with tender reshmi kabab.', IMG.subBurger),
  makeItem('sb4', 'Sub Burger Seekh Kabab', 450, 'Hot N Tasty Special Sub Burger', 'Sub burger stuffed with charcoal seekh kabab.', IMG.subBurger),

  // BEEF BURGERS
  makeItem('bb1', 'Regular Beef Burger', 300, 'Beef Burgers', 'Juicy grilled beef patty burger with house sauce.', IMG.burger),
  makeItem('bb2', 'Beef Cheese Burger', 350, 'Beef Burgers', 'Grilled beef burger topped with melted cheese.', IMG.burger, { isPopular: true }),
  makeItem('bb3', 'Beef Jumbo Burger', 520, 'Beef Burgers', 'Double-patty jumbo beef burger.', IMG.burger),
  makeItem('bb4', 'Beef Jumbo Cheese Burger', 550, 'Beef Burgers', 'Jumbo beef burger loaded with cheese.', IMG.burger),

  // SANDWICHES
  makeItem('sw1', 'Chicken Sandwich', 400, 'Sandwiches', 'Toasted chicken sandwich with creamy mayo & fresh veggies.', IMG.sandwich),
  makeItem('sw2', 'Chicken Club Sandwich', 420, 'Sandwiches', 'Triple-decker classic chicken club sandwich with egg & fries.', IMG.sandwich, { isPopular: true }),
  makeItem('sw3', 'Chicken BBQ Sandwich', 480, 'Sandwiches', 'Smoky BBQ chicken toasted sandwich.', IMG.sandwich),
  makeItem('sw4', 'Chicken BBQ Club Sandwich', 500, 'Sandwiches', 'Triple-decker club sandwich filled with BBQ chicken.', IMG.sandwich, { isPopular: true }),
  makeItem('sw5', 'Chicken Malai Club Sandwich', 500, 'Sandwiches', 'Creamy malai boti club sandwich.', IMG.sandwich),
  makeItem('sw6', 'Chicken Malai Sandwich', 470, 'Sandwiches', 'Toasted sandwich stuffed with chicken malai boti.', IMG.sandwich),
  makeItem('sw7', 'Crispy Club Sandwich', 500, 'Sandwiches', 'Crunchy fried chicken triple-decker club sandwich.', IMG.sandwich),

  // PIZZA FLAVOURS
  makeItem('pz1', 'Chicken Tikka Pizza', 370, 'Pizza Flavours', 'Classic smoky chicken tikka chunks, onions & mozzarella.', IMG.pizza, { isPopular: true, variants: PIZZA_VARIANTS }),
  makeItem('pz2', 'Chicken Fajita Pizza', 370, 'Pizza Flavours', 'Fajita-spiced chicken, capsicum, onions & cheese.', IMG.pizza, { isPopular: true, variants: PIZZA_VARIANTS }),
  makeItem('pz3', 'Chicken Supreme Pizza', 370, 'Pizza Flavours', 'Loaded with spiced chicken, olives, mushrooms & peppers.', IMG.pizza, { variants: PIZZA_VARIANTS }),
  makeItem('pz4', 'Chicken Achari Pizza', 370, 'Pizza Flavours', 'Tangy achari chicken topped with rich mozzarella.', IMG.pizza, { variants: PIZZA_VARIANTS }),
  makeItem('pz5', 'Chicken Afghani Pizza', 370, 'Pizza Flavours', 'Mild creamy Afghani-style chicken & melted cheese.', IMG.pizza, { variants: PIZZA_VARIANTS }),
  makeItem('pz6', 'Chicken Malai Boti Pizza', 370, 'Pizza Flavours', 'Tender malai boti pieces over creamy pizza base.', IMG.pizza, { isPopular: true, variants: PIZZA_VARIANTS }),
  makeItem('pz7', 'Chicken Kabab Crust Pizza', 370, 'Pizza Flavours', 'Stuffed kabab-crust pizza with spiced chicken topping.', IMG.pizza, { variants: PIZZA_VARIANTS }),
  makeItem('pz8', 'Hot & Spicy Pizza', 370, 'Pizza Flavours', 'Fiery spiced chicken & jalapeños for spice lovers.', IMG.pizza, { isSpicy: true, variants: PIZZA_VARIANTS }),
  makeItem('pz9', 'Cheese Lover Pizza', 370, 'Pizza Flavours', 'Extra layers of gooey mozzarella & cheddar cheese.', IMG.pizza, { variants: PIZZA_VARIANTS }),
  makeItem('pz10', 'Cheese Pepperoni Pizza', 370, 'Pizza Flavours', 'Loaded with savory pepperoni & rich melted cheese.', IMG.pizza, { variants: PIZZA_VARIANTS }),
  makeItem('pz11', 'Creamy Tikka Pizza', 370, 'Pizza Flavours', 'Creamy garlic sauce base topped with smoky chicken tikka.', IMG.pizza, { variants: PIZZA_VARIANTS }),
  makeItem('pz12', 'Extra Pizza Topping', 80, 'Pizza Flavours', 'Add extra cheese or chicken topping to your pizza.', IMG.pizza, { variants: TOPPING_VARIANTS }),

  // KARAHI
  makeItem('kh1', 'Chicken Karahi', 1200, 'Karahi', 'Traditional wok-cooked chicken with fresh tomatoes, ginger & green chilies.', IMG.karahi, {
    isPopular: true,
    variants: [
      { label: 'Half', price: 1200 },
      { label: 'Full', price: 2100 }
    ]
  }),
  makeItem('kh2', 'Chicken Brown Karahi', 1200, 'Karahi', 'Rich caramelized masala chicken karahi.', IMG.karahi, {
    variants: [
      { label: 'Half', price: 1200 },
      { label: 'Full', price: 2100 }
    ]
  }),
  makeItem('kh3', 'Chicken Shahi Karahi', 1300, 'Karahi', 'Royal creamy spiced chicken karahi.', IMG.karahi, {
    variants: [
      { label: 'Half', price: 1300 },
      { label: 'Full', price: 2500 }
    ]
  }),
  makeItem('kh4', 'Chicken White Karahi', 1300, 'Karahi', 'Velvety white-pepper & cream chicken karahi.', IMG.karahi, {
    isPopular: true,
    variants: [
      { label: 'Half', price: 1300 },
      { label: 'Full', price: 2500 }
    ]
  }),
  makeItem('kh5', 'Chicken Achari Karahi', 1300, 'Karahi', 'Tangy pickle-spiced chicken karahi.', IMG.karahi, {
    isSpicy: true,
    variants: [
      { label: 'Half', price: 1300 },
      { label: 'Full', price: 2500 }
    ]
  }),

  // HANDI
  makeItem('hd1', 'Chicken Handi', 1300, 'Handi', 'Boneless chicken simmered in rich tomato & cream gravy.', IMG.handi, {
    isPopular: true,
    variants: [
      { label: 'Half', price: 1300 },
      { label: 'Full', price: 2400 }
    ]
  }),
  makeItem('hd2', 'Chicken Brown Handi', 1300, 'Handi', 'Boneless chicken in deep-roasted onion & spice gravy.', IMG.handi, {
    variants: [
      { label: 'Half', price: 1300 },
      { label: 'Full', price: 2400 }
    ]
  }),
  makeItem('hd3', 'Chicken Makhni Handi', 1300, 'Handi', 'Creamy butter chicken handi garnished with ginger & cream.', IMG.handi, {
    isPopular: true,
    variants: [
      { label: 'Half', price: 1300 },
      { label: 'Full', price: 2400 }
    ]
  }),

  // FRENCH FRIES
  makeItem('ff1', 'Regular Fries', 200, 'French Fries', 'Crispy golden salted French fries.', IMG.fries),
  makeItem('ff2', 'Masala Fries', 230, 'French Fries', 'Crispy fries tossed in tangy chaat masala.', IMG.fries, { isSpicy: true }),
  makeItem('ff3', 'Mayo Fries', 300, 'French Fries', 'Golden fries topped with garlic mayo sauce.', IMG.fries),
  makeItem('ff4', 'Cheese Fries', 300, 'French Fries', 'Crispy fries drizzled with melted cheese sauce.', IMG.fries, { isPopular: true }),
  makeItem('ff5', 'Small Pizza Fries', 500, 'French Fries', 'Loaded fries topped with chicken chunks, pizza sauce & mozzarella.', IMG.fries, { isPopular: true }),
  makeItem('ff6', 'Large Pizza Fries', 650, 'French Fries', 'Large tray of loaded pizza fries with melted cheese & chicken.', IMG.fries, { isPopular: true }),

  // PASTA
  makeItem('ps1', 'Creamy Pasta Small', 500, 'Pasta', 'Rich Alfredo-style creamy chicken pasta (Small).', IMG.pasta),
  makeItem('ps2', 'Creamy Pasta Large', 650, 'Pasta', 'Rich Alfredo-style creamy chicken pasta (Large).', IMG.pasta, { isPopular: true }),
  makeItem('ps3', 'Chicken Tikka Pasta', 650, 'Pasta', 'Creamy baked pasta topped with smoky chicken tikka.', IMG.pasta, { isPopular: true }),

  // CHINESE
  makeItem('ch1', 'Chicken Fried Rice', 500, 'Chinese', 'Wok-tossed fried rice with tender chicken & vegetables.', IMG.chineseRice),
  makeItem('ch2', 'Egg Fried Rice', 450, 'Chinese', 'Classic aromatic egg fried rice.', IMG.chineseRice),
  makeItem('ch3', 'Vegetable Fried Rice', 450, 'Chinese', 'Fresh seasonal vegetables wok-tossed with steamed rice.', IMG.chineseRice),
  makeItem('ch4', 'Masala Rice', 500, 'Chinese', 'Desi-spiced flavorful wok fried rice.', IMG.chineseRice, { isSpicy: true }),
  makeItem('ch5', 'Special Hot N Tasty Fried Rice', 550, 'Chinese', 'Signature special fried rice loaded with chicken, egg & sauces.', IMG.chineseRice, { isPopular: true }),
  makeItem('ch6', 'Chicken Chowmein', 500, 'Chinese', 'Stir-fried noodles with chicken & crisp vegetables.', IMG.chowmein),
  makeItem('ch7', 'Vegetable Chowmein', 450, 'Chinese', 'Stir-fried noodles with crunchy vegetables.', IMG.chowmein),
  makeItem('ch8', 'Hot N Tasty Special Chowmein', 550, 'Chinese', 'Signature chef-special saucy chicken chowmein.', IMG.chowmein, { isPopular: true }),
  makeItem('ch9', 'Chicken Shashlik With Rice', 600, 'Chinese', 'Sweet & tangy chicken shashlik skewers served with fried rice.', IMG.chineseRice),
  makeItem('ch10', 'Chicken Manchurian With Rice', 600, 'Chinese', 'Classic red-sauce chicken manchurian served with fried rice.', IMG.chineseRice, { isPopular: true }),
  makeItem('ch11', 'Singapori Rice', 700, 'Chinese', 'Layered rice with chicken, spicy noodles, mayo & crispy garlic.', IMG.chineseRice, { isPopular: true }),
  makeItem('ch12', 'Chicken Chilli With Rice', 650, 'Chinese', 'Spicy chicken chilli gravy served with fried rice.', IMG.chineseRice, { isSpicy: true }),
  makeItem('ch13', 'Chicken Chilli Dry With Rice', 0, 'Chinese', 'Crispy dry chicken chilli stir-fry served with rice (confirm price on call).', IMG.chineseRice, { isSpicy: true, priceLabel: 'Price on Call' }),
  makeItem('ch14', 'Chicken Jalfrezi', 600, 'Chinese', 'Juicy chicken jalfrezi cooked with peppers, tomatoes & spices.', IMG.chineseRice),

  // SOUP
  makeItem('sp1', 'Chicken Corn Soup', 200, 'Soup', 'Classic warm chicken & sweet corn soup.', IMG.soup),
  makeItem('sp2', 'Chicken Hot Soup', 250, 'Soup', 'Spicy chicken soup with black pepper & chili.', IMG.hotSoup, { isSpicy: true }),
  makeItem('sp3', 'Chicken Sour Soup', 250, 'Soup', 'Tangy hot & sour chicken soup.', IMG.hotSoup),
  makeItem('sp4', 'Hot N Tasty Soup', 250, 'Soup', 'Chef-special loaded soup with chicken & vegetables.', IMG.soup, { isPopular: true }),

  // DRINKS
  makeItem('dr1', 'Cold Drink 1 Ltr.', 0, 'Drinks', 'Chilled 1 Litre soft drink bottle (confirm price on call).', IMG.drink, { priceLabel: 'Price on Call' }),
  makeItem('dr2', 'Cold Drink 1.5 Ltr.', 0, 'Drinks', 'Chilled 1.5 Litre family soft drink bottle (confirm price on call).', IMG.drink, { priceLabel: 'Price on Call' }),
  makeItem('dr3', 'Cold Drink 500ml', 0, 'Drinks', 'Chilled 500ml soft drink bottle (confirm price on call).', IMG.drink, { priceLabel: 'Price on Call' }),
  makeItem('dr4', 'Cold Drink 350ml', 0, 'Drinks', 'Chilled 350ml soft drink (confirm price on call).', IMG.drink, { priceLabel: 'Price on Call' }),
  makeItem('dr5', 'Mineral Water Small', 0, 'Drinks', 'Chilled small mineral water bottle (confirm price on call).', IMG.drink, { priceLabel: 'Price on Call' }),
  makeItem('dr6', 'Mineral Water Large', 0, 'Drinks', 'Chilled large mineral water bottle (confirm price on call).', IMG.drink, { priceLabel: 'Price on Call' }),

  // EXTRA
  makeItem('ex1', 'Paratha Small', 60, 'Extra', 'Fresh flaky golden fried small paratha.', IMG.paratha),
  makeItem('ex2', 'Paratha Big', 100, 'Extra', 'Large crisp flaky paratha.', IMG.paratha),
  makeItem('ex3', 'Chapati', 20, 'Extra', 'Soft home-style whole wheat chapati.', IMG.paratha),
  makeItem('ex4', 'Mayo Garlic Sauce', 50, 'Extra', 'Creamy signature garlic mayo dip.', IMG.fries),
  makeItem('ex5', 'Coleslaw', 50, 'Extra', 'Fresh creamy shredded cabbage coleslaw.', IMG.fries),
  makeItem('ex6', 'Dinning Roti (Bun)', 50, 'Extra', 'Soft toasted dining bun.', IMG.paratha),
  makeItem('ex7', 'Chilli Sauce', 50, 'Extra', 'Spicy red chilli dip.', IMG.fries, { isSpicy: true }),
  makeItem('ex8', 'Cheese Slice', 50, 'Extra', 'Extra cheddar cheese slice add-on.', IMG.fries)
]

export const sectionItems: Record<string, Item[]> = categories.reduce((acc, cat) => {
  acc[cat] = items.filter((item) => item.category === cat)
  return acc
}, {} as Record<string, Item[]>)

export const branches: Branch[] = [
  {
    id: 'b1',
    name: 'Original Hot N Tasty Roll (Only Branch)',
    address: 'Shop #9, Malir 15, Muhabbat Nagar, Karachi',
    isOpen: true
  }
]
