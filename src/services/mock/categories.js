import discountPhone from '@/assets/catalog/discount-phone.png'
import galaxy12Mini from '@/assets/catalog/featured-galaxy-12-mini.png'
import samsungGalaxyS21 from '@/assets/catalog/featured-samsung-galaxy-s21.png'
import sonyDschx8 from '@/assets/catalog/featured-sony-dschx8.png'
import accessories from '@/assets/categories/accessories.jpg'
import cameraPhoto from '@/assets/categories/camera-photo.jpg'
import computerLaptop from '@/assets/categories/computer-laptop.jpg'
import headphones from '@/assets/categories/headphones.png'
import smartphone from '@/assets/categories/smartphone.jpg'
import tvHomes from '@/assets/categories/tv-homes.jpg'
import flipbudsPro from '@/assets/home/flipbuds-pro.png'
import playstation5 from '@/assets/products/playstation-5.jpg'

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

// Categories shown with a picture on the home page, in order
export const SHOWCASE_CATEGORIES = [
    { slug: 'computer-laptop', image: computerLaptop },
    { slug: 'smartphone', image: smartphone },
    { slug: 'headphone', image: headphones },
    { slug: 'computer-accessories', image: accessories },
    { slug: 'camera-photo', image: cameraPhoto },
    { slug: 'tv-homes-appliances', image: tvHomes },
    { slug: 'gaming-console', image: playstation5 },
    { slug: 'mobile-accessories', image: flipbudsPro },
]
