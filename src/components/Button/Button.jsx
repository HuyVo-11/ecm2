import { Link } from 'react-router'

import styles from './Button.module.scss'

const VARIANT_CLASSES = {
  primary: styles.isPrimary,
  outlined: styles.isOutlined,
  warning: styles.isWarning,
}

// A link when `to` is given, a button otherwise. The warning variant is for dark backgrounds.
export default function Button({ variant = 'primary', to, children, ...rest }) {
  const className = `${styles.button} ${VARIANT_CLASSES[variant]}`

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={className} {...rest}>
      {children}
    </button>
  )
}
