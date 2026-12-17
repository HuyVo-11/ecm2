import { useTranslation } from 'react-i18next'

import AsyncContent from '@/components/AsyncContent/AsyncContent'

import { useBanners } from '../hooks/useBanners'

// Place of one or more banners, named by `bannerKeys`. `children` is a function that gets the
// banners by key and their currency; with several keys, one the shop does not have is undefined.
// `loadingClassName` reserves the height while loading.
const BannerSlot = ({ bannerKeys, loadingClassName, children }) => {
    const { t } = useTranslation()
    const { status, data, reload } = useBanners()

    return (
        <AsyncContent
            status={status}
            isEmpty={!bannerKeys.some((key) => data?.banners[key])}
            errorMessage={t('promotions.loadError')}
            emptyMessage={t('promotions.empty')}
            onRetry={reload}
            loadingClassName={loadingClassName}
        >
            {() => children(data.banners, data.currency)}
        </AsyncContent>
    )
}

export default BannerSlot
