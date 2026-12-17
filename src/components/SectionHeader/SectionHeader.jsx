import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { Link } from 'react-router'

import styles from './SectionHeader.module.scss'

const LINK_TONE_CLASSES = {
    primary: styles.isPrimary,
    secondary: styles.isSecondary,
}

// Title of a page section. `children` sits after the title, or before the link with
// `hasContentAtEnd`. `isCentered` is the big title on its own in the middle.
const SectionHeader = ({
    title,
    linkTo,
    linkLabel,
    linkTone = 'primary',
    hasContentAtEnd = false,
    isCentered = false,
    children,
}) => {
    return (
        <div className={`${styles.header} ${isCentered ? styles.isCentered : ''}`}>
            <h2 className={styles.title}>{title}</h2>
            {children && (
                <div className={`${styles.content} ${hasContentAtEnd ? styles.isAtEnd : ''}`}>
                    {children}
                </div>
            )}
            {linkTo && (
                <Link to={linkTo} className={`${styles.link} ${LINK_TONE_CLASSES[linkTone]}`}>
                    {linkLabel}
                    <ArrowRightIcon
                        size={20}
                        className={styles.arrow}
                        aria-hidden="true"
                    />
                </Link>
            )}
        </div>
    )
}

export default SectionHeader
