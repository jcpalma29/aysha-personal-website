'use strict';

/**
 * Sample content for AYSHA, the personal website of an independent real estate agent in Dubai.
 *
 * Every property, price and result below is illustrative sample content written for this
 * website. Photography is licensed stock (see IMAGE_CREDITS.md) and does not depict real
 * listings.
 *
 * Media fields reference files in ./data/uploads by file name; the seed script uploads them
 * to the Media Library and swaps in the resulting file ids.
 */

const paragraph = (text) => ({ type: 'paragraph', children: [{ type: 'text', text }] });
const img = (file, alt) => ({ __media: file, alt });

const contactLink = (label, presetRole) => ({
  label,
  url: '/contact',
  opensContactPanel: true,
  isExternal: false,
  ...(presetRole ? { presetRole } : {}),
});

const defaultMeta = {
  metaTitle: 'AYSHA | Real Estate Agent in Dubai',
  metaDescription:
    'Buy, sell, rent or invest in Dubai property with Aysha, an independent real estate agent offering honest advice and personal service from first viewing to handover.',
};

const global = {
  siteName: 'AYSHA',
  siteTagline: 'Dubai real estate, personally handled.',
  siteDescription:
    'Aysha is an independent real estate agent in Dubai, helping buyers, sellers, landlords and investors buy, sell and rent property across the UAE.',
  defaultSeo: {
    ...defaultMeta,
    metaImage: img('hero-dubai.jpg', 'Dubai skyline with the Burj Khalifa across the sea at dusk'),
    keywords: 'Dubai real estate agent, property in Dubai, buy apartment Dubai, sell villa Dubai, rent Dubai, off-plan Dubai, AYSHA',
    noIndex: false,
  },
  skipLinkLabel: 'Skip to main content',
  menuLabel: 'Menu',
  closeLabel: 'Close',
  headerNavigation: [
    { label: 'About', url: '/#intro', opensContactPanel: false, isExternal: false },
    { label: 'Properties', url: '/properties', opensContactPanel: false, isExternal: false },
    contactLink('Contact'),
  ],
  headerCta: contactLink('CONTACT →'),
  loaderPhrases: [
    { label: 'Your Dubai based' },
    { label: 'real estate agent' },
    { label: 'Finding the right home' },
    { label: 'from viewing to keys' },
  ],
  footerHeading: 'Your next home in the UAE starts with a conversation. Let’s talk.',
  footerCta: contactLink('CONTACT →'),
  footerNavigation: [
    { label: 'Home', url: '/', opensContactPanel: false, isExternal: false },
    { label: 'About', url: '/about', opensContactPanel: false, isExternal: false },
    { label: 'Properties', url: '/properties', opensContactPanel: false, isExternal: false },
    contactLink('Contact'),
  ],
  footerLocation: 'Dubai\nUnited Arab Emirates',
  copyrightText: 'AYSHA. All rights reserved.',
  backToTopLabel: 'Back to top',
  notFoundHeading: 'This page is no longer on the market.',
  notFoundText: 'The page you are looking for has moved or never existed. Let’s get you back home.',
  notFoundLinkLabel: 'Return home →',
};

