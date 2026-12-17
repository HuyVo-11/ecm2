import { useContext } from 'react'

import { CartActionsContext } from '../CartContext'

// { addItem, removeItem }: `addItem(product)` adds one unit, `removeItem(id)` all of them. They never
// change, so using them does not re-render a component when the cart changes.
export const useCartActions = () => useContext(CartActionsContext)
