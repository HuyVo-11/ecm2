import { POPULAR_TAGS } from '@/constants'
import { getBrandKey } from '@/utils/brands'
import { getCategoryPath } from '@/utils/paths'

import { FILTER_BRANDS_BY_KEY, PRODUCT_SORTS } from './constants'
import { normalizePriceLimits, parsePrice } from './priceLimits'

// What the shopper can choose, without any choice made
export const NO_CHOICES = {
    category: null,
    words: '',
    min: null,
    max: null,
    brands: [],
    tag: null,
    sort: PRODUCT_SORTS[0],
    page: 1,
}

// Each brand once, spelled as in the filter when it is there
const parseBrands = (names) => {
    const brandsByKey = new Map()

    names.forEach((name) => {
        const key = getBrandKey(name)
        if (key) brandsByKey.set(key, FILTER_BRANDS_BY_KEY.get(key) ?? name.trim())
    })

    return [...brandsByKey.values()]
}

const parsePage = (text) => (/^\d+$/.test(text) ? Math.max(1, Number(text)) : NO_CHOICES.page)

// The choices in an address: `category` is the slug in its path, `search` its query. Values that are
// not valid are ignored.
export const parseShopChoices = (category, search) => {
    const params = new URLSearchParams(search)
    const tag = params.get('tag')
    const sort = params.get('sort')

    return {
        category,
        words: (params.get('q') ?? '').trim(),
        ...normalizePriceLimits({
            min: parsePrice(params.get('min') ?? ''),
            max: parsePrice(params.get('max') ?? ''),
        }),
        brands: parseBrands(params.getAll('brand')),
        tag: POPULAR_TAGS.includes(tag) ? tag : NO_CHOICES.tag,
        sort: PRODUCT_SORTS.includes(sort) ? sort : NO_CHOICES.sort,
        page: parsePage(params.get('page') ?? ''),
    }
}

// The address of the choices, without the default values. `allPath` is the page used when there is
// no category.
export const getShopPath = ({ category, words, min, max, brands, tag, sort, page }, allPath) => {
    const params = new URLSearchParams()

    if (words) params.set('q', words)
    if (min !== null) params.set('min', min)
    if (max !== null) params.set('max', max)
    brands.forEach((brand) => params.append('brand', brand))
    if (tag) params.set('tag', tag)
    if (sort !== NO_CHOICES.sort) params.set('sort', sort)
    if (page > 1) params.set('page', page)

    const path = category ? getCategoryPath(category) : allPath
    // Not `params.size`: some browsers still in use do not have it
    const query = params.toString()
    return query ? `${path}?${query}` : path
}

// The filters in use, as { kind, value }
export const getActiveFilters = ({ category, words, min, max, brands, tag }) => {
    return [
        category && { kind: 'category', value: category },
        words && { kind: 'words', value: words },
        (min !== null || max !== null) && { kind: 'price', value: { min, max } },
        ...brands.map((brand) => ({ kind: 'brand', value: brand })),
        tag && { kind: 'tag', value: tag },
    ].filter(Boolean)
}

// What changes in the choices when one active filter is removed
export const getRemoval = ({ brands }, { kind, value }) => {
    switch (kind) {
        case 'price':
            return { min: null, max: null }
        case 'brand':
            return { brands: brands.filter((brand) => brand !== value) }
        default:
            return { [kind]: NO_CHOICES[kind] }
    }
}
