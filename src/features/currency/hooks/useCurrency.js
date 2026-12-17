import { useContext } from 'react'

import { CurrencyContext } from '../CurrencyContext'

// { currency, changeCurrency }
export function useCurrency() {
  return useContext(CurrencyContext)
}
