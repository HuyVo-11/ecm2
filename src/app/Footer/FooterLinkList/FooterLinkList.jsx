import { Link } from 'react-router'

import styles from './FooterLinkList.module.scss'

// `links`: [{ key, to, label }]
const FooterLinkList = ({ links }) => {
    return (
        <ul>
            {links.map(({ key, to, label }) => (
                <li key={key}>
                    <Link to={to} className={styles.link}>
                        {label}
                    </Link>
                </li>
            ))}
        </ul>
    )
}

export default FooterLinkList
