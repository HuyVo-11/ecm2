import { useCallback, useEffect, useState } from 'react'

const LOADING = { status: 'loading', data: null }

// Calls `load` (a function returning a Promise, stable between renders) on mount, again on `reload`
// and whenever it is another function. `status` is 'loading', 'error' or 'ready'; `data` is set only
// when ready. Data of the previous `load` stays, with `isUpdating`, until the new data is there.
export const useAsyncData = (load) => {
    const [result, setResult] = useState(LOADING)
    const [attempt, setAttempt] = useState(0)
    const isOutdated = result.load !== load
    const { status, data } = result.status === 'error' && isOutdated ? LOADING : result

    useEffect(() => {
        let isCurrent = true

        load().then(
            (loadedData) => {
                if (isCurrent) setResult({ status: 'ready', data: loadedData, load })
            },
            (error) => {
                console.error('Cannot load the data.', error)
                if (isCurrent) setResult({ status: 'error', data: null, load })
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

    return { status, data, isUpdating: status === 'ready' && isOutdated, reload }
}
