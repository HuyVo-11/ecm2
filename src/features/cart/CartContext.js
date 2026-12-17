import { createContext } from 'react'

export const CartContext = createContext(null)

// Apart from the content: the buttons that only change the cart do not re-render with it
export const CartActionsContext = createContext(null)
