import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { EyeIcon } from '@phosphor-icons/react/Eye'
import { EyeSlashIcon } from '@phosphor-icons/react/EyeSlash'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'

import FormField from '../FormField/FormField'

import styles from './SignInForm.module.scss'

// Interface only: sign-in does not exist yet. The inputs have no `name` and are never read, so what
// is typed cannot be stored, sent or end up in the URL.
const SignInForm = () => {
    const { t } = useTranslation()
    const [isPasswordVisible, setIsPasswordVisible] = useState(false)
    // Function the shopper tried to use: 'login', 'forgotPassword' or 'createAccount'
    const [unavailableAction, setUnavailableAction] = useState(null)
    const EyeToggleIcon = isPasswordVisible ? EyeSlashIcon : EyeIcon

    const handleSubmit = (event) => {
        event.preventDefault()
        setUnavailableAction('login')
    }

    return (
        <form
            className={styles.form}
            autoComplete="off"
            noValidate
            onSubmit={handleSubmit}
        >
            <h2 className={styles.title}>{t('auth.signInTitle')}</h2>
            <FormField
                label={t('auth.email')}
                type="email"
                autoComplete="off"
            />
            <FormField
                label={t('auth.password')}
                type={isPasswordVisible ? 'text' : 'password'}
                autoComplete="off"
                labelAction={
                    <button
                        type="button"
                        className={styles.forgotPassword}
                        onClick={() => setUnavailableAction('forgotPassword')}
                    >
                        {t('auth.forgotPassword')}
                    </button>
                }
                inputAction={
                    <button
                        type="button"
                        className={styles.eye}
                        aria-label={
                            t(isPasswordVisible ? 'auth.hidePassword' : 'auth.showPassword')
                        }
                        onClick={() => setIsPasswordVisible((prev) => !prev)}
                    >
                        <EyeToggleIcon size={20} aria-hidden="true" />
                    </button>
                }
            />
            <Button type="submit">
                {t('auth.login')}
                <ArrowRightIcon size={20} aria-hidden="true" />
            </Button>
            {unavailableAction && (
                <p role="alert" className={styles.notice}>
                    {t(`auth.unavailable.${unavailableAction}`)}
                </p>
            )}
            <p className={styles.divider}>{t('auth.noAccount')}</p>
            <Button variant="outlined" onClick={() => setUnavailableAction('createAccount')}>
                {t('auth.createAccount')}
            </Button>
        </form>
    )
}

export default SignInForm
