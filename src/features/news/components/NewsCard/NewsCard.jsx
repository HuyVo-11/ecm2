import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import Button from '@/components/Button/Button'
import { getNewsPath } from '@/utils/paths'

import NewsMeta from '../NewsMeta/NewsMeta'

import styles from './NewsCard.module.scss'

const NewsCard = ({ article }) => {
    const { t } = useTranslation()
    const { id, title, excerpt, image, author, date, commentCount } = article
    const path = getNewsPath(id)

    return (
        <article className={styles.card}>
            {/* The title below is the same link: one of them is enough for keyboards and screen readers */}
            <Link
                to={path}
                tabIndex={-1}
                aria-hidden="true"
                className={styles.imageLink}
            >
                <img
                    loading="lazy"
                    src={image}
                    alt=""
                    width="360"
                    height="248"
                    className={styles.image}
                />
            </Link>
            <div className={styles.text}>
                <NewsMeta
                    author={author}
                    date={date}
                    commentCount={commentCount}
                />
                <h3>
                    <Link to={path} className={styles.title}>
                        {title}
                    </Link>
                </h3>
                <p className={styles.excerpt}>{excerpt}</p>
            </div>
            <Button
                to={path}
                variant="outlined"
                aria-label={t('news.readMoreOf', { title })}
            >
                {t('news.readMore')}
                <ArrowRightIcon size={20} aria-hidden="true" />
            </Button>
        </article>
    )
}

export default NewsCard
