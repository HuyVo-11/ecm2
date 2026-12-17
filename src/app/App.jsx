import { RouterProvider } from 'react-router/dom'

import { CartProvider } from '@/features/cart'
import { CurrencyProvider } from '@/features/currency'
import { WishlistProvider } from '@/features/wishlist'

import { router } from './router'

const App = () => {
    return (
        <CurrencyProvider>
            <CartProvider>
                <WishlistProvider>
                    <RouterProvider router={router} />
                </WishlistProvider>
            </CartProvider>
        </CurrencyProvider>
    )
}

export default App
