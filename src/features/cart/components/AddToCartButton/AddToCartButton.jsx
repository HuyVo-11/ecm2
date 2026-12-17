import { ShoppingCartSimpleIcon } from '@phosphor-icons/react/ShoppingCartSimple'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'
import IconButton from '@/components/IconButton/IconButton'

import { useCartActions } from '../../hooks/useCartActions'

// Puts one unit of a product in the cart. `isIconOnly` is the round button over a picture, otherwise
// it has a text and fills its parent.
const AddToCartButton = ({ product, isIconOnly = false }) => {
    const { t } = useTranslation()
    const { addItem } = useCartActions()
    const label = t('cart.addProduct', { name: product.name })
    const isDisabled = Boolean(product.isSoldOut)
    const handleClick = () => addItem(product)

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
            {t('cart.add')}
            <ShoppingCartSimpleIcon size={20} aria-hidden="true" />
        </Button>
    )
}

export default AddToCartButton
