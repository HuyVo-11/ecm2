import { Link } from 'react-router'

import { getSearchPath } from '@/utils/paths'

import styles from './TagList.module.scss'

// Each tag leads to its search results
const TagList = ({ tags }) => {
    return (
        <ul className={styles.tags}>
            {tags.map((tag) => (
                <li key={tag}>
                    <Link to={getSearchPath(tag)} className={styles.tag}>
                        {tag}
                    </Link>
                </li>
            ))}
        </ul>
    )
}

export default TagList
