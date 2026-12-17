import { XIcon } from '@phosphor-icons/react/X'
import { useTranslation } from 'react-i18next'

import PriceTag from '@/components/PriceTag/PriceTag'

import styles from './CartSummaryItem.module.scss'

const CartSummaryItem = ({ item, currency, onRemove }) => {
    const { t } = useTranslation()
    const { name, image, quantity, price } = item

    return (
        <li className={styles.item}>
            <img
                src={image}
                alt=""
                width="80"
                height="80"
                className={styles.image}
            />
            <div className={styles.info}>
                <p className={styles.name}>{name}</p>
                <p className={styles.quantity}>
                    {t('cart.summary.quantity', { quantity })}{' '}
                    <PriceTag price={price} currency={currency} />
                </p>
            </div>
            <button
                type="button"
                className={styles.remove}
                aria-label={t('cart.summary.remove', { name })}
                onClick={onRemove}
            >
                <XIcon size={16} aria-hidden="true" />
            </button>
        </li>
    )
}

export default CartSummaryItem
