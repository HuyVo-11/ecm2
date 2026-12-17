import { useRef } from 'react'

import { getPanelId, getTabId } from './tabIds'

import styles from './Tabs.module.scss'

// One row of tabs, [{ key, label }], which scrolls sideways when it has no room. The arrow keys move
// between them. The owner renders the panel, with the ids of `tabIds.js` for the same `baseId`.
const Tabs = ({ baseId, label, tabs, currentKey, onChange }) => {
    const listRef = useRef(null)

    const handleKeyDown = (event, index) => {
        const targets = {
            ArrowRight: (index + 1) % tabs.length,
            ArrowLeft: (index - 1 + tabs.length) % tabs.length,
            Home: 0,
            End: tabs.length - 1,
        }
        const target = targets[event.key]
        if (target === undefined) return

        event.preventDefault()
        onChange(tabs[target].key)
        listRef.current.children[target].focus()
    }

    return (
        <div
            ref={listRef}
            role="tablist"
            aria-label={label}
            className={styles.tabs}
        >
            {tabs.map((tab, index) => {
                const isCurrent = tab.key === currentKey

                return (
                    <button
                        key={tab.key}
                        id={getTabId(baseId, tab.key)}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-controls={getPanelId(baseId)}
                        tabIndex={isCurrent ? 0 : -1}
                        className={styles.tab}
                        onClick={() => onChange(tab.key)}
                        onKeyDown={(event) => handleKeyDown(event, index)}
                    >
                        {tab.label}
                    </button>
                )
            })}
        </div>
    )
}

export default Tabs
