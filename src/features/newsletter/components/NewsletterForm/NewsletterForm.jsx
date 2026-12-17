import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'
import { isValidEmail } from '@/utils/validation'

import styles from './NewsletterForm.module.scss'

// Interface only: there is no subscription yet. The address is read once to check it; the input has
// no `name`, so it cannot be stored, sent or end up in the URL.
const NewsletterForm = () => {
    const { t } = useTranslation()
    const messageId = useId()
    const inputRef = useRef(null)
    // 'empty', 'invalid' or 'unavailable' after submitting, null before
    const [result, setResult] = useState(null)
    const hasError = result === 'empty' || result === 'invalid'

    const handleSubmit = (event) => {
        event.preventDefault()
        const email = inputRef.current.value.trim()

        if (isValidEmail(email)) {
            setResult('unavailable')
            return
        }

        setResult(email ? 'invalid' : 'empty')
        inputRef.current.focus()
    }

    return (
        <form
            className={styles.form}
            autoComplete="off"
            noValidate
            onSubmit={handleSubmit}
        >
            <div className={styles.box}>
                <input
                    ref={inputRef}
                    type="email"
                    autoComplete="off"
                    aria-label={t('newsletter.email')}
                    aria-invalid={hasError}
                    aria-describedby={result ? messageId : undefined}
                    placeholder={t('newsletter.email')}
                    className={styles.input}
                    onChange={() => setResult(null)}
                />
                <Button type="submit">
                    {t('newsletter.subscribe')}
                    <ArrowRightIcon size={20} aria-hidden="true" />
                </Button>
            </div>
            {result && (
                <p
                    id={messageId}
                    role={hasError ? 'alert' : 'status'}
                    className={`${styles.message} ${hasError ? styles.isError : ''}`}
                >
                    {t(`newsletter.${result}`)}
                </p>
            )}
        </form>
    )
}

export default NewsletterForm
