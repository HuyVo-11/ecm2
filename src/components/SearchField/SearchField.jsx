import { MagnifyingGlassIcon } from '@phosphor-icons/react/MagnifyingGlass'

import styles from './SearchField.module.scss'

const VARIANT_CLASSES = {
    filled: styles.isFilled,
    outlined: styles.isOutlined,
}

// Text field with a search button at its end. Variants: "filled", white and without a border, for
// dark backgrounds; "outlined", lower and with a border, for white ones.
const SearchField = ({
    label,
    placeholder,
    submitLabel,
    variant = 'filled',
    value,
    onChange,
    onSubmit,
}) => {
    const handleSubmit = (event) => {
        event.preventDefault()
        onSubmit()
    }

    return (
        <form
            role="search"
            aria-label={label}
            className={`${styles.form} ${VARIANT_CLASSES[variant]}`}
            onSubmit={handleSubmit}
        >
            <input
                type="text"
                enterKeyHint="search"
                className={styles.input}
                aria-label={label}
                placeholder={placeholder}
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
            <button
                type="submit"
                className={styles.submit}
                aria-label={submitLabel}
            >
                <MagnifyingGlassIcon size={20} aria-hidden="true" />
            </button>
        </form>
    )
}

export default SearchField
