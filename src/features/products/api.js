import {
    getBestDeals,
    getComputerAccessories,
    getFeaturedProducts,
    getProductLists,
} from '@/services/products'

export const fetchBestDeals = () => getBestDeals()

export const fetchFeaturedProducts = () => getFeaturedProducts()

export const fetchComputerAccessories = () => getComputerAccessories()

export const fetchProductLists = () => getProductLists()
