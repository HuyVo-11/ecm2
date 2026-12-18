import styles from './OptionList.module.scss'

// List of `ChoiceOption`s, each in an <li>; `hasTwoColumns` fills two equal columns row by row
const OptionList = ({ hasTwoColumns = false, children }) => {
    return (
        <ul className={`${styles.options} ${hasTwoColumns ? styles.hasTwoColumns : ''}`}>
            {children}
        </ul>
    )
}

export default OptionList
