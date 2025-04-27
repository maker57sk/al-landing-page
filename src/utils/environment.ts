/**
 * Environment utilities to help determine the current runtime environment
 */

/**
 * Check if the application is running in development mode
 */
export const isDevelopment = (): boolean => {
  return process.env.NODE_ENV === 'development'
}

/**
 * Check if the application is running in production mode
 */
export const isProduction = (): boolean => {
  return process.env.NODE_ENV === 'production'
}

/**
 * Check if the application is running on localhost
 */
export const isLocalhost = (): boolean => {
  if (typeof window === 'undefined') return false
  
  const hostname = window.location.hostname
  return hostname === 'localhost' || 
         hostname === '127.0.0.1' ||
         hostname.startsWith('192.168.') ||
         hostname.endsWith('.local')
}

/**
 * Check if auth bypass is enabled in localStorage
 */
export const isAuthBypassed = (): boolean => {
  if (typeof window === 'undefined') return false
  return localStorage.getItem('bypassAuth') === 'true'
}

/**
 * Set auth bypass state in localStorage
 */
export const setAuthBypass = (state: boolean): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem('bypassAuth', state.toString())
}

/**
 * Check if we should bypass authentication
 * We only bypass if:
 * 1. We're in development mode
 * 2. We're running on localhost
 * 3. The user has explicitly enabled the bypass
 */
export const shouldBypassAuth = (): boolean => {
  return isDevelopment() && isLocalhost() && isAuthBypassed()
} 