const contactSetting = {
  email: 'hello@aysha.example',
  phone: '+971 4 000 0000',
  locationLabel: 'Dubai, UAE',
  timezone: 'Asia/Dubai',
  timezoneLabel: 'GST',
  addressLine1: 'Dubai',
  addressLine2: 'United Arab Emirates',
  socialLinks: [
    { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
  ],
  panelTitle: 'Let’s talk:\n\nhonest advice,\nno pressure.',
  panelDescription:
    'Whether you’re buying your first apartment, selling a villa or growing a portfolio, you’ll get straight answers and my full attention.\n\nTell me a little about what you’re looking for.',
  panelBackground: img('modal-texture.jpg', 'Soft beige plaster wall texture'),
  firstNameLabel: 'First name',
  lastNameLabel: 'Last name',
  emailLabel: 'Email address',
  roleLabel: 'I’m looking to',
  rolePlaceholder: 'Select option',
  roles: [
    { label: 'Buy a property' },
    { label: 'Sell a property' },
    { label: 'Rent a property' },
    { label: 'Let my property' },
    { label: 'Invest in Dubai' },
    { label: 'Something else' },
  ],
  messageLabel: 'Message',
  submitLabel: 'Send message →',
  submittingLabel: 'Sending…',
  successMessage: 'Thank you. I’ll be in touch soon.',
  errorMessage: 'Something went wrong while sending. Please try again.',
  validationMessage: 'Please complete the highlighted fields.',
  mailLabel: 'Email me:',
  socialsLabel: 'Follow me:',
  tagline: 'AYSHA, Dubai. Real estate, personally handled.',
  copiedLabel: 'Copied to clipboard!',
};

const homePage = {
  hero: {
    eyebrow: 'Independent real estate agent helping you buy, sell and rent property in Dubai.',
    supportingText: 'with honest advice, local knowledge and one point of contact from start to finish.',
    image: img('hero-dubai.jpg', 'Dubai skyline with the Burj Khalifa across the sea at dusk'),
    link: { label: 'Explore ↓', url: '#intro', opensContactPanel: false, isExternal: false },
  },
  intro: {
    heading: 'Buying or selling a home is personal. My service is too.',
    body:
      'I became an agent because I saw how often people in Dubai were passed between agents, rushed into decisions and left without clear answers.\n\nWhen you work with me, you deal with me — from the first call to the day you get the keys. I listen first, tell you honestly what the market looks like, and only show you properties worth your time.',
    image: img('intro-home.jpg', 'Modern residential tower with balconies rising above mature trees'),
    imagePosition: 'left',
  },
  projectsHeading: {
    heading: 'Selected properties.',
    description: 'Homes I’ve recently sold, leased and listed across Dubai.',
  },
  projectsLink: { label: 'See all properties →', url: '/properties', opensContactPanel: false, isExternal: false },
  projectsCounterLabel: 'In view:',
  approach: {
    heading: 'Real estate services across Dubai.',
    description: 'One trusted agent for buying, selling, leasing and investing in property across the UAE.',
    backgroundImage: img('model-bg.jpg', 'Apartment building facade illuminated at night'),
    items: [
      {
        title: 'Buying & Off-Plan',
        description:
          'I shortlist ready and off-plan homes that match your budget, lifestyle and goals — from Dubai Marina to Dubai Hills Estate.\n\nI arrange viewings, negotiate your offer and guide you through to the title transfer at the Dubai Land Department.',
      },
      {
        title: 'Selling & Valuation',
        description:
          'An accurate valuation based on recent sales in your community, not guesswork.\n\nProfessional photography, targeted marketing and qualified buyers help your property sell at the right price.',
      },
      {
        title: 'Leasing & Management',
        description:
          'I find reliable tenants and take care of Ejari registration, renewals and maintenance.\n\nYou enjoy steady rental income without the day-to-day work.',
      },
      {
        title: 'Investment Advisory',
        description:
          'Clear advice on rental yields, payment plans and high-growth communities for UAE residents and overseas investors.\n\nI can also explain how a qualifying property purchase may support a UAE Golden Visa application.',
      },
    ],
  },
  seo: defaultMeta,
};

const aboutPage = {
  heroHeading: 'The right home in Dubai should feel like the right decision.',
  heroDescription:
    'Hi, I’m Aysha, an independent real estate agent based in Dubai. I help families, professionals and investors buy, sell and rent property with clear advice and no pressure.\n\nDubai’s market moves quickly. My job is to slow it down just enough for you to make a confident choice.',
  marqueeImages: [
    img('about-1.jpg', 'Concrete building corner against a clear blue sky'),
    img('about-2.jpg', 'Minimal beige facade with a deep-set window in sunlight'),
    img('about-3.jpg', 'Glass-railed balcony surrounded by lush trees'),
    img('about-4.jpg', 'Concrete stair towers wrapping a brick residential building'),
    img('about-5.jpg', 'Curved white facade with square windows against blue sky'),
    img('about-6.jpg', 'Sculpted white concrete stairs set into a wall'),
    img('about-7.jpg', 'Bright minimalist living room with floor-to-ceiling curtains'),
    img('about-8.jpg', 'Sunlit corner with rattan chair and plant'),
    img('about-9.jpg', 'Concrete staircase with geometric shadows'),
    img('about-10.jpg', 'Narrow windows on a terracotta-coloured facade'),
  ],
  background: {
    eyebrow: 'My story',
    heading: 'Local knowledge, personal service.',
    body:
      'I’ve helped clients across Dubai’s most sought-after communities — from waterfront apartments in Dubai Marina to family homes in Arabian Ranches. Along the way I’ve learned that the best results come from listening carefully and being honest, even when the answer isn’t the one people expect.\n\nI keep my client list deliberately small, so every buyer, seller and landlord I work with gets my full attention and my direct number.',
    image: img('p1-cover.jpg', 'White apartment buildings around a landscaped courtyard'),
    imagePosition: 'right',
  },
  missionVision: {
    heading: 'My promise',
    items: [
      {
        title: 'To every client',
        description:
          'Honest advice, clear numbers and my full attention — whether you’re renting your first apartment or buying your family home.',
      },
      {
        title: 'For the long term',
        description: 'To be the agent you call first, and the one you recommend to the people you care about.',
      },
    ],
  },
  approach: {
    heading: 'How I work.',
    description: 'A simple, transparent process from the first call to the keys.',
    backgroundImage: img('p7-a.jpg', 'Residential building at dusk with warm window light'),
    items: [
      { title: '01 — Listen', description: 'We start with a conversation about your budget, timeline and what home means to you.' },
      { title: '02 — Search', description: 'I shortlist properties that genuinely fit, including off-market and off-plan options.' },
      { title: '03 — Negotiate', description: 'I negotiate firmly on price and terms, and explain every document before you sign.' },
      { title: '04 — Handover', description: 'I stay with you through transfer, Ejari or handover — and I’m still here afterwards.' },
    ],
  },
  values: {
    heading: 'What you can expect.',
    description: 'The standards I hold myself to with every client.',
    items: [
      { title: 'Honesty', description: 'I’ll tell you what a property is really worth, even when it isn’t what you hoped to hear.' },
      { title: 'Responsiveness', description: 'Calls returned and questions answered the same day.' },
      { title: 'Local knowledge', description: 'I know the communities, the buildings and the developers, not just the listings.' },
      { title: 'Discretion', description: 'Your budget, plans and personal details stay private.' },
      { title: 'Patience', description: 'No pressure and no rush. The right property is worth waiting for.' },
    ],
  },
  cta: {
    heading: 'Ready to find your place in Dubai?',
    description: 'Tell me what you’re looking for and I’ll come back to you with honest advice and a shortlist worth your time.',
    link: contactLink('Get in touch →'),
  },
  seo: {
    metaTitle: 'About Aysha | Real Estate Agent in Dubai',
    metaDescription:
      'Meet Aysha, an independent Dubai real estate agent helping buyers, sellers, landlords and investors with honest advice and personal service.',
  },
};

const projectsPage = {
  heading: 'Homes I’ve helped people find.',
  description:
    'A selection of properties I’ve recently sold, leased and listed across Dubai — from city apartments to waterfront homes.',
  filterLabel: 'Filter by status',
  allFilterLabel: 'All',
  emptyMessage: 'No properties match this filter yet.',
  statusLabel: 'Status',
  locationLabel: 'Location',
  categoryLabel: 'Type',
  completionLabel: 'Handover',
  viewProjectLabel: 'View property →',
  overviewHeading: 'Overview',
  specificationsHeading: 'Key details',
  detailsHeading: 'Features',
  relatedHeading: 'Similar properties',
  previousLabel: '← Previous',
  nextLabel: 'Next →',
  backLabel: '← All properties',
  seo: {
    metaTitle: 'Properties | AYSHA',
    metaDescription: 'Apartments and homes Aysha has recently sold, leased and listed across Dubai.',
  },
};

const project = (n, data) => ({
  ...data,
  coverImage: img(`p${n}-cover.jpg`, data.coverAlt),
  heroImage: img(`p${n}-cover.jpg`, data.coverAlt),
  gallery: [
    img(`p${n}-a.jpg`, data.galleryAlts[0]),
    img(`p${n}-b.jpg`, data.galleryAlts[1]),
    img(`p${n}-c.jpg`, data.galleryAlts[2]),
    img(`p${n}-d.jpg`, data.galleryAlts[3]),
  ],
  seo: { metaTitle: `${data.title} | AYSHA`, metaDescription: data.shortDescription.slice(0, 165) },
});

const projects = [
  project(1, {
    title: 'Courtyard Apartment',
    slug: 'courtyard-apartment-jvc',
    shortDescription:
      'A bright two-bedroom apartment overlooking a planted residents’ courtyard, sold to a first-time buyer twelve days after listing.',
    introduction: 'Two bedrooms, a quiet garden view and a sale agreed in under two weeks.',
    description: [
      paragraph('This two-bedroom apartment faces a landscaped courtyard rather than the road, so it stays calm and shaded through the afternoon. Both bedrooms have built-in wardrobes and the living room opens onto a generous balcony.'),
      paragraph('I priced it using recent sales in the same building and community, prepared professional photography and a floor plan, and arranged viewings over two weekends. The sellers accepted an offer close to their asking price.'),
    ],
    location: 'Jumeirah Village Circle, Dubai',
    projectStatus: 'Sold',
    category: 'Apartment',
    completionDate: '2025-09-01',
    featured: true,
    displayOrder: 1,
    coverAlt: 'White apartment buildings with balconies around a landscaped courtyard',
    galleryAlts: [
      'White residential blocks with stacked balconies and young trees',
      'Sunlit minimalist living room with wooden floors',
      'Modern interior with dramatic light and shadow',
      'Open-plan living space with grey sofa and pendant lights',
    ],
    specifications: [
      { label: 'Bedrooms', value: '2' },
      { label: 'Bathrooms', value: '2' },
      { label: 'Size', value: '1,240 sq ft' },
      { label: 'Price', value: 'AED 1,450,000' },
    ],
    architecturalDetails: [
      { label: 'View', value: 'Courtyard garden' },
      { label: 'Parking', value: '1 covered space' },
      { label: 'Amenities', value: 'Pool, gym, children’s play area' },
      { label: 'Furnishing', value: 'Unfurnished' },
    ],
    sections: [
      {
        __component: 'sections.statistics',
        heading: 'The sale at a glance',
        items: [
          { value: '12 days', label: 'From listing to offer' },
          { value: '98%', label: 'Of asking price achieved' },
          { value: '3', label: 'Offers received' },
        ],
      },
    ],
  }),
  project(2, {
    title: 'Balcony Residence',
    slug: 'balcony-residence-dubai-hills',
    shortDescription:
      'A one-bedroom apartment with a deep private balcony, minutes from Dubai Hills Park and Dubai Hills Mall.',
    introduction: 'A calm one-bedroom home in one of Dubai’s greenest communities.',
    description: [
      paragraph('This one-bedroom apartment has an open-plan living and dining area that opens onto a deep balcony, giving it more outdoor space than most homes of its size.'),
      paragraph('It’s a short walk to Dubai Hills Park and the mall, making it a strong choice for end users and for investors looking for steady rental demand.'),
    ],
    location: 'Dubai Hills Estate, Dubai',
    projectStatus: 'For Sale',
    category: 'Apartment',
    completionDate: '2024-03-01',
    featured: true,
    displayOrder: 2,
    coverAlt: 'Contemporary apartment building with a grid of balconies',
    galleryAlts: [
      'Apartment tower with stacked balconies against a clear sky',
      'Cozy minimalist living room with natural light',
      'Minimalist museum-like interior with skylight and stairs',
      'Bright modern apartment interior with dining area',
    ],
    specifications: [
      { label: 'Bedrooms', value: '1' },
      { label: 'Bathrooms', value: '1' },
      { label: 'Size', value: '820 sq ft' },
      { label: 'Price', value: 'AED 1,350,000' },
    ],
    architecturalDetails: [
      { label: 'Outdoor space', value: 'Deep private balcony' },
      { label: 'Amenities', value: 'Pool, gym, landscaped podium' },
    ],
    sections: [],
  }),
  project(3, {
    title: 'Garden Terrace Apartment',
    slug: 'garden-terrace-apartment-meydan',
    shortDescription:
      'An off-plan three-bedroom apartment with a planted terrace and a flexible payment plan, completing in 2027.',
    introduction: 'Off-plan living with a garden terrace on every level.',
    description: [
      paragraph('Set in a new development that steps back as it rises, this three-bedroom apartment has a large planted terrace and views across the Dubai skyline from the residents’ rooftop garden.'),
      paragraph('The developer offers a 60/40 payment plan. I can walk you through the plan, the developer’s track record and the expected handover timeline before you commit.'),
    ],
    location: 'Meydan, Dubai',
    projectStatus: 'Off-Plan',
    category: 'Apartment',
    completionDate: '2027-06-01',
    featured: true,
    displayOrder: 3,
    coverAlt: 'Residential apartment buildings surrounded by greenery',
    galleryAlts: [
      'Apartment balconies overflowing with plants',
      'Tower facade covered with trees and planting',
      'Sunlit corner with rattan chair and plant',
      'Residential complex under bright blue sky',
    ],
    specifications: [
      { label: 'Bedrooms', value: '3' },
      { label: 'Bathrooms', value: '4' },
      { label: 'Size', value: '1,980 sq ft' },
      { label: 'Price', value: 'From AED 3,200,000' },
    ],
    architecturalDetails: [
      { label: 'Payment plan', value: '60/40' },
      { label: 'Amenity', value: 'Rooftop garden and residents’ lounge' },
    ],
    sections: [],
  }),
  project(4, {
    title: 'Duplex Loft',
    slug: 'duplex-loft-city-walk',
    shortDescription:
      'A light-filled two-bedroom duplex with double-height living space, leased to a long-term tenant within a week.',
    introduction: 'Double-height living, a short walk from City Walk’s shops and cafés.',
    description: [
      paragraph('The duplex layout places the living space under a double-height ceiling, with both bedrooms on the upper level.'),
      paragraph('I advised the landlord on a competitive annual rent, handled viewings and tenant checks, and registered the tenancy with Ejari.'),
    ],
    location: 'City Walk, Dubai',
    projectStatus: 'Rented',
    category: 'Duplex',
    completionDate: '2022-06-01',
    featured: true,
    displayOrder: 4,
    coverAlt: 'White modern apartment building with balconies under a blue sky',
    galleryAlts: [
      'White concrete structure with glass windows',
      'Minimal white house facade with a deep window',
      'Concrete staircase with wooden handrail in sunlight',
      'Modern minimalist living room with natural light',
    ],
    specifications: [
      { label: 'Bedrooms', value: '2' },
      { label: 'Bathrooms', value: '3' },
      { label: 'Size', value: '1,650 sq ft' },
      { label: 'Rent', value: 'AED 185,000 per year' },
    ],
    architecturalDetails: [
      { label: 'Layout', value: 'Duplex with double-height living room' },
      { label: 'Furnishing', value: 'Semi-furnished' },
    ],
    sections: [],
  }),
  project(5, {
    title: 'Sea-View Apartment',
    slug: 'sea-view-apartment-palm-jumeirah',
    shortDescription:
      'A three-bedroom apartment on the Palm with sea views, private beach access and deep, breezy balconies.',
    introduction: 'Waterfront living with direct access to the beach.',
    description: [
      paragraph('Every room in this three-bedroom apartment looks toward the water, and the balconies are deep enough for outdoor dining most of the year.'),
      paragraph('Residents share a private beach, pool and gym. It suits both families and buyers looking for a premium holiday-home investment.'),
    ],
    location: 'Palm Jumeirah, Dubai',
    projectStatus: 'For Sale',
    category: 'Apartment',
    completionDate: '2023-02-01',
    featured: true,
    displayOrder: 5,
    coverAlt: 'Modern apartment building with palm trees along the street',
    galleryAlts: [
      'Multi-storey building with balconies framed by palm leaves',
      'Residential building at dusk under a deep blue sky',
      'Minimalist concrete staircase in sunlight',
      'Modern apartment buildings lined with palm trees',
    ],
    specifications: [
      { label: 'Bedrooms', value: '3' },
      { label: 'Bathrooms', value: '4' },
      { label: 'Size', value: '2,350 sq ft' },
      { label: 'Price', value: 'AED 6,900,000' },
    ],
    architecturalDetails: [
      { label: 'View', value: 'Full sea view' },
      { label: 'Amenities', value: 'Private beach, pool, gym' },
    ],
    sections: [],
  }),
  project(6, {
    title: 'Family Apartment',
    slug: 'family-apartment-dubai-creek-harbour',
    shortDescription:
      'A spacious three-bedroom apartment by the creek-side promenade, available to rent with a flexible cheque plan.',
    introduction: 'Room for the whole family, steps from the waterfront.',
    description: [
      paragraph('With three bedrooms, a maid’s room and a large kitchen, this apartment is planned for family life. The promenade, parks and schools are all close by.'),
    ],
    location: 'Dubai Creek Harbour, Dubai',
    projectStatus: 'For Rent',
    category: 'Apartment',
    completionDate: '2024-09-01',
    featured: false,
    displayOrder: 6,
    coverAlt: 'Modern apartment building with balconies and trees',
    galleryAlts: [
      'Apartment building exterior at sunset',
      'Residential tower at dusk with warm lights',
      'Interior of a modern, minimalist living room',
      'Apartment building with balconies seen through a tree',
    ],
    specifications: [
      { label: 'Bedrooms', value: '3 + maid’s room' },
      { label: 'Rent', value: 'AED 220,000 per year' },
    ],
    architecturalDetails: [{ label: 'Payment', value: 'Up to 4 cheques' }],
    sections: [],
  }),
  project(7, {
    title: 'Garden Apartment',
    slug: 'garden-apartment-mirdif',
    shortDescription:
      'A ground-floor two-bedroom apartment opening onto a shared courtyard garden, leased to a young family.',
    introduction: 'A quiet, low-rise home in an established family community.',
    description: [
      paragraph('This ground-floor apartment opens directly onto a landscaped courtyard shared by a small number of homes. I found the tenants, agreed terms with the landlord and handled the Ejari registration.'),
    ],
    location: 'Mirdif, Dubai',
    projectStatus: 'Rented',
    category: 'Apartment',
    completionDate: '2021-01-01',
    featured: false,
    displayOrder: 7,
    coverAlt: 'Modern apartment buildings around a courtyard with trees',
    galleryAlts: [
      'Apartment building at dusk with warm light',
      'Apartment complex in the evening with lights on',
      'Close-up of a modern concrete building exterior',
      'Residential building seen from an inner court',
    ],
    specifications: [
      { label: 'Bedrooms', value: '2' },
      { label: 'Rent', value: 'AED 115,000 per year' },
    ],
    architecturalDetails: [{ label: 'Outdoor space', value: 'Private terrace onto a shared garden' }],
    sections: [],
  }),
  project(8, {
    title: 'Penthouse',
    slug: 'penthouse-business-bay',
    shortDescription:
      'A four-bedroom penthouse with a wraparound terrace and canal views, sold off-market to a private buyer.',
    introduction: 'A discreet, off-market sale for a one-of-a-kind home.',
    description: [
      paragraph('The owners wanted privacy, so this penthouse was never publicly listed. I introduced it to a shortlist of qualified buyers and managed the sale through to transfer.'),
    ],
    location: 'Business Bay, Dubai',
    projectStatus: 'Sold',
    category: 'Penthouse',
    completionDate: '2025-03-01',
    featured: false,
    displayOrder: 8,
    coverAlt: 'Grey concrete residential building facade with recessed windows',
    galleryAlts: [
      'Brutalist concrete building exterior',
      'Dramatic black and white concrete architecture',
      'Windows of apartments in the evening',
      'Concrete building against a blue sky with trees',
    ],
    specifications: [
      { label: 'Bedrooms', value: '4' },
      { label: 'Size', value: '5,400 sq ft' },
    ],
    architecturalDetails: [{ label: 'Outdoor space', value: 'Wraparound terrace with canal views' }],
    sections: [],
  }),
];

/** Related properties by slug, applied after all properties exist. */
const relatedProjects = {
  'courtyard-apartment-jvc': ['balcony-residence-dubai-hills', 'garden-apartment-mirdif'],
  'balcony-residence-dubai-hills': ['courtyard-apartment-jvc', 'garden-terrace-apartment-meydan'],
  'garden-terrace-apartment-meydan': ['balcony-residence-dubai-hills', 'sea-view-apartment-palm-jumeirah'],
  'duplex-loft-city-walk': ['family-apartment-dubai-creek-harbour', 'garden-apartment-mirdif'],
  'sea-view-apartment-palm-jumeirah': ['penthouse-business-bay', 'garden-terrace-apartment-meydan'],
  'family-apartment-dubai-creek-harbour': ['duplex-loft-city-walk', 'garden-apartment-mirdif'],
  'garden-apartment-mirdif': ['family-apartment-dubai-creek-harbour', 'courtyard-apartment-jvc'],
  'penthouse-business-bay': ['sea-view-apartment-palm-jumeirah', 'duplex-loft-city-walk'],
};

module.exports = {
  global,
  contactSetting,
  homePage,
  aboutPage,
  projectsPage,
  projects,
  relatedProjects,
};
