import { getCategories, getShowcaseCategories } from '@/services/categories'

export const fetchCategories = () => getCategories()

export const fetchShowcaseCategories = () => getShowcaseCategories()
