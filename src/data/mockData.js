// Real images extracted from https://www.catwinkleholley.com/
import brandLogo from '../assets/images/brand-logo.png';
import heroBannerLogo from '../assets/images/home-hero-banner.png';
import founderGlamBehind from '../assets/images/home-who-am-i.jpg';
import founderBartendingShirt from '../assets/images/home-about-mixin.jpg';
import pkgGlamPourImg from '../assets/images/pkg-glam-pour.jpg';
import pkgLuxeMixImg from '../assets/images/pkg-luxe-mix.jpg';
import pkgVipVibesImg from '../assets/images/pkg-vip-vibes.jpg';
import faqSideImg from '../assets/images/home-faq-side.jpg';
import svcNotaryImg from '../assets/images/svc-bartending.png';
import svcWhyChooseImg from '../assets/images/svc-notary.png';
import svcPricingImg from '../assets/images/svc-booking.png';
import gallery1Img from '../assets/images/gallery-1.jpg';
import gallery2OfficiantImg from '../assets/images/gallery-2.png';
import gallery3DrinkImg from '../assets/images/gallery-3.jpg';
import gallery4KidsBarImg from '../assets/images/gallery-4.jpg';
import gallery5KidsMocktailImg from '../assets/images/gallery-5.jpg';
import gallery6BarServiceImg from '../assets/images/gallery-6.jpg';
import gallery7BottlesImg from '../assets/images/gallery-7.jpeg';
import gallery8SignatureMenuImg from '../assets/images/gallery-8.png';
import gallery9FlyerImg from '../assets/images/gallery-9.png';
import gallery10ReviewImg from '../assets/images/gallery-10.png';
import shopSetsImg from '../assets/images/shop-junkyard-sets.png';
import shopFeaturedImg from '../assets/images/shop-featured-2.jpeg';
import shopShirtsImg from '../assets/images/shop-junkyard-shirts.jpg';
import shopSocksImg from '../assets/images/shop-junkyard-socks.jpg';

export const BRAND_IMAGES = {
  brandLogo,
  heroBannerLogo,
  founderGlamBehind,
  founderBartendingShirt,
  faqSideImg,
  svcWhyChooseImg,
  svcPricingImg,
  gallery8SignatureMenuImg,
  gallery9FlyerImg,
  gallery10ReviewImg,
  gallery6BarServiceImg,
};

export const CATEGORIES = [
  { id: 'all', label: 'All', icon: 'Star' },
  { id: 'glam-pour', label: 'Glam Pour', icon: 'Wine' },
  { id: 'luxe-mix', label: 'Luxe Mix', icon: 'Martini' },
  { id: 'vip-vibes', label: 'VIP Vibes', icon: 'Crown' },
  { id: 'kids-mocktail', label: 'Kids Party', icon: 'Candy' },
  { id: 'classes-notary', label: 'Classes & Notary', icon: 'Award' },
];

