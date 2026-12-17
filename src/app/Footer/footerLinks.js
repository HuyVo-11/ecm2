import { getCategoryPath } from '@/utils/paths'

export const TOP_CATEGORIES = [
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
