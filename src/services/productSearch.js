import { getBrandKey } from '@/utils/brands'

const SORT_COMPARERS = {
    topRated: (a, b) => b.rating - a.rating,
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
}

const getSearchText = ({ name, brand = '', tags }) => [name, brand, ...tags].join(' ').toLowerCase()

// A product must match each kind of filter; null, '' and [] are no filter
export const filterProducts = (products, { category, words, min, max, brands, tag }) => {
    const brandKeys = new Set(brands.map(getBrandKey))
    const searchWords = words.toLowerCase().split(/\s+/).filter(Boolean)

    return products.filter((product) => {
        if (category && product.category !== category) return false
        if (min !== null && product.price < min) return false
        if (max !== null && product.price > max) return false
        if (brandKeys.size > 0 && !brandKeys.has(getBrandKey(product.brand ?? ''))) return false
        // A product has only a few tags
        if (tag && !product.tags.includes(tag)) return false
        if (searchWords.length === 0) return true

        const text = getSearchText(product)
        return searchWords.every((word) => text.includes(word))
    })
}

// "popular" is the order of the data; equal products keep it
export const sortProducts = (products, sort) => {
    const compare = SORT_COMPARERS[sort]
    return compare ? products.toSorted(compare) : products
}

export const findProducts = (products, { sort, page, pageSize, ...filters }) => {
    const found = sortProducts(filterProducts(products, filters), sort)
    const lastPage = Math.max(1, Math.ceil(found.length / pageSize))
    const shownPage = Math.min(page, lastPage)
    const start = (shownPage - 1) * pageSize

    return {
        products: found.slice(start, start + pageSize),
        total: found.length,
        page: shownPage,
    }
}
