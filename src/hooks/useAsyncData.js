import { useCallback, useEffect, useState } from 'react'

const LOADING = { status: 'loading', data: null }

// Calls `load` (a stable function returning a Promise) on mount and again on `reload`.
// `status` is 'loading', 'error' or 'ready'; `data` is set only when ready.
export const useAsyncData = (load) => {
    const [result, setResult] = useState(LOADING)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        let isCurrent = true

        load().then(
            (data) => {
                if (isCurrent) setResult({ status: 'ready', data })
            },
            (error) => {
                console.error('Cannot load the data.', error)
                if (isCurrent) setResult({ status: 'error', data: null })
            },
        )

        return () => {
            isCurrent = false
        }
    }, [load, attempt])

    const reload = useCallback(() => {
        setResult(LOADING)
        setAttempt((prev) => prev + 1)
    }, [])

    return { ...result, reload }
}
