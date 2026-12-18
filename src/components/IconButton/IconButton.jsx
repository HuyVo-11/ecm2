import { Link } from 'react-router'

import styles from './IconButton.module.scss'

const VARIANT_CLASSES = {
    overlay: styles.isOverlay,
    soft: styles.isSoft,
    accent: styles.isAccent,
    outlined: styles.isOutlined,
}

// Button with only an icon, named by `label`; a link when `to` is given. Variants: "overlay", white
// and round, on top of a picture; "soft", a light square; "accent", round in the main color;
// "outlined", smaller and round with only a border.
const IconButton = ({
    label,
    variant = 'overlay',
    isActive = false,
    to,
    children,
    ...rest
}) => {
    const className = [styles.button, VARIANT_CLASSES[variant], isActive && styles.isActive]
        .filter(Boolean)
        .join(' ')

    if (to) {
        return (
            <Link
                to={to}
                aria-label={label}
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
            aria-label={label}
            className={className}
            {...rest}
        >
            {children}
        </button>
    )
}

export default IconButton
