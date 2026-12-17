// Something before one "@", and a domain with a dot in it, without spaces
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/

export const isValidEmail = (value) => EMAIL_PATTERN.test(value)
