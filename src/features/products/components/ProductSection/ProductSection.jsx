import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'

import AsyncContent from '@/components/AsyncContent/AsyncContent'
import SectionHeader from '@/components/SectionHeader/SectionHeader'
import { getPanelId, getTabId } from '@/components/Tabs/tabIds'
import Tabs from '@/components/Tabs/Tabs'
import { ALL_PRODUCT_TYPES } from '@/constants'
import { useAsyncData } from '@/hooks/useAsyncData'

import { filterByType } from '../../productTypes'
import StoreProductCard from '../StoreProductCard'

import styles from './ProductSection.module.scss'

// Products with tabs for their types, and a column of banners, `aside`: below the products, on
// desktop at their right, or at their left with `isAsideFirst`. `load` is a stable function.
const ProductSection = ({
    title,
    load,
    types,
    browsePath,
    aside,
    isAsideFirst = false,
}) => {
    const { t } = useTranslation()
    const tabsId = useId()
    const { status, data, reload } = useAsyncData(load)
    const [currentType, setCurrentType] = useState(ALL_PRODUCT_TYPES)
    const products = data ? filterByType(data.products, currentType) : []
    const tabs = [ALL_PRODUCT_TYPES, ...types].map((type) => ({
        key: type,
        label: t(`products.types.${type}`),
    }))

    return (
        <section
            aria-label={title}
            className={`${styles.section} ${isAsideFirst ? styles.isAsideFirst : ''}`}
        >
            <div className={styles.main}>
                <SectionHeader
                    title={title}
                    linkTo={browsePath}
                    linkLabel={t('products.browseAll')}
                    hasContentAtEnd
                >
                    <Tabs
                        baseId={tabsId}
                        label={title}
                        tabs={tabs}
                        currentKey={currentType}
                        onChange={setCurrentType}
                    />
                </SectionHeader>
                <div
                    id={getPanelId(tabsId)}
                    role="tabpanel"
                    aria-labelledby={getTabId(tabsId, currentType)}
                >
                    <AsyncContent
                        status={status}
                        isEmpty={products.length === 0}
                        errorMessage={t('products.loadError')}
                        emptyMessage={t('products.empty')}
                        onRetry={reload}
                        loadingClassName={styles.loading}
                    >
                        {() => (
                            <ul className={styles.grid}>
                                {products.map((product) => (
                                    <li key={product.id} className={styles.item}>
                                        <StoreProductCard
                                            product={product}
                                            currency={data.currency}
                                        />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </AsyncContent>
                </div>
            </div>
            <div className={styles.aside}>{aside}</div>
        </section>
    )
}

export default ProductSection
