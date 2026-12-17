import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'
import PriceTag from '@/components/PriceTag/PriceTag'
import { formatPercent } from '@/utils/formatNumber'

import styles from './DiscountCard.module.scss'

const DiscountCard = ({ discount, currency, text }) => {
    const { t, i18n } = useTranslation()
    const { rate, startingPrice, image } = discount

    return (
        <div className={styles.card}>
            {/* Lazy: not downloaded while the panel is hidden, below desktop */}
            <img
                loading="lazy"
                src={image}
                alt=""
                width="248"
                height="96"
                className={styles.image}
            />
            <div>
                <h3 className={styles.title}>
                    {t('catalog.discount', { percent: formatPercent(rate, i18n.language) })}
                </h3>
                <p className={styles.text}>{text}</p>
                <p className={styles.startingPrice}>
                    {t('catalog.startingPrice')}
                    <PriceTag
                        price={startingPrice}
                        currency={currency}
                        variant="boxed"
                        hasCurrencyCode
                    />
                </p>
            </div>
            <Button to="/products">
                {t('common.shopNow')}
                <ArrowRightIcon size={20} aria-hidden="true" />
            </Button>
        </div>
    )
}

export default DiscountCard
