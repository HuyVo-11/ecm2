import ProductCard from '@/components/ProductCard/ProductCard'
import { AddToCartButton } from '@/features/cart'
import { WishlistButton } from '@/features/wishlist'

import ViewProductButton from './ViewProductButton'

// The shared product card with the buttons of the store: save, add to cart and view
const StoreProductCard = ({ product, currency, variant }) => {
    return (
        <ProductCard
            product={product}
            currency={currency}
            variant={variant}
            actions={
                <>
                    <WishlistButton product={product} />
                    <AddToCartButton product={product} isIconOnly />
                    <ViewProductButton product={product} />
                </>
            }
        />
    )
}

export default StoreProductCard
