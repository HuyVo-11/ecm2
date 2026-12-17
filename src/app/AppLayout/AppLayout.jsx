import { Suspense } from 'react'
import { Outlet, useMatches } from 'react-router'

import AnnouncementBar from '../AnnouncementBar/AnnouncementBar'
import Footer from '../Footer/Footer'
import Header from '../Header/Header'
import PageLoading from '../PageLoading/PageLoading'

import styles from './AppLayout.module.scss'

const AppLayout = () => {
    const pageRouteId = useMatches().at(-1).id

    return (
        <div className={styles.layout}>
            <AnnouncementBar />
            <Header />
            <main className={styles.main}>
                {/* Navigations are transitions: without a new key, React keeps the old page on
                    screen instead of showing the fallback while the next page loads */}
                <Suspense key={pageRouteId} fallback={<PageLoading />}>
                    <Outlet />
                </Suspense>
            </main>
            <Footer />
        </div>
    )
}

export default AppLayout