export const SERVICES = [
  {
    id: 'luxe-mix',
    category: 'luxe-mix',
    name: 'The Luxe Mix',
    byLine: "Curated by Ca'Twinkle Holley",
    price: 475,
    originalPrice: 540,
    deposit: 100,
    durationHours: 4,
    durationLabel: '4 hrs',
    rating: 4.9,
    reviewCount: 64,
    badge: 'Best for Birthdays & Brunches',
    discountTag: 'Save $65',
    verified: true,
    recommended: true,
    image: pkgLuxeMixImg,
    beforeImage: gallery3DrinkImg,
    afterImage: pkgLuxeMixImg,
    shortDesc:
      '4 hours of service, custom menu (up to 3 signature drinks), mixers, fresh garnish, bar styling, branded drink station & disposable ware.',
    guestTiers: [
      { id: 't1', label: 'Up to 25 guests', multiplier: 1, savings: 0, note: 'Standard Luxe setup' },
      { id: 't2', label: '26–50 guests', multiplier: 1.15, savings: 35, note: 'Extra ice & mixers' },
      { id: 't3', label: '51–85 guests', multiplier: 1.35, savings: 65, note: '2nd barback included' },
      { id: 't4', label: '86–125 guests', multiplier: 1.6, savings: 95, note: 'Dual pour speed rail' },
    ],
    inclusions: [
      '4 hours of licensed & insured bartending service',
      'Custom drink menu (up to 3 signature cocktails)',
      'Mixers, fresh garnishes & full bar styling included',
      'Branded Mixin & Fixin drink station + disposable ware',
      'Setup & breakdown always included',
      'Custom dry-hire alcohol shopping list',
    ],
    prepChecklists: [
      {
        section: 'Bar Station & Styling',
        items: [
          'Branded Mixin & Fixin front bar wrap & glam tabletop décor',
          'Chilled ice bins, shakers, strainers & bar mats',
          'Gold-accented disposable flutes, cups, napkins & straws',
        ],
      },
      {
        section: 'Mixers & Garnish Bar',
        items: [
          'Signature cocktail juices, syrups & sodas',
          'Fresh citrus wheels, berries & edible shimmer accents',
          'Printed custom 3-drink glam menu display',
        ],
      },
      {
        section: 'Dry-Hire Client Prep',
        items: [
          'Purchase spirits using your custom Alcohol Shopping List',
          'Confirm 6x6ft indoor or covered outdoor bar space',
          'Provide $100 deposit to lock your Central FL date',
        ],
      },
    ],
  },
  {
    id: 'glam-pour',
    category: 'glam-pour',
    name: 'The Glam Pour',
    byLine: "Curated by Ca'Twinkle Holley",
    price: 350,
    originalPrice: 395,
    deposit: 100,
    durationHours: 2.5,
    durationLabel: '2.5 hrs',
    rating: 4.9,
    reviewCount: 48,
    badge: "Girls' Night & Intimate Vibe",
    discountTag: 'Popular',
    verified: true,
    recommended: true,
    image: pkgGlamPourImg,
    beforeImage: gallery3DrinkImg,
    afterImage: pkgGlamPourImg,
    shortDesc:
      "2.5 hours of bartending service, setup & breakdown, glassware, straws, napkins & drink list consultation. Setup for 12 (girls' night or male bonding).",
    guestTiers: [
      { id: 't1', label: 'Setup for 12', multiplier: 1, savings: 0, note: 'Intimate suite setup' },
      { id: 't2', label: '13–25 guests', multiplier: 1.18, savings: 25, note: 'Extra glassware pack' },
      { id: 't3', label: '26–40 guests', multiplier: 1.38, savings: 45, note: 'Extended pour prep' },
      { id: 't4', label: '41–60 guests', multiplier: 1.62, savings: 70, note: 'Full lounge service' },
    ],
    inclusions: [
      '2.5 hours of licensed mobile bartending service',
      'Setup & breakdown completely handled',
      'Glassware, glam straws & cocktail napkins',
      '1-on-1 drink list consultation & shopping list',
      'Client provides alcohol & mixers (dry hire)',
    ],
    prepChecklists: [
      {
        section: 'Bar Station & Glassware',
        items: [
          'Compact glam bar display for up to 12+ guests',
          'Glassware, cocktail napkins & signature straws',
          'Ice cooler & chilled garnish tray',
        ],
      },
      {
        section: 'Consultation & Pour',
        items: [
          'Pre-event drink list consultation',
          'Custom spirit & mixer shopping checklist',
          'Full post-event bar breakdown & wipe-down',
        ],
      },
    ],
  },
  {
    id: 'vip-vibes',
    category: 'vip-vibes',
    name: 'The VIP Vibes',
    byLine: "Curated by Ca'Twinkle Holley",
    price: 1300,
    originalPrice: 1450,
    deposit: 100,
    durationHours: 5,
    durationLabel: '5+ hrs',
    rating: 5.0,
    reviewCount: 39,
    badge: 'Ideal for Weddings & Galas',
    discountTag: 'Save $150',
    verified: true,
    recommended: true,
    image: pkgVipVibesImg,
    beforeImage: gallery6BarServiceImg,
    afterImage: pkgVipVibesImg,
    shortDesc:
      '5+ hours full glam setup, signature drink naming, deluxe garnish bar, custom menu signage & themed wedding/gala décor options.',
    guestTiers: [
      { id: 't1', label: 'Up to 75 guests', multiplier: 1, savings: 0, note: 'Full VIP glam bar' },
      { id: 't2', label: '76–125 guests', multiplier: 1.2, savings: 100, note: '2nd licensed bartender' },
      { id: 't3', label: '126–175 guests', multiplier: 1.4, savings: 150, note: 'Champagne toast pass' },
      { id: 't4', label: '176–250 guests', multiplier: 1.65, savings: 220, note: 'Dual luxury bar stations' },
    ],
    inclusions: [
      '5+ hours of premier event & wedding bartending',
      'Full glam mobile bar setup & breakdown',
      'Bespoke signature drink naming (His & Hers / Theme)',
      'Deluxe fresh & dried citrus garnish bar',
      'Custom acrylic/gold-framed menu signage',
      'Themed décor options + venue COI available',
    ],
    prepChecklists: [
      {
        section: 'VIP Wedding & Gala Bar',
        items: [
          '5+ hours dedicated lead bartender + setup crew',
          'Custom framed signature cocktail signage',
          'Themed floral/champagne-gold bar styling',
        ],
      },
      {
        section: 'Deluxe Garnish & Mixers',
        items: [
          'Fresh & dehydrated citrus, edible glitter, herbs & berries',
          'Full suite of house mixers, juices & bar syrups',
          'Venue Certificate of Insurance (COI) coordination',
        ],
      },
    ],
  },
  {
    id: 'kids-mocktail',
    category: 'kids-mocktail',
    name: 'Kids Glam Mocktail Party',
    byLine: 'Mini VIP Celebration Bar',
    price: 300,
    originalPrice: 340,
    deposit: 100,
    durationHours: 2.5,
    durationLabel: '2.5 hrs',
    rating: 5.0,
    reviewCount: 31,
    badge: '100% Alcohol-Free Mini VIPs',
    discountTag: 'Kids Fav',
    verified: true,
    recommended: true,
    image: gallery4KidsBarImg,
    beforeImage: gallery5KidsMocktailImg,
    afterImage: gallery4KidsBarImg,
    shortDesc:
      '2.5 hours of fun mocktail service, themed bar setup with sparkle & color, 3 kid-friendly custom mocktails, cotton candy, candy toppings, umbrellas & photo booth props.',
    guestTiers: [
      { id: 't1', label: 'Up to 15 kids', multiplier: 1, savings: 0, note: '3 custom mocktails' },
      { id: 't2', label: '16–25 kids', multiplier: 1.15, savings: 20, note: 'Extra cotton candy' },
      { id: 't3', label: '26–40 kids', multiplier: 1.35, savings: 40, note: '2nd mocktail server' },
      { id: 't4', label: 'Add Face Paint', multiplier: 1.45, savings: 50, note: 'Glam party bundle' },
    ],
    inclusions: [
      '2.5 hours of sparkling kid-friendly mocktail service',
      'Themed bar setup with sparkle, shimmer & pink flutes',
      '3 signature alcohol-free mocktails (custom flavors)',
      'Cotton candy toppers, candy toppings & drink umbrellas',
      'Cups, napkins & fun straws included',
      'Glam photo booth props for party pictures',
    ],
    prepChecklists: [
      {
        section: 'Mini VIP Mocktail Bar',
        items: [
          'Pink glam draped drink station & dispensers',
          '3 custom fruit/sparkling mocktail recipes',
          'Cotton candy & candy rim garnish bar',
        ],
      },
      {
        section: 'Party Fun & Props',
        items: [
          'Kid-safe glam flutes, umbrellas & colorful straws',
          'Photo booth props ready for birthday portraits',
          'Optional add-ons: face painting & glam gift bags',
        ],
      },
    ],
  },
  {
    id: 'bartending-class',
    category: 'classes-notary',
    name: 'Hands-On Bartending Class',
    byLine: "Taught by Ca'Twinkle Holley",
    price: 50,
    originalPrice: 65,
    deposit: 100,
    durationHours: 2,
    durationLabel: '2 hrs',
    rating: 4.9,
    reviewCount: 27,
    badge: "Girls' Night & Team Building",
    discountTag: 'Per Guest / Add-on',
    verified: true,
    recommended: false,
    image: gallery6BarServiceImg,
    beforeImage: gallery8SignatureMenuImg,
    afterImage: gallery6BarServiceImg,
    shortDesc:
      'Fun, interactive mixology workshop for birthdays, bachelorettes, girls’ nights, or corporate team building. Shaker tools, mixers & garnishes provided.',
    guestTiers: [
      { id: 't1', label: 'Group of 6', multiplier: 6, savings: 30, note: '$50 per guest' },
      { id: 't2', label: 'Group of 10', multiplier: 10, savings: 60, note: 'Best girls night rate' },
      { id: 't3', label: 'Group of 15', multiplier: 14, savings: 100, note: '1 guest free' },
      { id: 't4', label: 'Private 20+', multiplier: 18, savings: 150, note: 'Custom recipe cards' },
    ],
    inclusions: [
      '2 hours of hands-on cocktail shaking & pouring instruction',
      'Individual shaker kits & bar tools provided for use',
      'All mixers, syrups & fresh garnishes included',
      'Learn 3 Mixin & Fixin signature recipes',
      'Custom printed recipe keepsake cards',
    ],
    prepChecklists: [
      {
        section: 'Workshop Kit Setup',
        items: [
          'Boston shakers, jiggers, muddlers & strainers per guest',
          'Prepped syrups, citrus & garnish trays',
          'Take-home recipe cards for your crew',
        ],
      },
    ],
  },
  {
    id: 'wedding-notary',
    category: 'classes-notary',
    name: 'Wedding Officiant & Notary',
    byLine: "Ca'Twinkle Holley — Licensed Notary",
    price: 300,
    originalPrice: 350,
    deposit: 100,
    durationHours: 2,
    durationLabel: 'Same-Day Avail',
    rating: 5.0,
    reviewCount: 22,
    badge: 'Elopements & Ceremonies',
    discountTag: 'Certified',
    verified: true,
    recommended: false,
    image: gallery2OfficiantImg,
    beforeImage: svcNotaryImg,
    afterImage: gallery2OfficiantImg,
    shortDesc:
      'Wedding Officiant Services, Florida marriage license notarization, elopements & intimate ceremonies, and same-day signing services across Central Florida.',
    guestTiers: [
      { id: 't1', label: 'License Signing', multiplier: 1, savings: 0, note: 'Same-day notarization' },
      { id: 't2', label: 'Intimate Elopement', multiplier: 1.25, savings: 25, note: 'Vows + filing' },
      { id: 't3', label: 'Full Ceremony', multiplier: 1.5, savings: 50, note: 'Rehearsal + ceremony' },
      { id: 't4', label: 'Ceremony + Bar Bundle', multiplier: 2.2, savings: 120, note: 'Officiant + Glam Pour' },
    ],
    inclusions: [
      'Licensed Florida Wedding Officiant & Notary Public',
      'Marriage license notarization & official filing',
      'Elopements, intimate ceremonies & full weddings',
      'Same-day signing appointments available',
      'Punctual, stress-free & memorable ceremony delivery',
    ],
    prepChecklists: [
      {
        section: 'Ceremony & License',
        items: [
          'Valid photo IDs & Florida marriage license',
          'Custom vows or traditional script review',
          'Post-ceremony notarization & filing guidance',
        ],
      },
    ],
  },
];

