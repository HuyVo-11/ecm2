import { Outlet } from 'react-router'

import { BannersProvider, WatchBanner } from '@/features/promotions'
import { ShopContent } from '@/features/shop'

// Shared by all products, a category and the search, whose pages give only the heading: changing
// from one to another keeps the filters, the focus and the old products in place.
const ShopPage = () => {
    return (
        <>
            <Outlet />
            <BannersProvider>
                <ShopContent banner={<WatchBanner />} />
            </BannersProvider>
        </>
    )
}

export default ShopPage
