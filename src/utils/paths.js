export function getCategoryPath(slug, brand) {
  const path = `/categories/${slug}`
  return brand ? `${path}?${new URLSearchParams({ brand })}` : path
}

export function getProductPath(id) {
  return `/products/${id}`
}

export function getSearchPath(query) {
  return `/search?${new URLSearchParams({ q: query })}`
}
