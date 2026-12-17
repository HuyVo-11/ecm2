import { useId } from 'react'

import { usePopup } from '@/hooks/usePopup'

import styles from './Popup.module.scss'

const ALIGN_CLASSES = {
    start: styles.isAlignedStart,
    end: styles.isAlignedEnd,
    container: styles.isAlignedToContainer,
}

// A button and the popup it opens. `align` says which side of the button the popup lines up with;
// with "container" it lines up with the end of the nearest positioned ancestor, a `container`, and
// fills its width on mobile. `panelClassName` sets the width and the padding. `children` is the
// content, or a function that gets `dismiss`, to close the popup from inside, and returns it.
const Popup = ({
    button,
    buttonLabel,
    buttonClassName,
    align = 'start',
    panelClassName = '',
    children,
}) => {
    const { isOpen, toggle, dismiss, rootRef, buttonRef } = usePopup()
    const panelId = useId()

    return (
        <div ref={rootRef} className={align === 'container' ? undefined : styles.isAnchor}>
            <button
                ref={buttonRef}
                type="button"
                className={buttonClassName}
                aria-label={buttonLabel}
                aria-expanded={isOpen}
                aria-controls={isOpen ? panelId : undefined}
                onClick={toggle}
            >
                {button}
            </button>
            {isOpen && (
                <div
                    id={panelId}
                    className={`${styles.panel} ${ALIGN_CLASSES[align]} ${panelClassName}`}
                >
                    {typeof children === 'function' ? children(dismiss) : children}
                </div>
            )}
        </div>
    )
}

export default Popup
