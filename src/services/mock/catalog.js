import { BEST_DEALS } from './bestDeals'
import { PRODUCT_LISTS } from './productLists'
import { DELL_OPTIPLEX, HDMI_CABLE, TOZO_T6, WASHING_MACHINE } from './productNames'
import { COMPUTER_ACCESSORIES, FEATURED_PRODUCTS } from './productSections'
import { BANNERS, HERO_SLIDES } from './promotions'

import smartphone from '@/assets/categories/smartphone.jpg'
import macbookPro from '@/assets/home/macbook-pro.png'
import pixel6Pro from '@/assets/home/pixel-6-pro.png'
import trueWirelessEarbuds from '@/assets/home/true-wireless-earbuds.png'
import smartWatch from '@/assets/news/news-smart-watch.jpg'
import airConditioner from '@/assets/products/air-conditioner.jpg'
import blackMonitor from '@/assets/products/black-monitor.jpg'
import curvedMonitor from '@/assets/products/curved-monitor.jpg'
import desktopComputer from '@/assets/products/desktop-computer.jpg'
import greenPhone from '@/assets/products/green-phone.jpg'
import macbookAir from '@/assets/products/macbook-air.jpg'
import purpleIphone from '@/assets/products/purple-iphone.jpg'
import speaker from '@/assets/products/speaker.jpg'
import washingMachine from '@/assets/products/washing-machine.png'
import webcam from '@/assets/products/webcam.jpg'
import whiteDrone from '@/assets/products/white-drone.jpg'
import whitePrinter from '@/assets/products/white-printer.jpg'

const HOME_PRODUCTS = [
    ...FEATURED_PRODUCTS.products,
    ...COMPUTER_ACCESSORIES.products,
    BEST_DEALS.mainDeal,
    ...BEST_DEALS.products,
    ...PRODUCT_LISTS.lists.flatMap(({ products }) => products),
]

// Reversed: where the home page has an id twice, the first one counts
const HOME_PRODUCTS_BY_ID = new Map(
    HOME_PRODUCTS.toReversed().map((product) => [product.id, product]),
)

// Product of the home page with what only the catalog knows. Stars in `details` are for products
// that have none there.
const fromHome = (id, details) => ({ ...details, ...HOME_PRODUCTS_BY_ID.get(id) })

const fromBanner = ({ productId, image, price }, details) => ({
    id: productId,
    image,
    price,
    ...details,
})

const XBOX_SLIDE = HERO_SLIDES.slides.find(({ key }) => key === 'xbox')
const { flipbuds, xiaomi, macbook, earbuds, watch } = BANNERS.banners

