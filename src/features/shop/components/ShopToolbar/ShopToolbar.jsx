import { FunnelSimpleIcon } from '@phosphor-icons/react/FunnelSimple'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'
import SearchField from '@/components/SearchField/SearchField'
import { useDraft } from '@/hooks/useDraft'
import { formatNumber } from '@/utils/formatNumber'

import SortSelect from '../SortSelect/SortSelect'

import styles from './ShopToolbar.module.scss'

// Row above the products: words, sorting and, below desktop width, the button that opens the filters
const ShopToolbar = ({
    choices,
    onChange,
    filterCount,
    filtersId,
    isFiltersOpen,
    onFiltersToggle,
}) => {
    const { t, i18n } = useTranslation()
    const { words, sort } = choices
    const [text, setText] = useDraft(words)
    const total = formatNumber(filterCount, i18n.language)

    const handleSubmit = () => {
        const nextWords = text.trim()
        setText(nextWords)
        if (nextWords !== words) onChange({ words: nextWords })
    }

    return (
        <div className={styles.toolbar}>
            <div className={styles.search}>
                <SearchField
                    label={t('shop.searchLabel')}
                    placeholder={t('shop.searchPlaceholder')}
                    submitLabel={t('header.searchSubmit')}
                    variant="outlined"
                    value={text}
                    onChange={setText}
                    onSubmit={handleSubmit}
                />
            </div>
            <div className={styles.filterButton}>
                <Button
                    variant="outlined"
                    isFullWidth
                    aria-expanded={isFiltersOpen}
                    aria-controls={filtersId}
                    onClick={onFiltersToggle}
                >
                    <FunnelSimpleIcon size={20} aria-hidden="true" />
                    {filterCount > 0 ? t('shop.filtersWithTotal', { total }) : t('shop.filters')}
                </Button>
            </div>
            <div className={styles.sort}>
                <SortSelect value={sort} onChange={(nextSort) => onChange({ sort: nextSort })} />
            </div>
        </div>
    )
}

export default ShopToolbar
