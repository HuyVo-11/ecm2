import { mockResponse } from './mock/mockResponse'
import { BANNERS, HERO_SLIDES } from './mock/promotions'

export const getHeroSlides = () => mockResponse(HERO_SLIDES)

export const getBanners = () => mockResponse(BANNERS)
