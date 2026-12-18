import { useMemo } from 'react'
import { useLocation, useMatch, useNavigate } from 'react-router'

import { getShopPath, NO_CHOICES, parseShopChoices } from '../shopChoices'

// The choices of the shop page, kept only in the address. { choices, changeChoices, removeFilters }:
// `changeChoices` takes the ones that change and returns to page 1 unless a page is among them. None
// of them moves the view.
export const useShopChoices = () => {
    const navigate = useNavigate()
    const { search } = useLocation()
    const category = useMatch('/categories/:slug')?.params.slug ?? null
    const isSearchPage = Boolean(useMatch('/search'))
    // The same object until the address changes: the products are loaded for it
    const choices = useMemo(() => parseShopChoices(category, search), [category, search])

    const open = (path) => navigate(path, { preventScrollReset: true })

    const changeChoices = (changes) => {
        const nextChoices = { ...choices, page: 1, ...changes }
        open(getShopPath(nextChoices, isSearchPage ? '/search' : '/products'))
    }

    const removeFilters = () => {
        open(getShopPath({ ...NO_CHOICES, sort: choices.sort }, '/products'))
    }

    return { choices, changeChoices, removeFilters }
}
