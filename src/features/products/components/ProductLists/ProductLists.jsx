import { useTranslation } from 'react-i18next'

import AsyncContent from '@/components/AsyncContent/AsyncContent'
import CompactProductCard from '@/components/CompactProductCard/CompactProductCard'
import { useAsyncData } from '@/hooks/useAsyncData'

import { fetchProductLists } from '../../api'

import styles from './ProductLists.module.scss'

// Short lists side by side: flash sale, best sellers, top rated, new arrival
const ProductLists = () => {
    const { t } = useTranslation()
    const { status, data, reload } = useAsyncData(fetchProductLists)

    return (
        <section aria-label={t('products.lists.label')}>
            <AsyncContent
                status={status}
                isEmpty={!data?.lists.length}
                errorMessage={t('products.loadError')}
                emptyMessage={t('products.empty')}
                onRetry={reload}
                loadingClassName={styles.loading}
            >
                {() => (
                    <div className={styles.lists}>
                        {data.lists.map(({ key, products }) => (
                            <div key={key} className={styles.list}>
                                <h2 className={styles.title}>{t(`products.lists.${key}`)}</h2>
                                <ul className={styles.products}>
                                    {products.map((product) => (
                                        <li key={product.id}>
                                            <CompactProductCard
                                                product={product}
                                                currency={data.currency}
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}
            </AsyncContent>
        </section>
    )
}

export default ProductLists
