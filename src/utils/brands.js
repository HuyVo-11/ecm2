// The same for every spelling of a brand: "One Plus" and "oneplus" → "oneplus"
export const getBrandKey = (brand) => brand.toLowerCase().replace(/\s+/g, '')
