import { CheckIcon } from '@phosphor-icons/react/Check'

import styles from './ChoiceOption.module.scss'

const TYPE_CLASSES = {
    radio: styles.isRadio,
    checkbox: styles.isCheckbox,
}

// Radio button or checkbox, by `type`, with its label. Radio buttons with the same `name` belong
// together.
const ChoiceOption = ({
    type,
    name,
    label,
    isChecked,
    onChange,
}) => {
    return (
        <label className={styles.option}>
            <span className={styles.control}>
                <input
                    type={type}
                    name={name}
                    className={`${styles.input} ${TYPE_CLASSES[type]}`}
                    checked={isChecked}
                    onChange={onChange}
                />
                {type === 'checkbox' && isChecked && (
                    <CheckIcon
                        size={12}
                        weight="bold"
                        className={styles.check}
                        aria-hidden="true"
                    />
                )}
            </span>
            <span className={`${styles.label} ${isChecked ? styles.isChecked : ''}`}>{label}</span>
        </label>
    )
}

export default ChoiceOption
