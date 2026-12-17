import { ArrowsCounterClockwiseIcon } from '@phosphor-icons/react/ArrowsCounterClockwise'
import { HeadphonesIcon } from '@phosphor-icons/react/Headphones'
import { InfoIcon } from '@phosphor-icons/react/Info'
import { MapPinLineIcon } from '@phosphor-icons/react/MapPinLine'

// In the bottom bar on desktop, in the categories popup on smaller screens
export const HEADER_LINKS = [
    { to: '/track-order', labelKey: 'trackOrder.title', Icon: MapPinLineIcon },
    { to: '/compare', labelKey: 'compare.title', Icon: ArrowsCounterClockwiseIcon },
    { to: '/support', labelKey: 'support.title', Icon: HeadphonesIcon },
    { to: '/help', labelKey: 'help.title', Icon: InfoIcon },
]
