import { useTranslation } from 'react-i18next'

import ChoiceOption from '@/components/ChoiceOption/ChoiceOption'
import RangeSlider from '@/components/RangeSlider/RangeSlider'
import { useDraft } from '@/hooks/useDraft'

import { FILTER_PRICE_STEP, MAX_FILTER_PRICE, PRICE_RANGES } from '../../constants'
import { formatFilterPrice, getPriceLabel, normalizePriceLimits } from '../../priceLimits'
import OptionList from '../OptionList/OptionList'
import PriceField from '../PriceField/PriceField'

import styles from './PriceFilter.module.scss'

const toLimits = ([min, max]) => normalizePriceLimits({ min, max })

// Slider, two fields and a list of ranges for the same two limits; null is no limit. All of them
// follow the slider while it moves, `onChange` gets { min, max } when a choice is made.
const PriceFilter = ({ min, max, onChange }) => {
    const { t } = useTranslation()
    const [limits, setLimits] = useDraft({ min, max }, `${min}-${max}`)

    const applyLimits = (nextLimits) => {
        setLimits(nextLimits)
        if (nextLimits.min !== min || nextLimits.max !== max) onChange(nextLimits)
    }

    return (
        <div className={styles.price}>
            <RangeSlider
                max={MAX_FILTER_PRICE}
                step={FILTER_PRICE_STEP}
                values={[limits.min ?? 0, limits.max ?? MAX_FILTER_PRICE]}
                labels={[t('shop.price.min'), t('shop.price.max')]}
                formatValue={formatFilterPrice}
                onChange={(values) => setLimits(toLimits(values))}
                onCommit={(values) => applyLimits(toLimits(values))}
            />
            <div className={styles.fields}>
                <PriceField
                    label={t('shop.price.min')}
                    value={limits.min}
                    onCommit={(price) => applyLimits(toLimits([price, limits.max]))}
                />
                <PriceField
                    label={t('shop.price.max')}
                    value={limits.max}
                    onCommit={(price) => applyLimits(toLimits([limits.min, price]))}
                />
            </div>
            <OptionList>
                {PRICE_RANGES.map((range) => {
                    const label = getPriceLabel(t, range)

                    return (
                        <li key={label}>
                            <ChoiceOption
                                type="radio"
                                name="price"
                                label={label}
                                isChecked={range.min === limits.min && range.max === limits.max}
                                onChange={() => applyLimits(range)}
                            />
                        </li>
                    )
                })}
            </OptionList>
        </div>
    )
}

export default PriceFilter
