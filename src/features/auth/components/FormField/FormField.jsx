import { useId } from 'react'

import styles from './FormField.module.scss'

// `labelAction` sits at the end of the label row, `inputAction` at the end of the input.
const FormField = ({ label, labelAction, inputAction, ...inputProps }) => {
    const inputId = useId()

    return (
        <div className={styles.field}>
            <div className={styles.labelRow}>
                <label htmlFor={inputId} className={styles.label}>
                    {label}
                </label>
                {labelAction}
            </div>
            <div className={styles.inputBox}>
                <input
                    id={inputId}
                    className={`${styles.input} ${inputAction ? styles.hasAction : ''}`}
                    {...inputProps}
                />
                {inputAction && <div className={styles.inputAction}>{inputAction}</div>}
            </div>
        </div>
    )
}

export default FormField
