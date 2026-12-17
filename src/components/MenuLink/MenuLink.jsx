import { Link, NavLink } from 'react-router'

import styles from './MenuLink.module.scss'

// Row of a popup list that leads to a page, marked when that page is the current one.
// `isMarkedWhenCurrent={false}` is for links that differ only in their query: it is not compared.
// `isHighlighted` gives the row the marked look on desktop.
const MenuLink = ({
    isMarkedWhenCurrent = true,
    isHighlighted = false,
    children,
    ...rest
}) => {
    const RowLink = isMarkedWhenCurrent ? NavLink : Link

    return (
        <RowLink
            className={`${styles.menuLink} ${isHighlighted ? styles.isHighlighted : ''}`}
            {...rest}
        >
            {children}
        </RowLink>
    )
}

export default MenuLink
