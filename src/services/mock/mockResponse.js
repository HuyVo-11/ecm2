// Returns `data` the way a real API call would: as a Promise, after `delay` ms.
// Each call gets its own copy, so changing one result never affects later calls.
export const mockResponse = (data, delay = 0) => {
    return new Promise((resolve) => {
        const copy = structuredClone(data)
        setTimeout(() => resolve(copy), delay)
    })
}
