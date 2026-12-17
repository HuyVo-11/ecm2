import { CATEGORIES, SHOWCASE_CATEGORIES } from './mock/categories'
import { mockResponse } from './mock/mockResponse'

export const getCategories = () => mockResponse(CATEGORIES)

export const getShowcaseCategories = () => mockResponse(SHOWCASE_CATEGORIES)
