// What the shopper changed since the cart was loaded. `added` is a Map of product id to
// { product, quantity }, in the order of adding; `removedIds` a Set of loaded items to hide.
export const NO_CHANGES = { added: new Map(), removedIds: new Set() }

// One more unit of `product`
export const withAdded = ({ added, removedIds }, product) => {
    const quantity = (added.get(product.id)?.quantity ?? 0) + 1

    return { added: new Map(added).set(product.id, { product, quantity }), removedIds }
}

// Forgets the added units too, so adding the product again starts at 1
export const withRemoved = ({ added, removedIds }, id) => {
    const nextAdded = new Map(added)
    nextAdded.delete(id)

    return { added: nextAdded, removedIds: new Set(removedIds).add(id) }
}

// The loaded items with the changes applied: added products that were not there come last
export const applyChanges = (loadedItems, { added, removedIds }) => {
    const keptItems = loadedItems.filter(({ id }) => !removedIds.has(id))
    const keptIds = new Set(keptItems.map(({ id }) => id))
    const newItems = [...added.values()]
        .filter(({ product }) => !keptIds.has(product.id))
        .map(({ product: { id, name, image, price }, quantity }) => ({
            id,
            name,
            image,
            quantity,
            price,
        }))

    return [
        ...keptItems.map((item) => ({
            ...item,
            quantity: item.quantity + (added.get(item.id)?.quantity ?? 0),
        })),
        ...newItems,
    ]
}
