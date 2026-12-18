import { useId } from 'react'

import styles from './FilterBlock.module.scss'

const FilterBlock = ({ title, children }) => {
    const titleId = useId()

    return (
        <div
            role="group"
            aria-labelledby={titleId}
            className={styles.block}
        >
            <h2 id={titleId} className={styles.title}>
                {title}
            </h2>
            {children}
        </div>
    )
}

export default FilterBlock