export const ADD_ONS = [
  { id: 'drink-station', name: 'Signature Drink Station', price: 75, icon: 'Martini', note: 'Custom styled display' },
  { id: 'bartend-class', name: 'Mini Bartending Class', price: 50, icon: 'Martini', note: 'Hands-on shake & sip' },
  { id: 'cotton-candy', name: 'Cotton Candy Toppers', price: 45, icon: 'Candy', note: 'Fluffy champagne garnish' },
  { id: 'face-painting', name: 'Kids Face Painting', price: 85, icon: 'Palette', note: 'For Mini VIP parties' },
  { id: 'glam-bags', name: 'Glam Gift Bags (12)', price: 65, icon: 'Gift', note: 'Curated party favors' },
  { id: 'notary-add', name: 'Marriage License Notary', price: 75, icon: 'FileCheck2', note: 'Same-day Florida notary' },
];

export const SIGNATURE_DRINKS = [
  {
    id: 'strawberry-henny',
    name: 'Strawberry Henny',
    spirit: 'Hennessy',
    desc: 'Smooth Hennessy blended with strawberry syrup & citrus — sweet, bold, and sassy.',
    mixers: ['Strawberry puree/syrup', 'Fresh lemon juice', 'Club soda splash'],
    garnish: 'Fresh strawberry slice',
  },
  {
    id: 'sunrise-tequila',
    name: 'Sunrise Tequila',
    spirit: 'Tequila',
    desc: 'Tequila layered with orange juice and grenadine — served chilled with a twist of sunrise magic.',
    mixers: ['Chilled orange juice', 'Grenadine', 'Lime twist'],
    garnish: 'Orange wheel',
  },
  {
    id: 'lemon-drop',
    name: 'Lemon Drop (Any Flavor)',
    spirit: 'Vodka',
    desc: 'Classic lemon drop with customizable flavors (peach, strawberry, raspberry) — tart, sweet & refreshing.',
    mixers: ['Fresh lemon juice', 'Simple syrup', 'Peach / Strawberry / Raspberry puree'],
    garnish: 'Sugar rim & lemon wheel',
  },
  {
    id: 'whiskey-glam',
    name: 'Whiskey Glam',
    spirit: 'Whiskey',
    desc: 'Whiskey & Coke with a splash of grenadine — smooth with a cherry-on-top vibe.',
    mixers: ['Cola', 'Grenadine splash'],
    garnish: 'Maraschino cherry',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'catwinkle',
    name: "Ca'Twinkle Holley",
    role: 'Founder & Lead Glam Bartender',
    rating: 5.0,
    eventsCount: 240,
    verified: true,
    location: 'Sanford, FL',
    bio: "Licensed, certified, and glam by nature. Ca'Twinkle founded Mixin & Fixin in 2021 to bring sparkle, professionalism, and unforgettable drink moments to Central Florida.",
    specialties: ['Signature Cocktails', 'Wedding Officiant & Notary', 'Mixology Classes'],
    image: founderBartendingShirt,
    portrait: founderGlamBehind,
  },
  {
    id: 'alec',
    name: 'Alec C.',
    role: 'Senior Event Bartender',
    rating: 4.9,
    eventsCount: 118,
    verified: true,
    location: 'Orlando, FL',
    bio: 'Fast-pouring craft cocktail specialist known for crisp presentation, custom garnish bars, and seamless corporate & wedding reception pacing.',
    specialties: ['Weddings & Galas', 'Speed Rail', 'Garnish Bar'],
    image: gallery6BarServiceImg,
    portrait: gallery6BarServiceImg,
  },
  {
    id: 'destiny',
    name: 'Destiny M.',
    role: 'Mocktail & Party Stylist',
    rating: 5.0,
    eventsCount: 92,
    verified: true,
    location: 'Lake Mary, FL',
    bio: 'Kids Glam Mocktail Party lead and dessert-drink stylist creating show-stopping cotton candy flutes and themed photo-ready stations.',
    specialties: ['Kids Mocktails', 'Cotton Candy Flutes', 'Bar Styling'],
    image: gallery4KidsBarImg,
    portrait: gallery4KidsBarImg,
  },
  {
    id: 'maya',
    name: 'Maya R.',
    role: 'Class Host & Bar Concierge',
    rating: 4.9,
    eventsCount: 84,
    verified: true,
    location: 'Winter Park, FL',
    bio: "Leads upbeat girls' night bartending classes and handles VIP guest hospitality from welcome champagne pour to final breakdown.",
    specialties: ['Bartending Classes', "Girls' Night", 'Champagne Towers'],
    image: pkgLuxeMixImg,
    portrait: pkgLuxeMixImg,
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'A Happy Client',
    event: 'VIP Birthday Celebration • Sanford, FL',
    rating: 5,
    quote:
      'Twinkle brought glam, professionalism, and amazing energy to our event! Everything was flawless from setup to last call.',
    date: 'Nov 2026',
  },
  {
    id: 'rev-2',
    author: 'Alec Cutter',
    event: 'Signature Drink Menu Event • Orlando, FL',
    rating: 5,
    quote:
      'Capturing our vibe from start to finish — the Strawberry Henny and custom menu signage had every guest talking.',
    date: 'Oct 2026',
  },
  {
    id: 'rev-3',
    author: 'Brianna T.',
    event: 'Kids Glam Mocktail Party • Lake Mary, FL',
    rating: 5,
    quote:
      'The pink mocktail flutes with cotton candy toppers made my daughter feel like a princess. Zero stress for parents!',
    date: 'Sep 2026',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Signature Garnish & Luxe Pour',
    category: 'birthdays',
    caption: 'Custom cocktail station with gold shaker & rose accents',
    image: pkgGlamPourImg,
    aspect: 'tall',
  },
  {
    id: 'g2',
    title: 'Kids Glam Mocktail Bar',
    category: 'kids',
    caption: 'Pink draped drink station, dispensers & sparkling flutes',
    image: gallery4KidsBarImg,
    aspect: 'wide',
  },
  {
    id: 'g3',
    title: 'Mixin & Fixin Signature Menu',
    category: 'menus',
    caption: 'Strawberry Henny, Sunrise Tequila, Lemon Drop & Whiskey Glam',
    image: gallery8SignatureMenuImg,
    aspect: 'tall',
  },
  {
    id: 'g4',
    title: 'VIP Wedding & Officiant Glam',
    category: 'weddings',
    caption: "Ca'Twinkle Holley — Licensed Wedding Officiant & Notary",
    image: gallery2OfficiantImg,
    aspect: 'tall',
  },
  {
    id: 'g5',
    title: 'Mini VIP Mocktail Toast',
    category: 'kids',
    caption: 'Cotton candy topped sparkling mocktail flute',
    image: gallery5KidsMocktailImg,
    aspect: 'tall',
  },
  {
    id: 'g6',
    title: 'Live Mobile Bar Action',
    category: 'birthdays',
    caption: "Ca'Twinkle behind a full Central Florida event bar",
    image: gallery6BarServiceImg,
    aspect: 'tall',
  },
  {
    id: 'g7',
    title: 'Bottled Adult Drinks',
    category: 'menus',
    caption: 'Chilled Mixin & Fixin custom batch bottles',
    image: gallery7BottlesImg,
    aspect: 'wide',
  },
  {
    id: 'g8',
    title: 'The Luxe Mix Cart',
    category: 'weddings',
    caption: 'Gold bar cart with champagne flutes & floral garnish',
    image: pkgLuxeMixImg,
    aspect: 'medium',
  },
  {
    id: 'g9',
    title: 'The VIP Vibes Gold Bar',
    category: 'weddings',
    caption: 'Gold leaf coupe & champagne pairings',
    image: pkgVipVibesImg,
    aspect: 'medium',
  },
  {
    id: 'g10',
    title: 'Berry & Citrus Splash',
    category: 'menus',
    caption: 'Fresh blackberry & raspberry infused signature pour',
    image: gallery3DrinkImg,
    aspect: 'tall',
  },
  {
    id: 'g11',
    title: 'Client Love',
    category: 'weddings',
    caption: 'Flawless from setup to last call',
    image: gallery10ReviewImg,
    aspect: 'square',
  },
  {
    id: 'g12',
    title: 'Notary & Signing Services',
    category: 'classes',
    caption: 'Licensed mobile notary & wedding document signing',
    image: gallery1Img,
    aspect: 'tall',
  },
];

