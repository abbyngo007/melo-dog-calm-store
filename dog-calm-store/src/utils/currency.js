// AUD currency formatting utilities
// To change currency, update these two functions and the symbol/locale below.

export const fmtAUD   = (amount) => `$${amount.toFixed(2)} AUD`
export const fmtShort = (amount) => `$${amount.toFixed(2)}`
export const FREE_SHIPPING_THRESHOLD = 99
export const FLAT_SHIPPING = 9.95
