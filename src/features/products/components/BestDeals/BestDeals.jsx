import { useTranslation } from 'react-i18next'

import AsyncContent from '@/components/AsyncContent/AsyncContent'
import SectionHeader from '@/components/SectionHeader/SectionHeader'
import { useAsyncData } from '@/hooks/useAsyncData'

import { fetchBestDeals } from '../../api'
import BestDealCard from '../BestDealCard/BestDealCard'
import Countdown from '../Countdown/Countdown'
import StoreProductCard from '../StoreProductCard'

import styles from './BestDeals.module.scss'

const BestDeals = () => {
    const { t } = useTranslation()
    const { status, data, reload } = useAsyncData(fetchBestDeals)
    const isEmpty = !data?.mainDeal && !data?.products.length

    return (
        <section aria-label={t('products.bestDeals.title')}>
            <SectionHeader
                title={t('products.bestDeals.title')}
                linkTo="/products"
                linkLabel={t('products.browseAll')}
                linkTone="secondary"
            >
                {!isEmpty && <Countdown endsAt={data.endsAt} />}
            </SectionHeader>
            <AsyncContent
                status={status}
                isEmpty={isEmpty}
                errorMessage={t('products.loadError')}
                emptyMessage={t('products.empty')}
                onRetry={reload}
                loadingClassName={styles.loading}
            >
                {() => (
                    <ul className={styles.grid}>
                        {data.mainDeal && (
                            <li className={`${styles.cell} ${styles.mainCell}`}>
                                <BestDealCard product={data.mainDeal} currency={data.currency} />
                            </li>
                        )}
                        {data.products.map((product) => (
                            <li key={product.id} className={styles.cell}>
                                <StoreProductCard
                                    product={product}
                                    currency={data.currency}
                                    variant="cell"
                                />
                            </li>
                        ))}
                    </ul>
                )}
            </AsyncContent>
        </section>
    )
}

export default BestDeals
