import { RouterProvider } from 'react-router/dom'

import { CartProvider } from '@/features/cart'
import { CurrencyProvider } from '@/features/currency'
import { WishlistProvider } from '@/features/wishlist'

import { router } from './router'
import { RouterContext } from './RouterContext'

const App = () => {
    return (
        <CurrencyProvider>
            <CartProvider>
                <WishlistProvider>
                    <RouterContext value={router}>
                        <RouterProvider router={router} />
                    </RouterContext>
                </WishlistProvider>
            </CartProvider>
        </CurrencyProvider>
    )
}

export default App
