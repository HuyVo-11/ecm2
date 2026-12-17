import { useContext } from 'react'

import { CartContext } from '../CartContext'

// { status, items, count, subtotal, currency, removeItem, reload }
// `status` is 'loading', 'error' or 'ready'; `count` is the number of different products.
export function useCart() {
  return useContext(CartContext)
}
