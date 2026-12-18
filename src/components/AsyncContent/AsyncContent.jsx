import { useRef } from 'react'

import LoadState from '@/components/LoadState/LoadState'

import styles from './AsyncContent.module.scss'

// Content of a section that loads its data: loading, error with "Retry", empty, or `children`, a
// function called only once there is something to show. `loadingClassName` reserves the height while
// loading, so what comes after the section does not jump, nor load its pictures too early.
// `emptyAction` goes below the empty message.
const AsyncContent = ({
    status,
    isEmpty,
    errorMessage,
    emptyMessage,
    emptyAction,
    onRetry,
    loadingClassName,
    children,
}) => {
    const rootRef = useRef(null)

    const handleRetry = () => {
        onRetry()
        // The focused button disappears: keep keyboard users in the section
        rootRef.current.focus()
    }

    return (
        <div
            ref={rootRef}
            tabIndex={-1}
            className={status === 'loading' ? loadingClassName : undefined}
        >
            {status !== 'ready' && (
                <LoadState
                    status={status}
                    errorMessage={errorMessage}
                    onRetry={handleRetry}
                />
            )}
            {status === 'ready' && isEmpty && (
                <>
                    <p className={styles.empty}>{emptyMessage}</p>
                    {emptyAction}
                </>
            )}
            {status === 'ready' && !isEmpty && children()}
        </div>
    )
}

export default AsyncContent
