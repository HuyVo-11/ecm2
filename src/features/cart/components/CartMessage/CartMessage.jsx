import { CheckCircleIcon } from '@phosphor-icons/react/CheckCircle'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import styles from './CartMessage.module.scss'

// How long the message stays, in ms
const MESSAGE_DURATION = 4000

// Confirms each addition to the cart for a moment. The status region is always in the page:
// screen readers announce only what changes inside it.
const CartMessage = ({ addition }) => {
    const { t } = useTranslation()
    const [hiddenKey, setHiddenKey] = useState(null)
    const key = addition?.key ?? null

    useEffect(() => {
        if (key === null) return undefined

        const timerId = setTimeout(() => setHiddenKey(key), MESSAGE_DURATION)
        return () => clearTimeout(timerId)
    }, [key])

    return (
        <div role="status" className={styles.region}>
            {addition && key !== hiddenKey && (
                <p key={key} className={styles.message}>
                    <CheckCircleIcon
                        size={24}
                        weight="fill"
                        className={styles.icon}
                        aria-hidden="true"
                    />
                    {t('cart.added', { name: addition.name })}
                </p>
            )}
        </div>
    )
}

export default CartMessage
