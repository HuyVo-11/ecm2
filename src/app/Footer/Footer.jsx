import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import TagList from '@/components/TagList/TagList'
import { POPULAR_TAGS, QUICK_LINKS, TOP_CATEGORY_LINKS } from '@/constants'
import { getSearchPath } from '@/utils/paths'

import { APP_STORES } from './appStores'
import AppStoreLink from './AppStoreLink/AppStoreLink'
import FooterColumn from './FooterColumn/FooterColumn'
import FooterCompany from './FooterCompany/FooterCompany'
import FooterLinkList from './FooterLinkList/FooterLinkList'

import styles from './Footer.module.scss'

const Footer = () => {
    const { t } = useTranslation()
    const withLabels = (links, group) =>
        links.map((link) => ({ ...link, label: t(`footer.${group}.${link.key}`) }))

    return (
        <footer className={styles.footer}>
            <div className={styles.columns}>
                <FooterCompany />
                <FooterColumn title={t('footer.topCategoriesTitle')}>
                    <div>
                        <FooterLinkList links={withLabels(TOP_CATEGORY_LINKS, 'topCategories')} />
                        <Link to="/products" className={styles.browseAll}>
                            {t('footer.browseAll')}
                            <ArrowRightIcon
                                size={20}
                                className={styles.arrow}
                                aria-hidden="true"
                            />
                        </Link>
                    </div>
                </FooterColumn>
                <FooterColumn title={t('footer.quickLinksTitle')}>
                    <FooterLinkList links={withLabels(QUICK_LINKS, 'quickLinks')} />
                </FooterColumn>
                <FooterColumn title={t('footer.downloadAppTitle')} isWide>
                    <ul className={styles.stores}>
                        {APP_STORES.map(({ name, href, Icon }) => (
                            <li key={name}>
                                <AppStoreLink
                                    name={name}
                                    href={href}
                                    Icon={Icon}
                                />
                            </li>
                        ))}
                    </ul>
                </FooterColumn>
                <FooterColumn title={t('footer.popularTagsTitle')} isWide>
                    {/* Each tag leads to its search results */}
                    <TagList
                        tags={POPULAR_TAGS}
                        getPath={getSearchPath}
                        isOnDark
                    />
                </FooterColumn>
            </div>
            <div className={styles.bottom}>
                <p className={styles.copyright}>{t('footer.copyright')}</p>
            </div>
        </footer>
    )
}

export default Footer
