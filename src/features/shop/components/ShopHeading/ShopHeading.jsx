import { useTranslation } from 'react-i18next'

import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'

import styles from './ShopHeading.module.scss'

// Start of each address of the shop page: the breadcrumb, ending with `step` when there is one, and
// the title for screen readers
const ShopHeading = ({ title, step }) => {
    const { t } = useTranslation()
    const steps = [{ label: t('shop.title'), to: '/products' }]

    if (step) steps.push({ label: step })

    return (
        <div className={styles.heading}>
            <h1 className={styles.hiddenTitle}>{title}</h1>
            <Breadcrumb steps={steps} />
        </div>
    )
}

export default ShopHeading
