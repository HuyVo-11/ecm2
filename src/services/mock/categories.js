import discountPhone from '@/assets/catalog/discount-phone.png'
import galaxy12Mini from '@/assets/catalog/featured-galaxy-12-mini.png'
import samsungGalaxyS21 from '@/assets/catalog/featured-samsung-galaxy-s21.png'
import sonyDschx8 from '@/assets/catalog/featured-sony-dschx8.png'

const SMARTPHONE_FEATURED = {
  currency: 'USD',
  brands: [
    'iPhone',
    'Samsung',
    'Realme',
    'Xiaomi',
    'Oppo',
    'Vivo',
    'OnePlus',
    'Huawei',
    'Infinix',
    'Tecno',
  ],
  products: [
    {
      id: 'samsung-galaxy-s21-5g',
      name: 'Samsung Electronics Samsung Galaxy S21 5G',
      image: samsungGalaxyS21,
      price: 160,
    },
    {
      id: 'simple-mobile-galaxy-12-mini',
      name: 'Simple Mobile 5G LTE Galaxy 12 Mini 512GB Gaming Phone',
      image: galaxy12Mini,
      price: 1500,
    },
    {
      id: 'sony-dschx8',
      name: 'Sony DSCHX8 High Zoom Point & Shoot Camera',
      image: sonyDschx8,
      price: 2300,
      oldPrice: 3200,
    },
  ],
  discount: { rate: 0.21, startingPrice: 99, image: discountPhone },
}

// Names are in the locale files, by slug. `featured` is the content of the side panel.
export const CATEGORIES = [
  { slug: 'computer-laptop' },
  { slug: 'computer-accessories' },
  { slug: 'smartphone', featured: SMARTPHONE_FEATURED },
  { slug: 'headphone' },
  { slug: 'mobile-accessories' },
  { slug: 'gaming-console' },
  { slug: 'camera-photo' },
  { slug: 'tv-homes-appliances' },
  { slug: 'watches-accessories' },
  { slug: 'gps-navigation' },
  { slug: 'wearable-technology' },
]
