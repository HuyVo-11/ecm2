import {
    DELL_OPTIPLEX,
    GALAXY_S21,
    GAMING_HEADPHONES,
    HDMI_CABLE,
    POLAROID_TRIPOD,
    SMART_TV,
    TOZO_T6,
    WASHING_MACHINE,
} from './productNames'

import a71Phone from '@/assets/products/a71-phone.jpg'
import airConditioner from '@/assets/products/air-conditioner.jpg'
import beatsHeadphones from '@/assets/products/beats-headphones.jpg'
import blackHeadphones from '@/assets/products/black-headphones.jpg'
import blackPhone from '@/assets/products/black-phone.jpg'
import blackPrinter from '@/assets/products/black-printer.png'
import bluePhone from '@/assets/products/blue-phone.jpg'
import indoorCamera from '@/assets/products/indoor-camera.jpg'
import monitor from '@/assets/products/monitor.jpg'
import redKeyboard from '@/assets/products/red-keyboard.jpg'
import remoteDrone from '@/assets/products/remote-drone.jpg'
import smartTv from '@/assets/products/smart-tv.jpg'
import washingMachine from '@/assets/products/washing-machine.png'
import webcam from '@/assets/products/webcam.jpg'
import whitePrinter from '@/assets/products/white-printer.jpg'

// `type` is what the picture shows; the tabs filter by it. Products without one show only under
// "all".
export const FEATURED_PRODUCTS = {
    currency: 'USD',
    products: [
        {
            id: 'tozo-t6-a71-phone',
            name: TOZO_T6,
            image: a71Phone,
            price: 70,
            rating: 5,
            reviewCount: 738,
            type: 'smartphone',
            badges: [{ type: 'hot' }],
        },
        {
            id: 'samsung-galaxy-s21-blue-phone',
            name: GALAXY_S21,
            image: bluePhone,
            price: 2300,
            rating: 5,
            reviewCount: 536,
            type: 'smartphone',
        },
        {
            id: 'amazon-basics-hdmi-air-conditioner',
            name: HDMI_CABLE,
            image: airConditioner,
            price: 360,
            rating: 5,
            reviewCount: 423,
            badges: [{ type: 'bestDeals' }],
        },
        {
            id: 'portable-washing-machine-black-headphones',
            name: WASHING_MACHINE,
            image: blackHeadphones,
            price: 80,
            rating: 4,
            reviewCount: 816,
            type: 'headphone',
        },
        {
            id: 'gaming-headphones-remote-drone',
            name: GAMING_HEADPHONES,
            image: remoteDrone,
            price: 1500,
            rating: 5,
            reviewCount: 647,
        },
        {
            id: 'polaroid-tripod-smart-tv',
            name: POLAROID_TRIPOD,
            image: smartTv,
            price: 1200,
            oldPrice: 1600,
            rating: 4,
            reviewCount: 877,
            type: 'tv',
            badges: [{ type: 'discount', rate: 0.25 }],
        },
        {
            id: 'dell-optiplex-monitor',
            name: DELL_OPTIPLEX,
            image: monitor,
            price: 250,
            rating: 5,
            reviewCount: 426,
        },
        {
            id: 'smart-tv-4k-black-phone',
            name: SMART_TV,
            image: blackPhone,
            price: 220,
            rating: 5,
            reviewCount: 583,
            type: 'smartphone',
            badges: [{ type: 'sale' }],
        },
    ],
}

export const COMPUTER_ACCESSORIES = {
    currency: 'USD',
    products: [
        {
            id: 'amazon-basics-hdmi-beats-headphones',
            name: HDMI_CABLE,
            image: beatsHeadphones,
            price: 360,
            rating: 4,
            reviewCount: 994,
            type: 'headphone',
            badges: [{ type: 'bestDeals' }],
        },
        {
            id: 'portable-washing-machine-black-headphones',
            name: WASHING_MACHINE,
            image: blackHeadphones,
            price: 80,
            rating: 5,
            reviewCount: 798,
            type: 'headphone',
        },
        {
            id: 'tozo-t6-red-keyboard',
            name: TOZO_T6,
            image: redKeyboard,
            price: 70,
            rating: 5,
            reviewCount: 600,
            type: 'keyboardMouse',
            badges: [{ type: 'hot' }],
        },
        {
            id: 'dell-optiplex-black-printer',
            name: DELL_OPTIPLEX,
            image: blackPrinter,
            price: 250,
            rating: 5,
            reviewCount: 492,
            type: 'printer',
        },
        {
            id: 'samsung-galaxy-s21-indoor-camera',
            name: GALAXY_S21,
            image: indoorCamera,
            price: 2300,
            rating: 4,
            reviewCount: 740,
            type: 'webcam',
        },
        {
            id: 'smart-tv-4k-webcam',
            name: SMART_TV,
            image: webcam,
            price: 220,
            rating: 4,
            reviewCount: 556,
            type: 'webcam',
            badges: [{ type: 'sale' }],
        },
        {
            id: 'gaming-headphones-white-printer',
            name: GAMING_HEADPHONES,
            image: whitePrinter,
            price: 1500,
            rating: 4,
            reviewCount: 536,
            type: 'printer',
        },
        {
            id: 'polaroid-tripod-washing-machine',
            name: POLAROID_TRIPOD,
            image: washingMachine,
            price: 1200,
            oldPrice: 1600,
            rating: 4,
            reviewCount: 423,
            badges: [{ type: 'discount', rate: 0.25 }],
        },
    ],
}
