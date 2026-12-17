import { Link } from 'react-router'

import { getCategoryPath } from '@/utils/paths'

import styles from './CategoryCard.module.scss'

const CategoryCard = ({ slug, name, image }) => {
    return (
        <Link to={getCategoryPath(slug)} className={styles.card}>
            <img
                loading="lazy"
                src={image}
                alt=""
                width="148"
                height="148"
                className={styles.image}
            />
            {name}
        </Link>
    )
}

export default CategoryCard
