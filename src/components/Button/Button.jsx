import { Link } from 'react-router'

import styles from './Button.module.scss'

const VARIANT_CLASSES = {
    primary: styles.isPrimary,
    outlined: styles.isOutlined,
    outlinedStrong: styles.isOutlinedStrong,
    warning: styles.isWarning,
    secondary: styles.isSecondary,
}

// A link when `to` is given, a button otherwise. "outlinedStrong" is "outlined" with a border in the
// main color. `isFullWidth` fills the parent.
// Backgrounds, for the focus ring around the button: "primary" and "outlined" have a dark blue ring,
// for white and light backgrounds; with `isOnDark` the ring is white, for dark ones (gray-900,
// secondary-700 and darker). "warning" and "secondary" are for dark backgrounds only and always have
// the white ring.
const Button = ({
    variant = 'primary',
    size = 'medium',
    isFullWidth = false,
    isOnDark = false,
    to,
    children,
    ...rest
}) => {
    const hasWhiteRing = isOnDark || variant === 'warning' || variant === 'secondary'
    const className = [
        styles.button,
        VARIANT_CLASSES[variant],
        size === 'large' && styles.isLarge,
        isFullWidth && styles.isFullWidth,
        hasWhiteRing && styles.isOnDark,
    ]
        .filter(Boolean)
        .join(' ')

    if (to) {
        return (
            <Link
                to={to}
                className={className}
                {...rest}
            >
                {children}
            </Link>
        )
    }

    return (
        <button
            type="button"
            className={className}
            {...rest}
        >
            {children}
        </button>
    )
}

export default Button
