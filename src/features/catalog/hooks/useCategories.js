import { useAsyncData } from '@/hooks/useAsyncData'

import { fetchCategories } from '../api'

// { status, categories, reload }
export const useCategories = () => {
    const { status, data, reload } = useAsyncData(fetchCategories)

    return { status, categories: data ?? [], reload }
}
