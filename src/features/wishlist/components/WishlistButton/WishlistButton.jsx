import { HeartIcon } from '@phosphor-icons/react/Heart'
import { useTranslation } from 'react-i18next'

import IconButton from '@/components/IconButton/IconButton'

import { useWishlist } from '../../hooks/useWishlist'

// Heart that saves a product. `variant` is the look of the `IconButton`.
const WishlistButton = ({ product, variant }) => {
    const { t } = useTranslation()
    const { savedIds, toggleSaved } = useWishlist()
    const isSaved = savedIds.has(product.id)

    return (
        <IconButton
            label={t('wishlist.save', { name: product.name })}
            variant={variant}
            isActive={isSaved}
            aria-pressed={isSaved}
            onClick={() => toggleSaved(product.id)}
        >
            <HeartIcon
                size={24}
                weight={isSaved ? 'fill' : 'regular'}
                aria-hidden="true"
            />
        </IconButton>
    )
}

export default WishlistButton
