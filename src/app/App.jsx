import { RouterProvider } from 'react-router/dom'

import { CartProvider } from '@/features/cart'
import { CurrencyProvider } from '@/features/currency'

import { router } from './router'

export default function App() {
  return (
    <CurrencyProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </CurrencyProvider>
  )
}
