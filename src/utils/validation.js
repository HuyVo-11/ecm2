import { EMAIL_PATTERN } from '@/constants'

export const isValidEmail = (value) => EMAIL_PATTERN.test(value)
