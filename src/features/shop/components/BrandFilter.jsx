import ChoiceOption from '@/components/ChoiceOption/ChoiceOption'

import { FILTER_BRANDS } from '../constants'
import OptionList from './OptionList/OptionList'

// Any number of brands. Chosen ones that are not in the list are kept.
const BrandFilter = ({ chosenBrands, onChange }) => {
    const chosen = new Set(chosenBrands)

    const handleToggle = (brand) => {
        const next = new Set(chosen)
        if (!next.delete(brand)) next.add(brand)
        onChange([...next])
    }

    return (
        <OptionList hasTwoColumns>
            {FILTER_BRANDS.map((brand) => (
                <li key={brand}>
                    <ChoiceOption
                        type="checkbox"
                        name="brand"
                        label={brand}
                        isChecked={chosen.has(brand)}
                        onChange={() => handleToggle(brand)}
                    />
                </li>
            ))}
        </OptionList>
    )
}

export default BrandFilter