// In popular order. The category is what the picture shows, the brand is the one in the name: a
// product whose name has none has no brand.
export const CATALOG = {
    currency: 'USD',
    products: [
        // The first page of the design
        fromHome('tozo-t6-a71-phone', {
            category: 'smartphone',
            brand: 'TOZO',
            tags: [],
        }),
        fromHome('samsung-galaxy-s21-blue-phone', {
            category: 'smartphone',
            brand: 'Samsung',
            tags: ['Samsung'],
        }),
        {
            id: 'amazon-basics-hdmi-curved-monitor',
            name: HDMI_CABLE,
            image: curvedMonitor,
            price: 360,
            rating: 5,
            reviewCount: 423,
            badges: [{ type: 'bestDeals' }],
            category: 'computer-laptop',
            brand: 'Amazon Basics',
            tags: ['Game'],
        },
        fromHome('portable-washing-machine-black-headphones', {
            category: 'headphone',
            tags: [],
        }),
        fromHome('gaming-headphones-remote-drone', {
            category: 'camera-photo',
            tags: ['Game'],
        }),
        fromHome('polaroid-tripod-smart-tv', {
            category: 'tv-homes-appliances',
            brand: 'Polaroid',
            tags: ['TV', 'Smart TV'],
        }),
        fromHome('dell-optiplex-monitor', {
            category: 'computer-laptop',
            brand: 'Dell',
            tags: [],
        }),
        fromHome('smart-tv-4k-black-phone', {
            category: 'smartphone',
            tags: ['TV', 'Smart TV'],
        }),
        fromHome('amazon-basics-hdmi-beats-headphones', {
            category: 'headphone',
            brand: 'Amazon Basics',
            tags: [],
        }),
        fromHome('xbox-series-s-playstation-5', {
            category: 'gaming-console',
            brand: 'Microsoft',
            tags: ['Game', 'SSD'],
        }),
        fromHome('tozo-t6-red-keyboard', {
            category: 'computer-accessories',
            brand: 'TOZO',
            tags: [],
        }),
        fromHome('dell-optiplex-black-printer', {
            category: 'computer-accessories',
            brand: 'Dell',
            tags: [],
        }),
        fromHome('samsung-galaxy-s21-indoor-camera', {
            category: 'computer-accessories',
            brand: 'Samsung',
            tags: ['Samsung'],
        }),
        fromHome('smart-tv-4k-webcam', {
            category: 'computer-accessories',
            tags: ['TV', 'Smart TV'],
        }),
        fromHome('gaming-headphones-white-printer', {
            category: 'computer-accessories',
            tags: ['Game'],
        }),
        fromHome('polaroid-tripod-washing-machine', {
            category: 'tv-homes-appliances',
            brand: 'Polaroid',
            tags: [],
        }),
        {
            id: 'tozo-t6-black-monitor',
            name: TOZO_T6,
            image: blackMonitor,
            price: 70,
            oldPrice: 75,
            rating: 5,
            reviewCount: 738,
            badges: [{ type: 'hot' }],
            category: 'computer-laptop',
            brand: 'TOZO',
            tags: [],
        },
        fromHome('simple-mobile-4g-black-phone', {
            rating: 4,
            reviewCount: 312,
            category: 'smartphone',
            brand: 'Simple Mobile',
            tags: [],
        }),
        fromHome('amazon-basics-hdmi-air-conditioner', {
            category: 'tv-homes-appliances',
            brand: 'Amazon Basics',
            tags: [],
        }),
        fromHome('smart-tv-4k-game-controllers', {
            rating: 4,
            reviewCount: 268,
            category: 'gaming-console',
            tags: ['Game', 'TV', 'Smart TV'],
        }),
        {
            id: 'amazon-basics-hdmi-green-phone',
            name: HDMI_CABLE,
            image: greenPhone,
            price: 360,
            rating: 4,
            reviewCount: 994,
            badges: [{ type: 'bestDeals' }],
            category: 'smartphone',
            brand: 'Amazon Basics',
            tags: [],
        },
        {
            id: 'dell-optiplex-macbook-pro',
            name: DELL_OPTIPLEX,
            image: macbookPro,
            price: 250,
            rating: 5,
            reviewCount: 492,
            category: 'computer-laptop',
            brand: 'Dell',
            tags: ['Macbook'],
        },
        {
            id: 'portable-washing-machine-purple-iphone',
            name: WASHING_MACHINE,
            image: purpleIphone,
            price: 80,
            oldPrice: 124,
            rating: 5,
            reviewCount: 798,
            category: 'smartphone',
            tags: ['iPhone'],
        },
        {
            id: 'tozo-t6-macbook-air',
            name: TOZO_T6,
            image: macbookAir,
            price: 70,
            rating: 5,
            reviewCount: 600,
            badges: [{ type: 'hot' }],
            category: 'computer-laptop',
            brand: 'TOZO',
            tags: ['Macbook'],
        },

        // The other products of Best Deals
        fromHome('sony-dschx8-black-headphones', {
            rating: 5,
            reviewCount: 451,
            category: 'headphone',
            brand: 'Sony',
            tags: [],
        }),
        fromHome('dell-optiplex-blue-phone', {
            rating: 4,
            reviewCount: 187,
            category: 'smartphone',
            brand: 'Dell',
            tags: [],
        }),
        fromHome('portable-washing-machine-remote-drone', {
            rating: 3,
            reviewCount: 96,
            category: 'camera-photo',
            tags: [],
        }),
        fromHome('carburetor-2100-desktop-computer', {
            rating: 4,
            reviewCount: 143,
            category: 'computer-laptop',
            tags: [],
        }),
        fromHome('jbl-flip-4-indoor-camera', {
            rating: 5,
            reviewCount: 529,
            category: 'camera-photo',
            brand: 'JBL',
            tags: ['Speaker'],
        }),
        fromHome('bose-sport-earbuds-white-drone', {
            rating: 5,
            reviewCount: 374,
            category: 'camera-photo',
            brand: 'Bose',
            tags: [],
        }),

        // The banners
        fromBanner(XBOX_SLIDE, {
            name: 'Xbox Consoles',
            rating: 5,
            reviewCount: 812,
            category: 'gaming-console',
            brand: 'Microsoft',
            tags: ['Game'],
        }),
        fromBanner(flipbuds, {
            name: 'Xiaomi FlipBuds Pro',
            rating: 4,
            reviewCount: 265,
            category: 'mobile-accessories',
            brand: 'Xiaomi',
            tags: [],
        }),
        fromBanner(xiaomi, {
            name: 'Xiaomi Mi 11 Ultra 12GB+256GB',
            rating: 5,
            reviewCount: 347,
            category: 'smartphone',
            brand: 'Xiaomi',
            tags: [],
        }),
        fromBanner(macbook, {
            name: 'Macbook Pro',
            rating: 5,
            reviewCount: 921,
            category: 'computer-laptop',
            brand: 'Apple',
            tags: ['Macbook', 'SSD'],
        }),
        fromBanner(earbuds, {
            name: 'Xiaomi True Wireless Earbuds',
            rating: 4,
            reviewCount: 418,
            category: 'headphone',
            brand: 'Xiaomi',
            tags: [],
        }),
        fromBanner(watch, {
            name: watch.name,
            rating: 5,
            reviewCount: 684,
            category: 'watches-accessories',
            brand: 'Apple',
            tags: [],
        }),

        // The product lists
        fromHome('bose-sport-earbuds-webcam', {
            rating: 4,
            reviewCount: 158,
            category: 'computer-accessories',
            brand: 'Bose',
            tags: [],
        }),
        fromHome('simple-mobile-4g-blue-phone', {
            rating: 3,
            reviewCount: 74,
            category: 'smartphone',
            brand: 'Simple Mobile',
            tags: [],
        }),
        fromHome('smart-tv-4k-red-keyboard', {
            rating: 4,
            reviewCount: 203,
            category: 'computer-accessories',
            tags: ['TV', 'Smart TV'],
        }),
        fromHome('samsung-galaxy-s21-playstation-5', {
            rating: 5,
            reviewCount: 637,
            category: 'gaming-console',
            brand: 'Samsung',
            tags: ['Game', 'Samsung'],
        }),
        fromHome('simple-mobile-5g-security-camera', {
            rating: 4,
            reviewCount: 119,
            category: 'camera-photo',
            brand: 'Simple Mobile',
            tags: [],
        }),
        fromHome('sony-dschx8-a71-phone', {
            rating: 5,
            reviewCount: 288,
            category: 'smartphone',
            brand: 'Sony',
            tags: [],
        }),
        fromHome('portable-washing-machine-smart-tv', {
            rating: 5,
            reviewCount: 506,
            category: 'tv-homes-appliances',
            tags: ['TV', 'Smart TV'],
        }),
        fromHome('sony-dschx8-white-drone', {
            rating: 5,
            reviewCount: 392,
            category: 'camera-photo',
            brand: 'Sony',
            tags: [],
        }),
        fromHome('dell-optiplex-speaker', {
            rating: 5,
            reviewCount: 231,
            category: 'tv-homes-appliances',
            brand: 'Dell',
            tags: ['Speaker'],
        }),
        fromHome('tozo-t6-black-phone', {
            rating: 4,
            reviewCount: 65,
            category: 'smartphone',
            brand: 'TOZO',
            tags: [],
        }),
        fromHome('jbl-flip-4-white-printer', {
            rating: 4,
            reviewCount: 88,
            category: 'computer-accessories',
            brand: 'JBL',
            tags: ['Speaker'],
        }),
        fromHome('wyze-cam-pan-game-controllers', {
            rating: 3,
            reviewCount: 52,
            category: 'gaming-console',
            brand: 'Wyze',
            tags: ['Game'],
        }),

        // Only in the shop: together with the others they cover every category, brand and tag
        {
            id: 'oneplus-9-pro-green',
            name: 'OnePlus 9 Pro 5G Smartphone 256GB, Pine Green',
            image: greenPhone,
            price: 899,
            oldPrice: 969,
            rating: 5,
            reviewCount: 476,
            category: 'smartphone',
            brand: 'OnePlus',
            tags: [],
        },
        {
            id: 'google-pixel-6-128gb',
            name: 'Google Pixel 6 5G Android Phone 128GB',
            image: pixel6Pro,
            price: 599,
            rating: 4,
            reviewCount: 359,
            category: 'smartphone',
            brand: 'Google',
            tags: [],
        },
        {
            id: 'hp-deskjet-wireless-printer',
            name: 'HP DeskJet All-in-One Wireless Color Printer',
            image: whitePrinter,
            price: 89,
            rating: 4,
            reviewCount: 1204,
            category: 'computer-accessories',
            brand: 'HP',
            tags: [],
        },
        {
            id: 'lg-dual-inverter-air-conditioner',
            name: 'LG Dual Inverter Wall Air Conditioner',
            image: airConditioner,
            price: 549,
            rating: 5,
            reviewCount: 173,
            category: 'tv-homes-appliances',
            brand: 'LG',
            tags: [],
        },
        {
            id: 'panasonic-washing-machine-microwave-set',
            name: 'Panasonic Twin Tub Washing Machine with Free Microwave',
            image: washingMachine,
            price: 429,
            rating: 4,
            reviewCount: 91,
            category: 'tv-homes-appliances',
            brand: 'Panasonic',
            tags: ['Microwave'],
        },
        {
            id: 'symphony-bluetooth-speaker',
            name: 'Symphony Portable Bluetooth Speaker',
            image: speaker,
            price: 18,
            rating: 3,
            reviewCount: 140,
            category: 'tv-homes-appliances',
            brand: 'Symphony',
            tags: ['Speaker'],
        },
        {
            id: 'intel-core-i7-all-in-one-computer',
            name: 'Intel Core i7 All-in-One Desktop Computer, 1TB SSD, 8GB Graphics Card',
            image: desktopComputer,
            price: 1350,
            rating: 5,
            reviewCount: 227,
            category: 'computer-laptop',
            brand: 'Intel',
            tags: ['SSD', 'Graphics Card'],
        },
        {
            id: 'asus-full-hd-webcam',
            name: 'Asus Full HD Webcam for Asus Laptops',
            image: webcam,
            price: 49,
            rating: 4,
            reviewCount: 315,
            category: 'computer-accessories',
            brand: 'Asus',
            tags: ['Asus Laptops'],
        },
        {
            id: 'dji-phantom-gps-drone',
            name: 'DJI Phantom 4 Drone with GPS Navigation and 4K Camera',
            image: whiteDrone,
            price: 1199,
            rating: 5,
            reviewCount: 268,
            category: 'gps-navigation',
            brand: 'DJI',
            tags: [],
        },
        {
            id: 'apple-watch-se',
            name: 'Apple Watch SE, 40mm Aluminum Case',
            image: smartWatch,
            price: 249,
            rating: 4,
            reviewCount: 543,
            category: 'wearable-technology',
            brand: 'Apple',
            tags: [],
        },
        {
            id: 'samsung-earbuds-power-bank-case',
            name: 'Samsung Wireless Earbuds with Power Bank Charging Case',
            image: trueWirelessEarbuds,
            price: 79,
            oldPrice: 99,
            rating: 4,
            reviewCount: 402,
            category: 'mobile-accessories',
            brand: 'Samsung',
            tags: ['Power Bank', 'Samsung'],
        },
        {
            id: 'samsung-galaxy-z-fold2',
            name: 'Samsung Galaxy Z Fold2 5G, Phone and Tablet in One',
            image: smartphone,
            price: 1799,
            rating: 5,
            reviewCount: 196,
            category: 'smartphone',
            brand: 'Samsung',
            tags: ['Tablet', 'Samsung'],
        },
    ],
}
