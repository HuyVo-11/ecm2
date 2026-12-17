import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'
import LoadState from '@/components/LoadState/LoadState'
import PriceTag from '@/components/PriceTag/PriceTag'
import { formatTwoDigits } from '@/utils/formatNumber'

import { useCart } from '../../hooks/useCart'
import { useCartActions } from '../../hooks/useCartActions'
import CartSummaryItem from '../CartSummaryItem/CartSummaryItem'

import styles from './CartSummary.module.scss'

// Content of the cart popup
const CartSummary = () => {
    const { t, i18n } = useTranslation()
    const { status, items, count, subtotal, currency, reload } = useCart()
    const { removeItem } = useCartActions()
    const titleRef = useRef(null)

    // "Remove" and "Retry" disappear once used: the title takes the focus, so it stays in the popup
    const handleRemove = (id) => {
        removeItem(id)
        titleRef.current.focus()
    }

    const handleRetry = () => {
        reload()
        titleRef.current.focus()
    }

    return (
        <div className={styles.cartSummary}>
            <h2
                ref={titleRef}
                tabIndex={-1}
                className={styles.title}
            >
                {t('cart.summary.title')}
                {status === 'ready' && (
                    <span className={styles.count}> ({formatTwoDigits(count, i18n.language)})</span>
                )}
            </h2>
            {status !== 'ready' && (
                <LoadState
                    status={status}
                    errorMessage={t('cart.summary.loadError')}
                    onRetry={handleRetry}
                />
            )}
            {status === 'ready' && count === 0 && (
                <p className={styles.empty}>{t('cart.summary.empty')}</p>
            )}
            {count > 0 && (
                <>
                    <ul className={styles.items}>
                        {items.map((item) => (
                            <CartSummaryItem
                                key={item.id}
                                item={item}
                                currency={currency}
                                onRemove={() => handleRemove(item.id)}
                            />
                        ))}
                    </ul>
                    <p className={styles.subtotal}>
                        {t('cart.summary.subtotal')}
                        <PriceTag
                            price={subtotal}
                            currency={currency}
                            variant="total"
                            hasCents
                            hasCurrencyCode
                        />
                    </p>
                </>
            )}
            <div className={styles.actions}>
                {count > 0 && (
                    <Button to="/checkout">
                        {t('cart.summary.checkout')}
                        <ArrowRightIcon size={20} aria-hidden="true" />
                    </Button>
                )}
                <Button to="/cart" variant="outlined">
                    {t('cart.summary.viewCart')}
                </Button>
            </div>
        </div>
    )
}

export default CartSummary
