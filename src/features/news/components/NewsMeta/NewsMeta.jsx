import { CalendarBlankIcon } from '@phosphor-icons/react/CalendarBlank'
import { ChatCircleDotsIcon } from '@phosphor-icons/react/ChatCircleDots'
import { UserCircleIcon } from '@phosphor-icons/react/UserCircle'
import { useTranslation } from 'react-i18next'

import { formatDate } from '@/utils/formatDate'
import { formatNumber } from '@/utils/formatNumber'

import styles from './NewsMeta.module.scss'

// Author, date and number of comments of an article. The icons carry the names of the values.
const NewsMeta = ({ author, date, commentCount }) => {
    const { t, i18n } = useTranslation()
    const details = [
        { key: 'author', Icon: UserCircleIcon, value: author },
        { key: 'date', Icon: CalendarBlankIcon, value: formatDate(date, i18n.language) },
        {
            key: 'comments',
            Icon: ChatCircleDotsIcon,
            value: formatNumber(commentCount, i18n.language),
        },
    ]

    return (
        <ul className={styles.details}>
            {details.map(({ key, Icon, value }) => (
                <li key={key} className={styles.detail}>
                    <Icon
                        size={20}
                        role="img"
                        aria-label={t(`news.${key}`)}
                        className={styles.icon}
                    />
                    {value}
                </li>
            ))}
        </ul>
    )
}

export default NewsMeta
