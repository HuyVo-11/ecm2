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

export const SHOP_NOW_ICON_SIZES = { medium: 20, large: 24 }

// Time

export const SECOND_IN_MS = 1000

export const MINUTE_IN_SECONDS = 60
export const HOUR_IN_SECONDS = 60 * MINUTE_IN_SECONDS
export const DAY_IN_SECONDS = 24 * HOUR_IN_SECONDS

// How long the message stays
export const CART_MESSAGE_DURATION_MS = 4000

// How long the mouse must rest on a category before it closes the open panel. Crossing a category
// on the way to the panel takes less.
export const CATEGORY_PANEL_SWITCH_DELAY_MS = 250

// How long after the last scroll event a movement counts as finished
export const SCROLL_END_DELAY_MS = 100

// Language and currency

export const LANGUAGES = ['vi', 'en']
export const DEFAULT_LANGUAGE = 'vi'
export const LANGUAGE_STORAGE_KEY = 'language'

export const CURRENCIES = ['VND', 'USD']
export const DEFAULT_CURRENCY = 'VND'
export const CURRENCY_STORAGE_KEY = 'currency'

// The design shows prices the US way ("$1,500") in both languages.
export const PRICE_LOCALE = 'en-US'

// Products

// Tab that shows the products of every type
export const ALL_PRODUCT_TYPES = 'all'

export const COMPUTER_ACCESSORY_TYPES = ['keyboardMouse', 'headphone', 'webcam', 'printer']
export const FEATURED_PRODUCT_TYPES = ['smartphone', 'laptop', 'headphone', 'tv']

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
