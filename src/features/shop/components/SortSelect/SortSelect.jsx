import { CaretDownIcon } from '@phosphor-icons/react/CaretDown'
import { useTranslation } from 'react-i18next'

import { PRODUCT_SORTS } from '../../constants'

import styles from './SortSelect.module.scss'

const SortSelect = ({ value, onChange }) => {
    const { t } = useTranslation()

    return (
        <label className={styles.sort}>
            {t('shop.sortBy')}
            <span className={styles.field}>
                <select
                    className={styles.select}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                >
                    {PRODUCT_SORTS.map((sort) => (
                        <option key={sort} value={sort}>
                            {t(`shop.sorts.${sort}`)}
                        </option>
                    ))}
                </select>
                <CaretDownIcon
                    size={16}
                    className={styles.caret}
                    aria-hidden="true"
                />
            </span>
        </label>
    )
}

export default SortSelect
