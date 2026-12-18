import { useTranslation } from 'react-i18next'
import { useLocation, useMatch, useNavigate } from 'react-router'

import SearchField from '@/components/SearchField/SearchField'
import { useDraft } from '@/hooks/useDraft'
import { getSearchPath } from '@/utils/paths'

const SearchForm = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const { key: locationKey, search } = useLocation()
    const isSearchPage = Boolean(useMatch('/search'))
    const pageQuery = isSearchPage ? (new URLSearchParams(search).get('q') ?? '') : ''
    // Each navigation to the search page (this form, a footer tag, back button…) shows its query,
    // and leaving that page empties the field
    const [text, setText] = useDraft(pageQuery, isSearchPage ? locationKey : null)

    const handleSubmit = () => {
        const query = text.trim()
        if (query) navigate(getSearchPath(query))
    }

    return (
        <SearchField
            label={t('header.searchLabel')}
            placeholder={t('header.searchPlaceholder')}
            submitLabel={t('header.searchSubmit')}
            value={text}
            onChange={setText}
            onSubmit={handleSubmit}
        />
    )
}

export default SearchForm