export const SHOP_PRODUCTS = [
  {
    id: 'junkyard-sets',
    name: 'JUNKYARD SETS (SHIRT, SOCKS, BOW/HEADBAND)',
    price: 40.0,
    badge: 'Best Seller',
    inStock: true,
    featured: true,
    image: shopSetsImg,
    description:
      "Unique & bold 3-piece glam-street set curated by Ca'Twinkle herself. Stretchy, soft, long-lasting fabric — perfect for everyday wear, gifting, or photo shoots.",
    variants: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'junkyard-shirts',
    name: 'JUNKYARD SHIRTS',
    price: 18.99,
    badge: 'Featured',
    inStock: true,
    featured: true,
    image: shopShirtsImg,
    description:
      "Signature Junkyard Soul, Runway Style graphic tee. Soft breathable blend with bold hot-pink graphic print.",
    variants: ['S', 'M', 'L', 'XL', '2XL'],
  },
  {
    id: 'junkyard-socks',
    name: 'JUNKYARD SOCKS',
    price: 12.99,
    badge: 'In Stock',
    inStock: true,
    featured: false,
    image: shopSocksImg,
    description:
      'Custom embellished socks with chains, safety-pin accents, strawberry patches & sparkle gems — glam-approved by Ca’Twinkle!',
    variants: ['One Size'],
  },
  {
    id: 'junkyard-accessory-bundle',
    name: "CAT'S JUNKYARD ACCESSORY PACK",
    price: 24.99,
    badge: 'Limited',
    inStock: true,
    featured: false,
    image: shopFeaturedImg,
    description:
      'Sparkle socks + matching statement hair bow/chain accessory pack straight from Cat’s Junkyard Accessories collection.',
    variants: ['One Size'],
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    category: 'Alcohol & Dry Hire',
    q: 'Do you provide alcohol (how does dry hire work)?',
    a: 'Mixin & Fixin is a dry-hire mobile bartending service. We do not purchase or sell alcohol, which saves you markup! Once you book, we generate a customized alcohol & mixer shopping list tailored to your guest count and drink menu.',
  },
  {
    id: 'faq-2',
    category: 'Licensing',
    q: 'Are you licensed and insured?',
    a: 'Yes! We are fully licensed, certified, and carry liability insurance to safely serve private events, weddings, and corporate venues across Sanford, Orlando, and Central Florida. Venue Certificates of Insurance (COI) are available upon request.',
  },
  {
    id: 'faq-3',
    category: 'Packages',
    q: "What's included in every bartending package?",
    a: 'Setup & breakdown are always included, along with cups/glassware, straws, napkins, bar tools, and a licensed bartender. The Luxe Mix and VIP Vibes packages also include custom drink menus, mixers, fresh garnishes, and themed bar styling.',
  },
  {
    id: 'faq-4',
    category: 'Booking & Deposit',
    q: 'How do I book my event date and what is the deposit?',
    a: 'Choose your package, pick your date and location in the Book tab, and submit a $100 deposit to lock in your date. Please note a $25 travel fee may apply for venues outside our local Sanford/Orlando service radius.',
  },
  {
    id: 'faq-5',
    category: 'Classes & Events',
    q: 'Do you offer bartending classes & kids mocktail parties?',
    a: "Yes! We host hands-on bartending classes ($50/guest) ideal for girls' nights, birthdays, and team building, plus our Kids Glam Mocktail Party ($300) featuring 3 alcohol-free mocktails, cotton candy toppers, and photo props.",
  },
  {
    id: 'faq-6',
    category: 'Notary',
    q: 'Do you also offer Wedding Officiant & Notary services?',
    a: "Yes! Ca'Twinkle Holley is a licensed Wedding Officiant & Florida Notary Public (starting at $300) for elopements, intimate ceremonies, marriage license notarization, and same-day signings.",
  },
];

