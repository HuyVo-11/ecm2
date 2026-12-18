import { getBrandKey } from '@/utils/brands'

// Constants used only by this feature (coding-style 3.4)

export const PRODUCTS_PER_PAGE = 24

// Orders of the shop page, the first is the default
export const PRODUCT_SORTS = ['popular', 'topRated', 'priceAsc', 'priceDesc']

// Brands of the shop page filter, in the order of the design
export const FILTER_BRANDS = [
    'Apple',
    'Google',
    'Microsoft',
    'Samsung',
    'Dell',
    'HP',
    'Symphony',
    'Xiaomi',
    'Sony',
    'Panasonic',
    'LG',
    'Intel',
    'OnePlus',
]

// Prices of the filter are in this currency, like the products
export const FILTER_CURRENCY = 'USD'
// End of the price slider; as the highest price it means no limit
export const MAX_FILTER_PRICE = 10000
export const FILTER_PRICE_STEP = 10

// Both ends belong to a range; null is no limit
export const PRICE_RANGES = [
    { min: null, max: null },
    { min: null, max: 20 },
    { min: 20, max: 100 },
    { min: 100, max: 300 },
    { min: 300, max: 500 },
    { min: 500, max: 1000 },
    { min: 1000, max: null },
]

// Filter brands by `getBrandKey`, to find the spelling of the filter
export const FILTER_BRANDS_BY_KEY = new Map(
    FILTER_BRANDS.map((brand) => [getBrandKey(brand), brand]),
)
