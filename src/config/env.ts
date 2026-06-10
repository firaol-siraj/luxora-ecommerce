const apiBaseUrl = import.meta.env.VITE_API_BASE_URL

export const env = {
  apiBaseUrl: apiBaseUrl ?? 'https://dummyjson.com',
  isDev: import.meta.env.DEV,
} as const
