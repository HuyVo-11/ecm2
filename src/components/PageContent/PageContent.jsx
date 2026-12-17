import styles from './PageContent.module.scss'

export default function PageContent({ title, children }) {
  return (
    <div className={styles.pageContent}>
      <h1 className={styles.title}>{title}</h1>
      {children}
    </div>
  )
}
