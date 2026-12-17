import { useTranslation } from 'react-i18next'

import AsyncContent from '@/components/AsyncContent/AsyncContent'
import SectionHeader from '@/components/SectionHeader/SectionHeader'
import { useAsyncData } from '@/hooks/useAsyncData'

import { fetchLatestNews } from '../../api'
import NewsCard from '../NewsCard/NewsCard'

import styles from './LatestNews.module.scss'

// Latest articles, on a background over the full width of the page
const LatestNews = () => {
    const { t } = useTranslation()
    const { status, data, reload } = useAsyncData(fetchLatestNews)

    return (
        <section aria-label={t('news.latestTitle')} className={styles.section}>
            <div className={styles.inner}>
                <SectionHeader title={t('news.latestTitle')} isCentered />
                <AsyncContent
                    status={status}
                    isEmpty={!data?.length}
                    errorMessage={t('news.loadError')}
                    emptyMessage={t('news.empty')}
                    onRetry={reload}
                    loadingClassName={styles.loading}
                >
                    {() => (
                        <ul className={styles.articles}>
                            {data.map((article) => (
                                <li key={article.id}>
                                    <NewsCard article={article} />
                                </li>
                            ))}
                        </ul>
                    )}
                </AsyncContent>
            </div>
        </section>
    )
}

export default LatestNews
