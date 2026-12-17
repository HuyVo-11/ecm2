import { useContext } from 'react'

import { BannersContext } from '../BannersContext'

// { status, data, reload } of the one request for all banners; `data` is { currency, banners }, with
// the banners by key.
export const useBanners = () => useContext(BannersContext)
