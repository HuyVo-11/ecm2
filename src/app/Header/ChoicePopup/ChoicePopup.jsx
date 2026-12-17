import { CaretDownIcon } from '@phosphor-icons/react/CaretDown'
import { CheckIcon } from '@phosphor-icons/react/Check'

import Popup from '@/components/Popup/Popup'

import styles from './ChoicePopup.module.scss'

// Popup of the top bar to choose one option; choosing closes it. Each option:
// { value, label, lang?, Icon? }. `hasAccent` shows the chosen option in the accent color.
const ChoicePopup = ({
    label,
    currentLabel,
    options,
    value,
    onChange,
    hasAccent = false,
}) => {
    const currentClassName = `${styles.isCurrent} ${hasAccent ? styles.isAccented : ''}`

    return (
        <Popup
            align="end"
            button={
                <>
                    {currentLabel}
                    <CaretDownIcon
                        size={12}
                        weight="bold"
                        className={styles.caret}
                        aria-hidden="true"
                    />
                </>
            }
            buttonLabel={`${label}: ${currentLabel}`}
            buttonClassName={styles.button}
            panelClassName={styles.panel}
        >
            {(dismiss) => (
                <ul aria-label={label}>
                    {options.map(({ value: optionValue, label: optionLabel, lang, Icon }) => {
                        const isCurrent = optionValue === value

                        return (
                            <li key={optionValue}>
                                <button
                                    type="button"
                                    lang={lang}
                                    aria-pressed={isCurrent}
                                    className={
                                        `${styles.option} ${isCurrent ? currentClassName : ''}`
                                    }
                                    onClick={() => {
                                        onChange(optionValue)
                                        dismiss()
                                    }}
                                >
                                    {Icon && <Icon />}
                                    <span className={styles.optionLabel}>{optionLabel}</span>
                                    {isCurrent && (
                                        <CheckIcon
                                            size={16}
                                            className={styles.check}
                                            aria-hidden="true"
                                        />
                                    )}
                                </button>
                            </li>
                        )
                    })}
                </ul>
            )}
        </Popup>
    )
}

export default ChoicePopup
