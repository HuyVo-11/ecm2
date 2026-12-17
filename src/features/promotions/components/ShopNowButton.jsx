import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'

const ICON_SIZES = { medium: 20, large: 24 }

// "Shop now" of every banner. Takes the props of `Button`.
const ShopNowButton = ({ size = 'medium', ...rest }) => {
    const { t } = useTranslation()

    return (
        <Button size={size} {...rest}>
            {t('common.shopNow')}
            <ArrowRightIcon size={ICON_SIZES[size]} aria-hidden="true" />
        </Button>
    )
}

export default ShopNowButton
