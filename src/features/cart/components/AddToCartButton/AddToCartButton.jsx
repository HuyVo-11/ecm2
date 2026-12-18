import { ShoppingCartSimpleIcon } from '@phosphor-icons/react/ShoppingCartSimple'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'
import IconButton from '@/components/IconButton/IconButton'

import { useCartActions } from '../../hooks/useCartActions'

// Puts one unit of a product in the cart. `isIconOnly` is the round button over a picture, otherwise
// it has a text and fills its parent; `isIconFirst` puts the icon before that text.
const AddToCartButton = ({ product, isIconOnly = false, isIconFirst = false }) => {
    const { t } = useTranslation()
    const { addItem } = useCartActions()
    const label = t('cart.addProduct', { name: product.name })
    const isDisabled = Boolean(product.isSoldOut)
    const handleClick = () => addItem(product)
    const icon = <ShoppingCartSimpleIcon size={20} aria-hidden="true" />

    if (isIconOnly) {
        return (
            <IconButton
                label={label}
                disabled={isDisabled}
                onClick={handleClick}
            >
                <ShoppingCartSimpleIcon size={24} aria-hidden="true" />
            </IconButton>
        )
    }

    return (
        <Button
            isFullWidth
            aria-label={label}
            disabled={isDisabled}
            onClick={handleClick}
        >
            {isIconFirst && icon}
            {t('cart.add')}
            {!isIconFirst && icon}
        </Button>
    )
}

export default AddToCartButton
