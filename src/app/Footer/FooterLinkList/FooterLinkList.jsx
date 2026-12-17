import { Link } from 'react-router'

import styles from './FooterLinkList.module.scss'

// `links`: [{ key, to, label }]
export default function FooterLinkList({ links }) {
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
