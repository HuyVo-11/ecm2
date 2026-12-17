import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { XIcon } from '@phosphor-icons/react/X'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'
import { ANNOUNCEMENT_DISCOUNT_RATE } from '@/constants'
import { formatPercent } from '@/utils/formatNumber'

import styles from './AnnouncementBar.module.scss'

// Once closed it stays hidden until the page is reloaded: the layout is never unmounted.
const AnnouncementBar = () => {
    const { t, i18n } = useTranslation()
    const [isClosed, setIsClosed] = useState(false)

    if (isClosed) return null

    return (
        <aside className={styles.bar} aria-label={t('announcement.label')}>
            <div className={styles.content}>
                <p className={styles.event}>
                    <span className={styles.eventTag}>{t('announcement.black')}</span>{' '}
                    {t('announcement.friday')}
                </p>
                <p className={styles.offer}>
                    <span className={styles.upTo}>{t('announcement.upTo')}</span>{' '}
                    <span className={styles.percent}>
                        {formatPercent(ANNOUNCEMENT_DISCOUNT_RATE, i18n.language)}
                    </span>{' '}
                    <span className={styles.off}>{t('announcement.off')}</span>
                </p>
                <Button to="/products" variant="warning">
                    {t('common.shopNow')}
                    <ArrowRightIcon size={20} aria-hidden="true" />
                </Button>
            </div>
            <button
                type="button"
                className={styles.close}
                aria-label={t('announcement.close')}
                onClick={() => setIsClosed(true)}
            >
                <XIcon size={16} aria-hidden="true" />
            </button>
        </aside>
    )
}

export default AnnouncementBar
