import {
    BOSE,
    CARBURETOR,
    DELL_OPTIPLEX,
    JBL_FLIP_4,
    SIMPLE_MOBILE_4G,
    SMART_TV,
    SONY_DSCHX8,
    WASHING_MACHINE,
    XBOX_SERIES_S,
} from './productNames'

import blackHeadphones from '@/assets/products/black-headphones.jpg'
import blackPhone from '@/assets/products/black-phone.jpg'
import bluePhone from '@/assets/products/blue-phone.jpg'
import desktopComputer from '@/assets/products/desktop-computer.jpg'
import gameControllers from '@/assets/products/game-controllers.jpg'
import indoorCamera from '@/assets/products/indoor-camera.jpg'
import playstation5 from '@/assets/products/playstation-5.jpg'
import remoteDrone from '@/assets/products/remote-drone.jpg'
import whiteDrone from '@/assets/products/white-drone.jpg'

const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

// Counted from the moment the page is loaded, so the deals start again on reload
const ENDS_AT = Date.now() + 16 * DAY + 21 * HOUR + 57 * MINUTE + 23 * SECOND

// `endsAt` is a time in ms since 1970. `mainDeal` is the large one; its description is given in
// each language of the shop.
export const BEST_DEALS = {
    currency: 'USD',
    endsAt: ENDS_AT,
    mainDeal: {
        id: 'xbox-series-s-playstation-5',
        name: XBOX_SERIES_S,
        image: playstation5,
        price: 442.12,
        oldPrice: 865.99,
        rating: 5,
        reviewCount: 52677,
        description: {
            vi: 'Các trò chơi được phát triển cho Xbox Series X|S có tốc độ tải và hình ảnh vượt trội.',
            en: 'Games built using the Xbox Series X|S development kit showcase unparalleled load times, visuals.',
        },
        badges: [{ type: 'discount', rate: 0.32 }, { type: 'hot' }],
    },
    products: [
        {
            id: 'bose-sport-earbuds-white-drone',
            name: BOSE,
            image: whiteDrone,
            price: 2300,
            isSoldOut: true,
        },
        {
            id: 'simple-mobile-4g-black-phone',
            name: SIMPLE_MOBILE_4G,
            image: blackPhone,
            price: 220,
        },
        {
            id: 'smart-tv-4k-game-controllers',
            name: SMART_TV,
            image: gameControllers,
            price: 150,
            oldPrice: 865,
            badges: [{ type: 'discount', rate: 0.19 }],
        },
        {
            id: 'sony-dschx8-black-headphones',
            name: SONY_DSCHX8,
            image: blackHeadphones,
            price: 1200,
        },
        {
            id: 'dell-optiplex-blue-phone',
            name: DELL_OPTIPLEX,
            image: bluePhone,
            price: 299,
        },
        {
            id: 'portable-washing-machine-remote-drone',
            name: WASHING_MACHINE,
            image: remoteDrone,
            price: 70,
            oldPrice: 865.99,
        },
        {
            id: 'carburetor-2100-desktop-computer',
            name: CARBURETOR,
            image: desktopComputer,
            price: 160,
            badges: [{ type: 'hot' }],
        },
        {
            id: 'jbl-flip-4-indoor-camera',
            name: JBL_FLIP_4,
            image: indoorCamera,
            price: 250,
            oldPrice: 360,
            badges: [{ type: 'discount', rate: 0.32 }],
        },
    ],
}
