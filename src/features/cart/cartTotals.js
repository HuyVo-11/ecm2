export function getSubtotal(items) {
  return items.reduce((total, { quantity, price }) => total + quantity * price, 0)
}
