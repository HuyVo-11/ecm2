import { MagnifyingGlassIcon } from '@phosphor-icons/react/MagnifyingGlass'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useMatch, useNavigate } from 'react-router'

import { getSearchPath } from '@/utils/paths'

import styles from './SearchForm.module.scss'

const SearchForm = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const { key: locationKey, search } = useLocation()
    const isSearchPage = Boolean(useMatch('/search'))
    const pageQuery = isSearchPage ? (new URLSearchParams(search).get('q') ?? '') : ''
    const searchKey = isSearchPage ? locationKey : null
    const [field, setField] = useState({ text: pageQuery, searchKey })

    // Each navigation to the search page (this form, a footer tag, back button…) shows its query,
    // and leaving that page empties the field
    if (field.searchKey !== searchKey) setField({ text: pageQuery, searchKey })

    const handleChange = (event) => {
        const text = event.target.value
        setField((prev) => ({ ...prev, text }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        const query = field.text.trim()
        if (query) navigate(getSearchPath(query))
    }

    return (
        <form
            role="search"
            className={styles.form}
            onSubmit={handleSubmit}
        >
            <input
                type="text"
                enterKeyHint="search"
                className={styles.input}
                aria-label={t('header.searchLabel')}
                placeholder={t('header.searchPlaceholder')}
                value={field.text}
                onChange={handleChange}
            />
            <button
                type="submit"
                className={styles.submit}
                aria-label={t('header.searchSubmit')}
            >
                <MagnifyingGlassIcon size={20} aria-hidden="true" />
            </button>
        </form>
    )
}

export default SearchForm
