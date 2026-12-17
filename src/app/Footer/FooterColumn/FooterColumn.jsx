import styles from './FooterColumn.module.scss'

const FooterColumn = ({ title, isWide = false, children }) => {
    return (
        <section className={`${styles.column} ${isWide ? styles.isWide : ''}`}>
            <h2 className={styles.title}>{title}</h2>
            {children}
        </section>
    )
}

export default FooterColumn
