import brandLogo from './assets/images/brand-logo.png';
import heroLogo from './assets/images/home-hero-banner.png';

/**
 * Central Brand & App Configuration
 * Edit this file to customize the app name, tagline, logo, contact channels,
 * default theme preset, and optional interactive feature flags.
 */
export const APP_CONFIG = {
  APP_NAME: 'Mixin & Fixin',
  TAGLINE: 'Glam Meets Hustle — Mobile Bartending',
  FOUNDER_NAME: "Ca'Twinkle Holley",
  ESTABLISHED: '2021',
  SERVICE_TYPE: 'bartending',
  SERVICE_AREA: 'Sanford & Central Florida',
  DEFAULT_ZIP: '32773',
  LOGO_PLACEHOLDER: brandLogo,
  HERO_LOGO: heroLogo,

  // Supported themes: 'glam' | 'coral' | 'lime' | 'mint' | 'lavender'
  DEFAULT_THEME: 'glam',

  // Real business contact channels from catwinkleholley.com
  CONTACT: {
    phonePrimary: '407-280-3111',
    phoneSecondary: '386-216-0702',
    email: 'mixin.fixin@yahoo.com',
    emailAlt: 'Catwinkleh@gmail.com',
    address: 'Sanford, FL 32773',
    instagram: '@mixin_fixin',
    instagramUrl: 'https://www.instagram.com/mixin_fixin',
    facebook: 'FixinMixin',
    facebookUrl: 'https://facebook.com/FixinMixin',
    website: 'https://www.catwinkleholley.com/',
  },

  BOOKING: {
    depositAmount: 100,
    travelFeeOutsideLocal: 25,
    localZips: ['32771', '32772', '32773', '32746', '32750', '32708', '32707', '32801', '32803', '32804', '32806'],
    promoCode: 'GLAM15',
    promoDiscount: 15,
  },

  FEATURES: {
    enableRewardSpinner: true,
    enableConfetti: true,
  },
};

export const THEME_PRESETS = [
  {
    id: 'glam',
    label: 'Glam Blush',
    description: 'Signature blush cream, dark plum & hot pink',
    swatches: ['#FFF5F8', '#2B0A24', '#E91E8C'],
  },
  {
    id: 'coral',
    label: 'Coral',
    description: 'Warm cream, vibrant coral & honey gold',
    swatches: ['#FFF5EA', '#EF5A78', '#F2C14E'],
  },
  {
    id: 'lime',
    label: 'Lime',
    description: 'Cool slate mist, charcoal & electric lime',
    swatches: ['#F1F2F8', '#1E2420', '#C6F135'],
  },
  {
    id: 'mint',
    label: 'Mint',
    description: 'Fresh mint mist, deep teal & aqua',
    swatches: ['#ECF7F5', '#0F4C4A', '#5EEAD4'],
  },
  {
    id: 'lavender',
    label: 'Lavender',
    description: 'Soft lilac, royal indigo & rose pink',
    swatches: ['#F3F0FF', '#35256B', '#F9A8D4'],
  },
];
