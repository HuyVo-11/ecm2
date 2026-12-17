// Remembers one choice of the shopper (language, currency…) in this browser.

// Returns the saved choice, or `defaultChoice` when it is missing, invalid or unreadable.
export const readSavedChoice = (key, choices, defaultChoice) => {
    try {
        const choice = localStorage.getItem(key)
        return choices.includes(choice) ? choice : defaultChoice
    } catch (error) {
        console.warn(`Cannot read the saved ${key}, using the default.`, error)
        return defaultChoice
    }
}

export const saveChoice = (key, choice) => {
    try {
        localStorage.setItem(key, choice)
    } catch (error) {
        console.warn(`Cannot save the ${key}, it applies to this visit only.`, error)
    }
}
