import { Link } from 'react-router'

import styles from './Logo.module.scss'

// Site name with its symbol, for dark backgrounds. `hasAccent` colors the symbol.
const Logo = ({ hasAccent = false }) => {
    return (
        <Link to="/" className={styles.logo}>
            <svg
                className={`${styles.symbol} ${hasAccent ? styles.hasAccent : ''}`}
                viewBox="0 0 48 48"
                fill="currentColor"
                aria-hidden="true"
            >
                <path
                    fillRule="evenodd"
                    d="M24 0a24 24 0 1 0 0 48 24 24 0 0 0 0-48Zm0 12a12 12 0 1 1 0 24 12 12 0 0 1 0-24Z"
                />
                <circle
                    cx="24"
                    cy="24"
                    r="6"
                />
            </svg>
            CLICON
        </Link>
    )
}

export default Logo
