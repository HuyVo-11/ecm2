import { lazy } from 'react'

export const ProductsPage = lazy(() => import('@/pages/products/ProductsPage'))
export const CategoryPage = lazy(() => import('@/pages/category/CategoryPage'))
export const ProductDetailPage = lazy(() => import('@/pages/product-detail/ProductDetailPage'))
export const SearchPage = lazy(() => import('@/pages/search/SearchPage'))
export const CartPage = lazy(() => import('@/pages/cart/CartPage'))
export const CheckoutPage = lazy(() => import('@/pages/checkout/CheckoutPage'))
export const AccountPage = lazy(() => import('@/pages/account/AccountPage'))
export const NotFoundPage = lazy(() => import('@/pages/not-found/NotFoundPage'))
