import flipbudsPro from '@/assets/home/flipbuds-pro.png'
import homepodMini from '@/assets/home/homepod-mini.png'
import macbookPro from '@/assets/home/macbook-pro.png'
import pixel6Pro from '@/assets/home/pixel-6-pro.png'
import sideElectronics from '@/assets/home/side-electronics.jpg'
import trueWirelessEarbuds from '@/assets/home/true-wireless-earbuds.png'
import xbox from '@/assets/home/xbox.png'
import xiaomiMi11 from '@/assets/home/xiaomi-mi-11.png'
import appleWatch from '@/assets/products/apple-watch.jpg'

const CURRENCY = 'USD'

// Offers shown both in a hero slide and in a banner. `saving` is the amount named in the tag.
const MACBOOK = { productId: 'macbook-pro', image: macbookPro, price: 1999, saving: 200 }
const HOMEPOD = { productId: 'apple-homepod-mini', image: homepodMini }

// Texts of slides and banners are in the locale files, by key. An offer without a price shows none.
export const HERO_SLIDES = {
    currency: CURRENCY,
    slides: [
        { key: 'xbox', productId: 'xbox-consoles', image: xbox, price: 299 },
        { key: 'macbook', ...MACBOOK },
        { key: 'homepod', ...HOMEPOD },
    ],
}

// A banner is about one product, or about a category with a discount
export const BANNERS = {
    currency: CURRENCY,
    banners: {
        pixel: { productId: 'google-pixel-6-pro', image: pixel6Pro, discountRate: 0.29 },
        flipbuds: { productId: 'xiaomi-flipbuds-pro', image: flipbudsPro, price: 299 },
        homepod: HOMEPOD,
        xiaomi: { productId: 'xiaomi-mi-11-ultra', image: xiaomiMi11, price: 590 },
        macbook: MACBOOK,
        earbuds: {
            productId: 'xiaomi-true-wireless-earbuds',
            image: trueWirelessEarbuds,
            price: 299,
        },
        // Sold in the banner itself, so it has the name of the product
        watch: {
            productId: 'apple-watch-series-7',
            name: 'Apple Watch Series 7',
            image: appleWatch,
            price: 299,
        },
        electronics: {
            categorySlug: 'computer-accessories',
            image: sideElectronics,
            discountRate: 0.32,
        },
        smartphones: { categorySlug: 'smartphone', discountRate: 0.37 },
    },
}