export const INITIAL_BOOKINGS = [
  {
    id: 'MF-2026-4812',
    packageId: 'luxe-mix',
    packageName: 'The Luxe Mix',
    eventType: '30th Birthday Brunch',
    date: '2026-12-19',
    timeSlot: '2:00 PM – 6:00 PM',
    location: 'Sanford Riverwalk Pavilion, Sanford, FL 32773',
    guestCount: 45,
    totalPrice: 545,
    depositPaid: 100,
    balanceDue: 445,
    status: 'Confirmed',
    bartender: "Ca'Twinkle Holley",
    addOns: ['Cotton Candy Toppers'],
    notes: 'Strawberry Henny + Lemon Drop menu, blush & champagne gold styling.',
    image: pkgLuxeMixImg,
    isPast: false,
  },
  {
    id: 'MF-2026-3905',
    packageId: 'kids-mocktail',
    packageName: 'Kids Glam Mocktail Party',
    eventType: 'Princess Birthday',
    date: '2026-10-11',
    timeSlot: '1:00 PM – 3:30 PM',
    location: 'Lake Mary Community Center, FL 32746',
    guestCount: 18,
    totalPrice: 300,
    depositPaid: 300,
    balanceDue: 0,
    status: 'Completed',
    bartender: 'Destiny M.',
    addOns: [],
    notes: 'Pink cotton candy flutes & photo props.',
    image: gallery4KidsBarImg,
    isPast: true,
    rated: false,
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Date Locked — The Luxe Mix',
    body: 'Your $100 deposit for Dec 19 in Sanford, FL is confirmed. Your dry-hire shopping list is ready!',
    time: '12m ago',
    unread: true,
    targetScreen: 'bookings',
  },
  {
    id: 'n2',
    title: 'GLAM15 Promo Unlocked',
    body: 'Save $15 on Signature Drink Station or Cotton Candy Toppers when booking this week.',
    time: '3h ago',
    unread: true,
    targetScreen: 'home',
  },
  {
    id: 'n3',
    title: 'Tip & Rate Your Past Party',
    body: "How did Destiny do at your Lake Mary Kids Glam Mocktail Party? Leave a star rating!",
    time: '2d ago',
    unread: false,
    targetScreen: 'bookings',
  },
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: 'm1',
    sender: 'team',
    author: "Ca'Twinkle Holley",
    text: "Hey glam! ✨ Thanks for locking in The Luxe Mix for Dec 19 in Sanford! Ready to pick your 3 signature cocktails?",
    time: '10:14 AM',
  },
  {
    id: 'm2',
    sender: 'user',
    author: 'You',
    text: 'Yes! Definitely want Strawberry Henny and Peach Lemon Drops for 45 guests.',
    time: '10:16 AM',
  },
  {
    id: 'm3',
    sender: 'team',
    author: "Ca'Twinkle Holley",
    text: "Iconic choices 🍓🍸 We'll bring the strawberry puree, fresh lemons, gold rim sugar, and cotton candy toppers. Check your Alcohol Shopping List anytime for bottle counts!",
    time: '10:18 AM',
  },
];
