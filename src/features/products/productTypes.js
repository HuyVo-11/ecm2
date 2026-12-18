import { ALL_PRODUCT_TYPES } from './constants'

export const filterByType = (products, type) => {
    return type === ALL_PRODUCT_TYPES
        ? products
        : products.filter((product) => product.type === type)
}
