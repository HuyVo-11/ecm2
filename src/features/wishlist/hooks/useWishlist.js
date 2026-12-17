import { useContext } from 'react'

import { WishlistContext } from '../WishlistContext'

// { savedIds, toggleSaved }: a Set of product ids, and a function that saves a product or removes it
export const useWishlist = () => useContext(WishlistContext)
