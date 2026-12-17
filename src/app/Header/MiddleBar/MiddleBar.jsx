import { HeartIcon } from '@phosphor-icons/react/Heart'
import { ShoppingCartSimpleIcon } from '@phosphor-icons/react/ShoppingCartSimple'
import { UserIcon } from '@phosphor-icons/react/User'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router'

import Logo from '@/components/Logo/Logo'
import Popup from '@/components/Popup/Popup'
import { SignInForm } from '@/features/auth'
import { CartSummary, useCart } from '@/features/cart'

import SearchForm from '../SearchForm/SearchForm'

import styles from './MiddleBar.module.scss'

const MiddleBar = () => {
    const { t } = useTranslation()
    const { count } = useCart()

    return (
        <div className={styles.middleBar}>
            <div className={styles.inner}>
                <Logo />
                <div className={styles.search}>
                    <SearchForm />
                </div>
                <div className={styles.actions}>
                    <Popup
                        align="container"
                        button={
                            <>
                                <ShoppingCartSimpleIcon size={32} aria-hidden="true" />
                                {count > 0 && <span className={styles.badge}>{count}</span>}
                            </>
                        }
                        buttonLabel={
                            count > 0
                                ? t('header.cartWithTotal', { total: count })
                                : t('header.cart')
                        }
                        buttonClassName={styles.action}
                        panelClassName={styles.cartPanel}
                    >
                        <CartSummary />
                    </Popup>
                    <NavLink
                        to="/wishlist"
                        aria-label={t('wishlist.title')}
                        className={styles.action}
                    >
                        {({ isActive }) => (
                            <HeartIcon
                                size={32}
                                weight={isActive ? 'fill' : 'regular'}
                                aria-hidden="true"
                            />
                        )}
                    </NavLink>
                    <Popup
                        align="container"
                        button={<UserIcon size={32} aria-hidden="true" />}
                        buttonLabel={t('header.signIn')}
                        buttonClassName={styles.action}
                        panelClassName={styles.signInPanel}
                    >
                        <SignInForm />
                    </Popup>
                </div>
            </div>
        </div>
    )
}

export default MiddleBar
