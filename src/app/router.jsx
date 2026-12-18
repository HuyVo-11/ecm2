import { createBrowserRouter } from 'react-router'

import HomePage from '@/pages/home/HomePage'

import AppLayout from './AppLayout/AppLayout'
import {
    AboutPage,
    AccountPage,
    CartPage,
    CategoryPage,
    CheckoutPage,
    ComparePage,
    HelpPage,
    NewsPage,
    NotFoundPage,
    ProductDetailPage,
    ProductsPage,
    SearchPage,
    ShopPage,
    SupportPage,
    TrackOrderPage,
    WishlistPage,
} from './lazyPages'
import PageError from './PageError/PageError'

export const router = createBrowserRouter([
    {
        element: <AppLayout />,
        // Catches errors of the layout itself, so it replaces header and footer too
        errorElement: (
            <main>
                <PageError />
            </main>
        ),
        children: [
            {
                // Pathless route: catches page errors inside the layout, so header and footer stay
                errorElement: <PageError />,
                children: [
                    { path: '/', element: <HomePage /> },
                    {
                        // Three addresses of one page, see `AppLayout`
                        element: <ShopPage />,
                        handle: { isPage: true },
                        children: [
                            { path: '/products', element: <ProductsPage /> },
                            { path: '/categories/:slug', element: <CategoryPage /> },
                            { path: '/search', element: <SearchPage /> },
                        ],
                    },
                    { path: '/products/:id', element: <ProductDetailPage /> },
                    { path: '/cart', element: <CartPage /> },
                    { path: '/checkout', element: <CheckoutPage /> },
                    { path: '/account', element: <AccountPage /> },
                    { path: '/track-order', element: <TrackOrderPage /> },
                    { path: '/compare', element: <ComparePage /> },
                    { path: '/wishlist', element: <WishlistPage /> },
                    { path: '/support', element: <SupportPage /> },
                    { path: '/help', element: <HelpPage /> },
                    { path: '/news/:id', element: <NewsPage /> },
                    { path: '/about', element: <AboutPage /> },
                    { path: '*', element: <NotFoundPage /> },
                ],
            },
        ],
    },
])
