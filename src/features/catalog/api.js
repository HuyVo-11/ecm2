import { getCategories } from '@/services/categories'

export function fetchCategories() {
  return getCategories()
}
