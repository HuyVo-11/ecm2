import { useContext } from 'react'

import { CurrencyContext } from '../CurrencyContext'

// { currency, changeCurrency }
export const useCurrency = () => useContext(CurrencyContext)
