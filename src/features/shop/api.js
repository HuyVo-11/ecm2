import { searchProducts } from '@/services/products'

import { PRODUCTS_PER_PAGE } from './constants'

export const fetchShopProducts = (choices) => {
    return searchProducts({ ...choices, pageSize: PRODUCTS_PER_PAGE })
}
