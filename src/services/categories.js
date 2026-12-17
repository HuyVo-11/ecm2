import { CATEGORIES } from './mock/categories'
import { mockResponse } from './mock/mockResponse'

export function getCategories() {
  return mockResponse(CATEGORIES)
}
