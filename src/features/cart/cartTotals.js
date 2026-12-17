export const getSubtotal = (items) => {
    return items.reduce((total, { quantity, price }) => total + quantity * price, 0)
}
