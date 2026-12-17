import { useMemo, useState } from 'react'

import { readSavedCurrency, saveCurrency } from '../currency'
import { CurrencyContext } from '../CurrencyContext'

const CurrencyProvider = ({ children }) => {
    const [currency, setCurrency] = useState(readSavedCurrency)

    const value = useMemo(
        () => ({
            currency,
            changeCurrency: (nextCurrency) => {
                saveCurrency(nextCurrency)
                setCurrency(nextCurrency)
            },
        }),
        [currency],
    )

    return <CurrencyContext value={value}>{children}</CurrencyContext>
}

export default CurrencyProvider
