import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'

import { SHOP_NOW_ICON_SIZES } from '../constants'

// "Shop now" of every banner. Takes the props of `Button`.
const ShopNowButton = ({ size = 'medium', ...rest }) => {
    const { t } = useTranslation()

    return (
        <Button size={size} {...rest}>
            {t('common.shopNow')}
            <ArrowRightIcon size={SHOP_NOW_ICON_SIZES[size]} aria-hidden="true" />
        </Button>
    )
}

export default ShopNowButton
