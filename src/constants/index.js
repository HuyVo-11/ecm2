import { getCategoryPath } from '@/utils/paths'

// Interface

export const BADGE_TONES = {
    discount: 'warning',
    hot: 'danger',
    soldOut: 'neutral',
    bestDeals: 'info',
    sale: 'success',
}

export const STARS = [1, 2, 3, 4, 5]
export const STAR_SIZES = { small: 16, large: 20 }

// Time

// How long after the last scroll event a movement counts as finished
export const SCROLL_END_DELAY_MS = 100

// How long a page that still loads is kept at the position the shopper returns to
export const SCROLL_RESTORE_TIMEOUT_MS = 5000

// The shopper takes over: the page is no longer kept at that position
export const SCROLL_TAKEOVER_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown']

// With more pages than this, small screens show only some of the numbers
export const MAX_PAGES_ON_MOBILE = 5

// Language and currency

export const LANGUAGES = ['vi', 'en']
export const DEFAULT_LANGUAGE = 'vi'
export const LANGUAGE_STORAGE_KEY = 'language'

export const CURRENCIES = ['VND', 'USD']

// The design shows prices the US way ("$1,500") in both languages.
export const PRICE_LOCALE = 'en-US'

// Header and footer

export const ANNOUNCEMENT_DISCOUNT_RATE = 0.59

// Sample values of the template: replace them before launch.
export const HEADER_PHONE = '+1-202-555-0104'
export const SUPPORT_PHONE = '(629) 555-0129'
export const CONTACT_ADDRESS = '4517 Washington Ave. Manchester, Kentucky 39495'
export const CONTACT_EMAIL = 'info@kinbo.com'

export const TOP_CATEGORY_LINKS = [
    { key: 'computerLaptop', to: getCategoryPath('computer-laptop') },
    { key: 'smartphone', to: getCategoryPath('smartphone') },
    { key: 'headphone', to: getCategoryPath('headphone') },
    { key: 'accessories', to: getCategoryPath('computer-accessories') },
    { key: 'cameraPhoto', to: getCategoryPath('camera-photo') },
    { key: 'tvHomes', to: getCategoryPath('tv-homes-appliances') },
]

export const QUICK_LINKS = [
    { key: 'products', to: '/products' },
    { key: 'cart', to: '/cart' },
    { key: 'wishlist', to: '/wishlist' },
    { key: 'compare', to: '/compare' },
    { key: 'trackOrder', to: '/track-order' },
    { key: 'help', to: '/help' },
    { key: 'about', to: '/about' },
]

// Product terms, the same in both languages
export const POPULAR_TAGS = [
    'Game',
    'iPhone',
    'TV',
    'Asus Laptops',
    'Macbook',
    'SSD',
    'Graphics Card',
    'Power Bank',
    'Smart TV',
    'Speaker',
    'Tablet',
    'Microwave',
    'Samsung',
]

// Validation

// Something before one "@", and a domain with a dot in it, without spaces
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/

// API

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''
