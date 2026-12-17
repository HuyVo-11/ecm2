import { useMemo } from 'react'

import { useAsyncData } from '@/hooks/useAsyncData'

import { fetchBanners } from '../api'
import { BannersContext } from '../BannersContext'

// Loads the banners once for all the places of a page that show one
const BannersProvider = ({ children }) => {
    const { status, data, reload } = useAsyncData(fetchBanners)
    const value = useMemo(() => ({ status, data, reload }), [status, data, reload])

    return <BannersContext value={value}>{children}</BannersContext>
}

export default BannersProvider
