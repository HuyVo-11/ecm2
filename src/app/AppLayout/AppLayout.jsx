import { Suspense } from 'react'
import { Outlet, ScrollRestoration, useMatches } from 'react-router'

import AnnouncementBar from '../AnnouncementBar/AnnouncementBar'
import Footer from '../Footer/Footer'
import Header from '../Header/Header'
import PageLoading from '../PageLoading/PageLoading'
import { useSteadyScroll } from '../useSteadyScroll'

import styles from './AppLayout.module.scss'

// The first page opened in a tab has the key "default" whatever its address: without the address,
// another page opened directly in the same tab would get its position
const getScrollKey = ({ key, pathname, search }) => (key === 'default' ? pathname + search : key)

const AppLayout = () => {
    const matches = useMatches()
    // A route marked as page is one page for all its children
    const pageRoute = matches.find(({ handle }) => handle?.isPage) ?? matches.at(-1)

    useSteadyScroll()

    return (
        <div className={styles.layout}>
            <AnnouncementBar />
            <Header />
            <main className={styles.main}>
                {/* Navigations are transitions: without a new key, React keeps the old page on
                    screen instead of showing the fallback while the next page loads */}
                <Suspense key={pageRoute.id} fallback={<PageLoading />}>
                    <Outlet />
                </Suspense>
            </main>
            <Footer />
            <ScrollRestoration getKey={getScrollKey} />
        </div>
    )
}

export default AppLayout
