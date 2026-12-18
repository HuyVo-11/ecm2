import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'

import styles from './UnknownCategory.module.scss'

const UnknownCategory = () => {
    const { t } = useTranslation()

    return (
        <div className={styles.unknown}>
            <h2 className={styles.title}>{t('shop.unknownCategory')}</h2>
            <Button to="/products">{t('products.browseAll')}</Button>
        </div>
    )
}

export default UnknownCategory
