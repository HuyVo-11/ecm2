import { Link } from 'react-router'

import styles from './TagList.module.scss'

// Tags as links when `getPath` is given, otherwise as buttons that choose one: `currentTag` is the
// chosen one and `onToggle` gets the tag clicked. `isOnDark` is the look for dark backgrounds.
const TagList = ({
    tags,
    getPath,
    currentTag,
    onToggle,
    isOnDark = false,
}) => {
    const className = `${styles.tag} ${isOnDark ? styles.isOnDark : styles.isOnLight}`

    return (
        <ul className={styles.tags}>
            {tags.map((tag) => (
                <li key={tag}>
                    {getPath ? (
                        <Link to={getPath(tag)} className={className}>
                            {tag}
                        </Link>
                    ) : (
                        <button
                            type="button"
                            className={className}
                            aria-pressed={tag === currentTag}
                            onClick={() => onToggle(tag)}
                        >
                            {tag}
                        </button>
                    )}
                </li>
            ))}
        </ul>
    )
}

export default TagList
