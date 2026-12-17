import { API_BASE_URL } from '@/constants'

// `path` starts with "/"; `options` are the standard fetch options.
export const http = async (path, options) => {
    const response = await fetch(`${API_BASE_URL}${path}`, options)

    if (!response.ok) {
        const error = new Error(`Request to ${path} failed with status ${response.status}`)
        error.status = response.status
        throw error
    }

    if (response.status === 204) return null

    return response.json()
}
