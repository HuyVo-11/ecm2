export const getCategoryPath = (slug, brand) => {
    const path = `/categories/${slug}`
    return brand ? `${path}?${new URLSearchParams({ brand })}` : path
}

export const getProductPath = (id) => `/products/${id}`

export const getNewsPath = (id) => `/news/${id}`

export const getSearchPath = (query) => `/search?${new URLSearchParams({ q: query })}`
