import { useTranslation } from 'react-i18next'

import AsyncContent from '@/components/AsyncContent/AsyncContent'
import ChoiceOption from '@/components/ChoiceOption/ChoiceOption'

import OptionList from './OptionList/OptionList'

// One category, or all products: null. Takes the result of `useCategories`.
const CategoryFilter = ({
    status,
    categories,
    onRetry,
    currentSlug,
    onChange,
}) => {
    const { t } = useTranslation()

    return (
        <AsyncContent
            status={status}
            isEmpty={categories.length === 0}
            errorMessage={t('catalog.loadError')}
            emptyMessage={t('catalog.empty')}
            onRetry={onRetry}
        >
            {() => (
                <OptionList>
                    <li>
                        <ChoiceOption
                            type="radio"
                            name="category"
                            label={t('shop.allCategories')}
                            isChecked={currentSlug === null}
                            onChange={() => onChange(null)}
                        />
                    </li>
                    {categories.map(({ slug }) => (
                        <li key={slug}>
                            <ChoiceOption
                                type="radio"
                                name="category"
                                label={t([
                                    `catalog.categories.${slug}`,
                                    'catalog.fallback.category',
                                ])}
                                isChecked={slug === currentSlug}
                                onChange={() => onChange(slug)}
                            />
                        </li>
                    ))}
                </OptionList>
            )}
        </AsyncContent>
    )
}

export default CategoryFilter
