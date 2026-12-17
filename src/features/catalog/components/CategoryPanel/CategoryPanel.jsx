import { useTranslation } from 'react-i18next'

import CompactProductCard from '@/components/CompactProductCard/CompactProductCard'
import MenuLink from '@/components/MenuLink/MenuLink'
import { getCategoryPath } from '@/utils/paths'

import DiscountCard from '../DiscountCard/DiscountCard'

import styles from './CategoryPanel.module.scss'

// Side panel of a category in the categories popup: brands, products and, if any, a discount
const CategoryPanel = ({ slug, featured }) => {
    const { t } = useTranslation()
    const { currency, brands, products, discount } = featured

    return (
        <div className={styles.panel}>
            <ul>
                <li>
                    <MenuLink to={getCategoryPath(slug)} isMarkedWhenCurrent={false}>
                        {t('catalog.allBrands')}
                    </MenuLink>
                </li>
                {brands.map((brand) => (
                    <li key={brand}>
                        <MenuLink to={getCategoryPath(slug, brand)} isMarkedWhenCurrent={false}>
                            {brand}
                        </MenuLink>
                    </li>
                ))}
            </ul>
            <div className={styles.products}>
                <h3 className={styles.title}>
                    {t([`catalog.featuredTitle.${slug}`, 'catalog.fallback.featuredTitle'])}
                </h3>
                <ul className={styles.productList}>
                    {products.map((product) => (
                        <li key={product.id}>
                            <CompactProductCard product={product} currency={currency} />
                        </li>
                    ))}
                </ul>
            </div>
            {discount && (
                <DiscountCard
                    discount={discount}
                    currency={currency}
                    text={t([`catalog.discountText.${slug}`, 'catalog.fallback.discountText'])}
                />
            )}
        </div>
    )
}

export default CategoryPanel
