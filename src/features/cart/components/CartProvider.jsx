import { useCallback, useMemo, useState } from 'react'

import { useAsyncData } from '@/hooks/useAsyncData'

import { fetchCart } from '../api'
import { applyChanges, NO_CHANGES, withAdded, withRemoved } from '../cartChanges'
import { CartActionsContext, CartContext } from '../CartContext'
import { getSubtotal } from '../cartTotals'
import CartMessage from './CartMessage/CartMessage'

const CartProvider = ({ children }) => {
    const { status, data, reload } = useAsyncData(fetchCart)
    // Kept only here, lost when the page is reloaded. Apart from the loaded cart, so a product
    // added while the cart is not there yet shows as soon as it is.
    const [changes, setChanges] = useState(NO_CHANGES)
    // { key, name } of the last addition; the key tells two additions of the same product apart
    const [addition, setAddition] = useState(null)

    const addItem = useCallback((product) => {
        setChanges((prev) => withAdded(prev, product))
        setAddition((prev) => ({ key: (prev?.key ?? 0) + 1, name: product.name }))
    }, [])

    const removeItem = useCallback((id) => {
        setChanges((prev) => withRemoved(prev, id))
    }, [])

    const actions = useMemo(() => ({ addItem, removeItem }), [addItem, removeItem])

    const value = useMemo(() => {
        const items = data ? applyChanges(data.items, changes) : []

        return {
            status,
            items,
            count: items.length,
            subtotal: getSubtotal(items),
            currency: data?.currency,
            reload,
        }
    }, [status, data, changes, reload])

    return (
        <CartActionsContext value={actions}>
            <CartContext value={value}>
                {children}
                <CartMessage addition={addition} />
            </CartContext>
        </CartActionsContext>
    )
}

export default CartProvider
