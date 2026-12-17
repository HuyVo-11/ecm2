import { BEST_DEALS } from './mock/bestDeals'
import { mockResponse } from './mock/mockResponse'
import { PRODUCT_LISTS } from './mock/productLists'
import { COMPUTER_ACCESSORIES, FEATURED_PRODUCTS } from './mock/productSections'

export const getBestDeals = () => mockResponse(BEST_DEALS)

export const getFeaturedProducts = () => mockResponse(FEATURED_PRODUCTS)

export const getComputerAccessories = () => mockResponse(COMPUTER_ACCESSORIES)

export const getProductLists = () => mockResponse(PRODUCT_LISTS)
