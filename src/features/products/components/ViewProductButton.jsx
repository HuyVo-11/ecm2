import { EyeIcon } from '@phosphor-icons/react/Eye'
import { useTranslation } from 'react-i18next'

import IconButton from '@/components/IconButton/IconButton'
import { getProductPath } from '@/utils/paths'

// Eye that opens a product. `variant` is the look of the `IconButton`.
const ViewProductButton = ({ product, variant }) => {
    const { t } = useTranslation()

    return (
        <IconButton
            label={t('products.view', { name: product.name })}
            variant={variant}
            to={getProductPath(product.id)}
        >
            <EyeIcon size={24} aria-hidden="true" />
        </IconButton>
    )
}

export default ViewProductButton
