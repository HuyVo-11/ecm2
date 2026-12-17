import BottomBar from './BottomBar/BottomBar'
import MiddleBar from './MiddleBar/MiddleBar'
import TopBar from './TopBar/TopBar'

import styles from './Header.module.scss'

const Header = () => {
    return (
        <header className={styles.header}>
            <TopBar />
            <MiddleBar />
            <BottomBar />
        </header>
    )
}

export default Header
