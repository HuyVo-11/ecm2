import { useTranslation } from 'react-i18next'

import { CURRENCIES, useCurrency } from '@/features/currency'
import { changeLanguage } from '@/i18n'
import { LANGUAGES } from '@/i18n/language'

import ChoicePopup from '../ChoicePopup/ChoicePopup'
import FlagUs from '../FlagUs/FlagUs'
import FlagVn from '../FlagVn/FlagVn'
import SocialLinks from '../SocialLinks/SocialLinks'

import styles from './TopBar.module.scss'

const FLAGS = { vi: FlagVn, en: FlagUs }

const TopBar = () => {
    const { t, i18n } = useTranslation()
    const { currency, changeCurrency } = useCurrency()

    const languageOptions = LANGUAGES.map((language) => ({
        value: language,
        label: t(`languageMenu.${language}`),
        lang: language,
        Icon: FLAGS[language],
    }))
    const currencyOptions = CURRENCIES.map((value) => ({
        value,
        label: t(`currencyMenu.${value}`),
    }))

    return (
        <div className={styles.topBar}>
            <div className={styles.inner}>
                <p className={styles.welcome}>{t('header.welcome')}</p>
                <SocialLinks />
                <div className={styles.choices}>
                    <ChoicePopup
                        label={t('languageMenu.label')}
                        currentLabel={t(`languageMenu.${i18n.language}`)}
                        options={languageOptions}
                        value={i18n.language}
                        onChange={changeLanguage}
                    />
                    <ChoicePopup
                        label={t('currencyMenu.label')}
                        currentLabel={currency}
                        options={currencyOptions}
                        value={currency}
                        onChange={changeCurrency}
                        hasAccent
                    />
                </div>
            </div>
        </div>
    )
}

export default TopBar
