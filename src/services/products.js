import { BEST_DEALS } from './mock/bestDeals'
import { CATALOG } from './mock/catalog'
import { mockResponse } from './mock/mockResponse'
import { PRODUCT_LISTS } from './mock/productLists'
import { COMPUTER_ACCESSORIES, FEATURED_PRODUCTS } from './mock/productSections'
import { findProducts } from './productSearch'

export const getBestDeals = () => mockResponse(BEST_DEALS)

export const getFeaturedProducts = () => mockResponse(FEATURED_PRODUCTS)

export const getComputerAccessories = () => mockResponse(COMPUTER_ACCESSORIES)

export const getProductLists = () => mockResponse(PRODUCT_LISTS)

// One page of the products that match `choices`: { category, words, min, max, brands, tag, sort,
// page, pageSize }. Gives { currency, products, total, page }; `page` is the last one when the page
// asked for does not exist.
export const searchProducts = (choices) => {
    const { currency, products } = CATALOG

    return mockResponse({ currency, ...findProducts(products, choices) })
}
