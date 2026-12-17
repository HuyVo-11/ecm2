import {
    BOSE,
    DELL_OPTIPLEX,
    GALAXY_12_MINI,
    GALAXY_S21,
    JBL_FLIP_4,
    SIMPLE_MOBILE_4G,
    SMART_TV,
    SONY_DSCHX8,
    TOZO_T6,
    WASHING_MACHINE,
    WYZE_CAM,
} from './productNames'

import a71Phone from '@/assets/products/a71-phone.jpg'
import blackPhone from '@/assets/products/black-phone.jpg'
import bluePhone from '@/assets/products/blue-phone.jpg'
import gameControllers from '@/assets/products/game-controllers.jpg'
import playstation5 from '@/assets/products/playstation-5.jpg'
import redKeyboard from '@/assets/products/red-keyboard.jpg'
import securityCamera from '@/assets/products/security-camera.jpg'
import smartTv from '@/assets/products/smart-tv.jpg'
import speaker from '@/assets/products/speaker.jpg'
import webcam from '@/assets/products/webcam.jpg'
import whiteDrone from '@/assets/products/white-drone.jpg'
import whitePrinter from '@/assets/products/white-printer.jpg'

// Titles are in the locale files, by key
export const PRODUCT_LISTS = {
    currency: 'USD',
    lists: [
        {
            key: 'flashSale',
            products: [
                {
                    id: 'bose-sport-earbuds-webcam',
                    name: BOSE,
                    image: webcam,
                    price: 1500,
                },
                {
                    id: 'simple-mobile-4g-blue-phone',
                    name: SIMPLE_MOBILE_4G,
                    image: bluePhone,
                    price: 1500,
                },
                {
                    id: 'smart-tv-4k-red-keyboard',
                    name: SMART_TV,
                    image: redKeyboard,
                    price: 1500,
                },
            ],
        },
        {
            key: 'bestSellers',
            products: [
                {
                    id: 'samsung-galaxy-s21-playstation-5',
                    name: GALAXY_S21,
                    image: playstation5,
                    price: 1500,
                },
                {
                    id: 'simple-mobile-5g-security-camera',
                    name: GALAXY_12_MINI,
                    image: securityCamera,
                    price: 1500,
                },
                {
                    id: 'sony-dschx8-a71-phone',
                    name: SONY_DSCHX8,
                    image: a71Phone,
                    price: 1500,
                },
            ],
        },
        {
            key: 'topRated',
            products: [
                {
                    id: 'portable-washing-machine-smart-tv',
                    name: WASHING_MACHINE,
                    image: smartTv,
                    price: 1500,
                },
                {
                    id: 'sony-dschx8-white-drone',
                    name: SONY_DSCHX8,
                    image: whiteDrone,
                    price: 1500,
                },
                {
                    id: 'dell-optiplex-speaker',
                    name: DELL_OPTIPLEX,
                    image: speaker,
                    price: 1500,
                },
            ],
        },
        {
            key: 'newArrival',
            products: [
                {
                    id: 'tozo-t6-black-phone',
                    name: TOZO_T6,
                    image: blackPhone,
                    price: 1500,
                },
                {
                    id: 'jbl-flip-4-white-printer',
                    name: JBL_FLIP_4,
                    image: whitePrinter,
                    price: 1500,
                },
                {
                    id: 'wyze-cam-pan-game-controllers',
                    name: WYZE_CAM,
                    image: gameControllers,
                    price: 1500,
                },
            ],
        },
    ],
}
