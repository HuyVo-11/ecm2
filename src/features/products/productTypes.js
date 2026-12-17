// Tab that shows the products of every type
export const ALL_TYPES = 'all'

export const filterByType = (products, type) => {
    return type === ALL_TYPES ? products : products.filter((product) => product.type === type)
}
