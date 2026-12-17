import { createBrowserRouter } from 'react-router'

import HomePage from '@/pages/home/HomePage'

import AppLayout from './AppLayout/AppLayout'
import {
  AccountPage,
  CartPage,
  CategoryPage,
  CheckoutPage,
  NotFoundPage,
  ProductDetailPage,
  ProductsPage,
  SearchPage,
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
          { path: '/products', element: <ProductsPage /> },
          { path: '/categories/:slug', element: <CategoryPage /> },
          { path: '/products/:id', element: <ProductDetailPage /> },
          { path: '/search', element: <SearchPage /> },
          { path: '/cart', element: <CartPage /> },
          { path: '/checkout', element: <CheckoutPage /> },
          { path: '/account', element: <AccountPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
