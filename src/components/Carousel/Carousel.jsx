import { ArrowLeftIcon } from '@phosphor-icons/react/ArrowLeft'
import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import IconButton from '@/components/IconButton/IconButton'
import { useCarousel } from '@/hooks/useCarousel'

import styles from './Carousel.module.scss'

// A row of items, [{ key, label, content }], moved by swiping and by its controls: "arrows" at both
// ends or "dots", one per item. It never moves by itself. An item is as wide as the row unless
// `trackClassName` sets `grid-auto-columns`; `dotsClassName` places the dots.
const Carousel = ({
    label,
    items,
    controls,
    trackClassName = '',
    dotsClassName = '',
}) => {
    const { t } = useTranslation()
    const { index, lastIndex, trackRef, handleScroll, goTo } = useCarousel()
    const previousRef = useRef(null)
    const nextRef = useRef(null)
    const hasArrows = controls === 'arrows' && lastIndex > 0

    // An arrow that gets disabled at its end loses the focus: the other one takes it over
    useLayoutEffect(() => {
        const focused = document.activeElement

        if (!hasArrows || !focused?.disabled) return
        if (focused === previousRef.current) nextRef.current.focus({ preventScroll: true })
        else if (focused === nextRef.current) previousRef.current.focus({ preventScroll: true })
    }, [hasArrows, index, lastIndex])

    return (
        <div
            role="group"
            aria-label={label}
            className={styles.carousel}
        >
            {hasArrows && (
                <div className={`${styles.arrow} ${styles.isPrevious}`}>
                    <IconButton
                        ref={previousRef}
                        variant="accent"
                        label={t('carousel.previous')}
                        disabled={index === 0}
                        onClick={() => goTo(index - 1)}
                    >
                        <ArrowLeftIcon size={24} aria-hidden="true" />
                    </IconButton>
                </div>
            )}
            <ul
                ref={trackRef}
                className={`${styles.track} ${trackClassName}`}
                onScroll={handleScroll}
            >
                {items.map(({ key, content }) => (
                    <li key={key} className={styles.item}>
                        {content}
                    </li>
                ))}
            </ul>
            {hasArrows && (
                <div className={`${styles.arrow} ${styles.isNext}`}>
                    <IconButton
                        ref={nextRef}
                        variant="accent"
                        label={t('carousel.next')}
                        disabled={index === lastIndex}
                        onClick={() => goTo(index + 1)}
                    >
                        <ArrowRightIcon size={24} aria-hidden="true" />
                    </IconButton>
                </div>
            )}
            {controls === 'dots' && (
                <ul className={`${styles.dots} ${dotsClassName}`}>
                    {items.map((item, itemIndex) => (
                        <li key={item.key}>
                            <button
                                type="button"
                                className={styles.dot}
                                aria-label={t('carousel.goTo', { name: item.label })}
                                aria-current={itemIndex === index}
                                onClick={() => goTo(itemIndex)}
                            />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Carousel
