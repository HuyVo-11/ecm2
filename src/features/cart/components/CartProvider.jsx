import { useCallback, useMemo, useState } from 'react'

import { useAsyncData } from '@/hooks/useAsyncData'

import { fetchCart } from '../api'
import { CartContext } from '../CartContext'
import { getSubtotal } from '../cartTotals'

export default function CartProvider({ children }) {
  const { status, data, reload } = useAsyncData(fetchCart)
  // Kept only here: removed items come back when the page is reloaded
  const [removedIds, setRemovedIds] = useState(() => new Set())

  const removeItem = useCallback((id) => {
    setRemovedIds((prev) => new Set(prev).add(id))
  }, [])

  const value = useMemo(() => {
    const items = data ? data.items.filter(({ id }) => !removedIds.has(id)) : []

    return {
      status,
      items,
      count: items.length,
      subtotal: getSubtotal(items),
      currency: data?.currency,
      removeItem,
      reload,
    }
  }, [status, data, removedIds, removeItem, reload])

  return <CartContext value={value}>{children}</CartContext>
}
