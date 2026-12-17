import { useContext } from 'react'

import { CartContext } from '../CartContext'

// { status, items, count, subtotal, currency, reload }
// `status` is 'loading', 'error' or 'ready'; `count` is the number of different products.
export const useCart = () => useContext(CartContext)
