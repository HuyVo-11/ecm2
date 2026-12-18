import { ArrowLeftIcon } from '@phosphor-icons/react/ArrowLeft'
import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { useTranslation } from 'react-i18next'

import IconButton from '@/components/IconButton/IconButton'
import { MAX_PAGES_ON_MOBILE } from '@/constants'
import { formatTwoDigits } from '@/utils/formatNumber'

import styles from './Pagination.module.scss'

// Page numbers between two arrows; nothing when there is only one page
const Pagination = ({ page, pageCount, onChange }) => {
    const { t, i18n } = useTranslation()
    const pages = Array.from({ length: pageCount }, (_, index) => index + 1)

    if (pageCount <= 1) return null

    const isHiddenOnMobile = (number) =>
        pageCount > MAX_PAGES_ON_MOBILE &&
        number !== 1 &&
        number !== pageCount &&
        Math.abs(number - page) > 1

    return (
        <nav aria-label={t('pagination.label')} className={styles.pagination}>
            <IconButton
                label={t('pagination.previous')}
                variant="outlined"
                disabled={page === 1}
                onClick={() => onChange(page - 1)}
            >
                <ArrowLeftIcon size={20} aria-hidden="true" />
            </IconButton>
            <ul className={styles.pages}>
                {pages.map((number) => (
                    <li
                        key={number}
                        className={isHiddenOnMobile(number) ? styles.isHiddenOnMobile : undefined}
                    >
                        <button
                            type="button"
                            className={styles.page}
                            aria-label={t('pagination.page', { page: number })}
                            aria-current={number === page ? 'page' : undefined}
                            onClick={() => onChange(number)}
                        >
                            {formatTwoDigits(number, i18n.language)}
                        </button>
                    </li>
                ))}
            </ul>
            <IconButton
                label={t('pagination.next')}
                variant="outlined"
                disabled={page === pageCount}
                onClick={() => onChange(page + 1)}
            >
                <ArrowRightIcon size={20} aria-hidden="true" />
            </IconButton>
        </nav>
    )
}

export default Pagination
