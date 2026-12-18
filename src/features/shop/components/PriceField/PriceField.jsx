import { useState } from 'react'

import { parseTypedPrice } from '../../priceLimits'

import styles from './PriceField.module.scss'

// One price limit as text. It is applied on Enter or when the field is left: empty is no limit,
// null, and a text that is not a price goes back to the last value.
const PriceField = ({ label, value, onCommit }) => {
    // Null while the field shows `value`
    const [typedText, setTypedText] = useState(null)

    const commit = () => {
        if (typedText === null) return

        const price = parseTypedPrice(typedText)
        setTypedText(null)
        if (price !== null || typedText === '') onCommit(price)
    }

    const handleKeyDown = (event) => {
        if (event.key === 'Enter') commit()
    }

    return (
        <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            className={styles.field}
            aria-label={label}
            placeholder={label}
            value={typedText ?? value ?? ''}
            onChange={(event) => setTypedText(event.target.value.replace(/[^\d.,]/g, ''))}
            onKeyDown={handleKeyDown}
            onBlur={commit}
        />
    )
}

export default PriceField
