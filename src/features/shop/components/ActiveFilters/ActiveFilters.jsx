import { XIcon } from '@phosphor-icons/react/X'
import { Trans, useTranslation } from 'react-i18next'

import { formatNumber } from '@/utils/formatNumber'

import { getPriceLabel } from '../../priceLimits'

import styles from './ActiveFilters.module.scss'

const getFilterLabel = (t, { kind, value }) => {
    switch (kind) {
        case 'category':
            return t([`catalog.categories.${value}`, 'catalog.fallback.category'])
        case 'price':
            return getPriceLabel(t, value)
        case 'words':
            return t('shop.words', { words: value })
        default:
            return value
    }
}

// Bar above the products: the filters in use, each with a cross to remove it, and the number of
// results. `total` is undefined as long as it is not known; with `isUpdating` it is outdated.
const ActiveFilters = ({
    filters,
    total,
    isUpdating = false,
    onRemove,
}) => {
    const { t, i18n } = useTranslation()

    return (
        <div className={styles.bar}>
            {filters.length > 0 && (
                <div className={styles.active}>
                    <span className={styles.title}>{t('shop.activeFilters')}</span>
                    <ul className={styles.filters}>
                        {filters.map((filter) => {
                            const label = getFilterLabel(t, filter)

                            return (
                                <li key={`${filter.kind}-${label}`} className={styles.filter}>
                                    <span className={styles.name}>{label}</span>
                                    <button
                                        type="button"
                                        className={styles.remove}
                                        aria-label={t('shop.removeFilter', { name: label })}
                                        onClick={() => onRemove(filter)}
                                    >
                                        <XIcon size={12} aria-hidden="true" />
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            )}
            {/* Always there: screen readers announce only what changes inside it */}
            <p
                role="status"
                aria-busy={isUpdating}
                className={`${styles.total} ${isUpdating ? styles.isUpdating : ''}`}
            >
                {total !== undefined && (
                    <Trans
                        t={t}
                        i18nKey="shop.results"
                        count={total}
                        values={{ total: formatNumber(total, i18n.language) }}
                        components={{ number: <span className={styles.number} /> }}
                    />
                )}
            </p>
        </div>
    )
}

export default ActiveFilters
